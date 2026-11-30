/**
 * 批次预检（Preflight）：在 `aoci_update_entry` 之前把机器能判定的错误一次报全。
 *
 * 各工作区反馈的共同痛点是「提交后才被整批退回、且一次只报一条」：
 *   - S 是双上限（C 档 token 配额 + rune 上限），F/R/A 各有限额；
 *   - Tag 必须是 compact `A+B+C+[D]+E`，C 位必须是 1-9 的数字；
 *   - R 只能指向真实受管对象，写错就是 dangling；
 *   - candidate_id / source_sha256 抄错会让整批被拒。
 *
 * 本模块只做纯计算：不落盘、不调 CLI、不执行 maintain，因此可以单测，
 * 也可以被 MCP 工具、Web 端点与会话页签复用。口径对齐 aoci-rc19 的
 * `update-entry --preview` 实测结果（F 160 / R 360+8 / A 400+6 /
 * S rune 档 50·200·600 / R token 50·90·140·180 / S token 40·80·140·200，
 * token 按 UTF-8 字节 ÷ 3 向上取整）。
 */

import { decodeTag, parseTagDictionary } from './cognition.js'

/** FRAS v2 的字段限额（与 CLI 实测一致）。 */
export const PREFLIGHT_LIMITS = {
  f: { runes: 160 },
  r: { runes: 360, items: 8 },
  a: { runes: 400, items: 6 },
  /** S 的 rune 上限按 C 档：C1-3 ≤50、C4-7 ≤200、C8-9 ≤600。 */
  sRunes: [
    { minC: 1, maxC: 3, max: 50 },
    { minC: 4, maxC: 7, max: 200 },
    { minC: 8, maxC: 9, max: 600 },
  ],
  /** R 的 token 上限按 C 档。 */
  rTokens: [
    { minC: 1, maxC: 4, max: 50 },
    { minC: 5, maxC: 7, max: 90 },
    { minC: 8, maxC: 8, max: 140 },
    { minC: 9, maxC: 9, max: 180 },
  ],
  /** S 的 token 上限按 C 档。 */
  sTokens: [
    { minC: 1, maxC: 4, max: 40 },
    { minC: 5, maxC: 7, max: 80 },
    { minC: 8, maxC: 8, max: 140 },
    { minC: 9, maxC: 9, max: 200 },
  ],
}

/** 未提供字典时的兜底字母表（与官方 starter 字典一致，未知字母只警告不拦）。 */
const FALLBACK_LETTERS = {
  A: 'CEADKMPIRLFOTSXZ',
  B: 'GUBDINMSCOPWAHLVQE',
  E: 'LMST',
}

/** 合法 Tag 的形态：A+B+数字C+E 或 A+B+数字C+D+E。 */
const TAG_SHAPE = /^[A-Z][A-Z][1-9]([A-Z])?[A-Z]$/

const str = (value) => (value == null ? '' : String(value))
const num = (value) => (typeof value === 'number' && Number.isFinite(value) ? value : 0)

/** 按 Unicode 码点计数（CLI 的 “runes” 口径）。 */
export function runeLength(text) {
  return [...str(text)].length
}

/** 估算 token：UTF-8 字节 ÷ 3 向上取整（与 CLI 的报错口径一致）。 */
export function tokenEstimate(text) {
  const value = str(text)
  if (value === '') return 0
  return Math.ceil(Buffer.byteLength(value, 'utf8') / 3)
}

/** 取 C 档在给定区间表里对应的上限。 */
function limitForC(table, c) {
  const value = num(c)
  for (const row of table) {
    if (value >= row.minC && value <= row.maxC) return row.max
  }
  return 0
}

/** 某档 C 的 S 双上限。 */
export function sLimitsForC(c) {
  return { runes: limitForC(PREFLIGHT_LIMITS.sRunes, c), tokens: limitForC(PREFLIGHT_LIMITS.sTokens, c) }
}

/** 某档 C 的 R token 上限。 */
export function rTokenLimitForC(c) {
  return limitForC(PREFLIGHT_LIMITS.rTokens, c)
}

/** R 的多个关系用 `;` 分隔；`-` 表示无。 */
export function splitRItems(value) {
  const text = str(value).trim()
  if (text === '' || text === '-') return []
  return text
    .split(/[,;]/)
    .map((item) => item.trim())
    .filter((item) => item !== '')
}

/** A 的多个条目按 ASCII 逗号 / 分号 / 顿号切分（CLI 同口径）；`-` 表示无。 */
export function splitAItems(value) {
  const text = str(value).trim()
  if (text === '' || text === '-') return []
  return text
    .split(/[,;、]/)
    .map((item) => item.trim())
    .filter((item) => item !== '')
}

/**
 * 解析一行完整条目：`<path>[<tag>]: F:... | R:... | A:... | S:...`。
 * 切分方式与 lib/cognition.js 的 parseVolume 一致（按 ` | R:` 等尾标记逆序切），
 * 避免 S/A 正文里出现 `|` 时被误切。
 */
export function parseEntryLine(line) {
  const raw = str(line).trim()
  if (raw === '') return { ok: false, note: '空条目' }
  const head = /^(.+?)\[([^\]]*)\]:\s*(.*)$/.exec(raw)
  if (!head) return { ok: false, note: '缺少 `<path>[<tag>]:` 前缀' }
  const path = head[1].trim()
  const tag = head[2].trim()
  let rest = head[3]
  const fields = { s: '', a: '', r: '', f: '' }
  const sAt = rest.lastIndexOf(' | S:')
  if (sAt >= 0) {
    fields.s = rest.slice(sAt + 5).trim()
    rest = rest.slice(0, sAt)
  }
  const aAt = rest.lastIndexOf(' | A:')
  if (aAt >= 0) {
    fields.a = rest.slice(aAt + 5).trim()
    rest = rest.slice(0, aAt)
  }
  const rAt = rest.lastIndexOf(' | R:')
  if (rAt >= 0) {
    fields.r = rest.slice(rAt + 5).trim()
    rest = rest.slice(0, rAt)
  }
  if (rest.startsWith('F:')) fields.f = rest.slice(2).trim()
  else fields.f = rest
  return { ok: true, path, tag, ...fields }
}

/** 从 meta 卷正文建立标签字典（含 A/B/C/E 字母表）。 */
export function dictionaryFromMeta(metaText) {
  const table = parseTagDictionary(metaText)
  const code = (table && table.code) || {}
  const letters = {}
  for (const key of ['A', 'B', 'E']) {
    const group = code[key]
    const list = group ? Object.keys(group.map || {}) : []
    letters[key] = list.length > 0 ? new Set(list) : new Set(FALLBACK_LETTERS[key])
  }
  return { table, letters, hasDictionary: Object.keys(code).length > 0 }
}

/** 校验 Tag 的形态与字母/数字是否在字典内。 */
export function checkTag(tag, dictionary) {
  const text = str(tag).trim().toUpperCase()
  const issues = []
  if (!TAG_SHAPE.test(text)) {
    issues.push('必须是 compact A+B+C+[D]+E：两位大写字母 + 1-9 的数字 + 可选一个大写字母 + 一个大写字母（例：EG7T、KU7M）')
    return { tag: text, c: 0, issues, valid: false }
  }
  const c = Number(text.charAt(2))
  const letters = dictionary && dictionary.letters ? dictionary.letters : null
  if (letters) {
    const slots = text.length === 4 ? ['A', 'B', 'E'] : ['A', 'B', 'D', 'E']
    const chars = text.length === 4 ? [text[0], text[1], text[3]] : [text[0], text[1], text[3], text[4]]
    const names = { A: 'A 层', B: '模块', D: '领域', E: '规模' }
    for (let index = 0; index < slots.length; index += 1) {
      const key = slots[index]
      const set = letters[key]
      if (key === 'D' || !set) continue
      if (!set.has(chars[index])) issues.push(`${names[key]}字母 ${chars[index]} 不在字典内`)
    }
  }
  return { tag: text, c, issues, valid: issues.length === 0 }
}

/** 一条 finding（结构化，便于 UI 表格与 MCP JSON 复用）。 */
function finding(entry, patch) {
  return {
    index: entry.index,
    path: entry.path,
    field: patch.field || '',
    rule_code: patch.rule_code,
    severity: patch.severity || 'error',
    message: patch.message,
    actual: patch.actual === undefined ? null : patch.actual,
    limit: patch.limit === undefined ? null : patch.limit,
  }
}

/** 把条目文本里的路径归一成仓库相对路径（正斜杠、去 `code:` 前缀）。 */
export function normalizeObjectPath(value) {
  return str(value)
    .trim()
    .replace(/^code:/i, '')
    .replace(/\\/g, '/')
    .replace(/^\.\//, '')
    .replace(/^\/+/, '')
}

/** basename 冲突：同一 basename 在受管集合里出现多于一次。 */
export function basenameIndex(knownPaths) {
  const index = new Map()
  for (const item of Array.isArray(knownPaths) ? knownPaths : [...(knownPaths || [])]) {
    const path = normalizeObjectPath(item)
    if (!path) continue
    const base = path.slice(path.lastIndexOf('/') + 1)
    const list = index.get(base) || []
    list.push(path)
    index.set(base, list)
  }
  return index
}

/**
 * 校验一个候选批次。
 *
 * @param {Array<{path?: string, entry?: string, new_entry?: string, candidate_id?: string, source_sha256?: string}>} entries
 * @param {object} [options]
 * @param {Iterable<string>} [options.knownPaths] 受管对象路径集合（代码卷条目路径）
 * @param {string} [options.metaText] meta 卷正文（用于取标签字典）
 * @param {object} [options.dictionary] 已解析的字典（优先于 metaText）
 * @returns {{ok: boolean, checked: number, findings: Array, counts: {errors: number, warnings: number}}}
 */
export function validateBatch(entries, options) {
  const list = Array.isArray(entries) ? entries : []
  const opts = options || {}
  const dictionary = opts.dictionary || (opts.metaText ? dictionaryFromMeta(opts.metaText) : null)
  const known = opts.knownPaths ? new Set([...opts.knownPaths].map(normalizeObjectPath).filter(Boolean)) : null
  const bases = known ? basenameIndex(known) : null
  const findings = []
  const seenPaths = new Set()
  let checked = 0

  list.forEach((candidate, index) => {
    const entry = { index, path: normalizeObjectPath(candidate && candidate.path ? candidate.path : '') }
    const text = str((candidate && (candidate.entry || candidate.new_entry)) || '')
    checked += 1

    if (text === '') {
      findings.push(finding(entry, { rule_code: 'fras_entry_empty', message: '条目为空：需要一整行 `<path>[<tag>]: F:... | R:... | A:... | S:...`' }))
      return
    }
    const parsed = parseEntryLine(text)
    if (!parsed.ok) {
      findings.push(finding(entry, { rule_code: 'fras_entry_unparsable', message: `条目无法解析：${parsed.note}` }))
      return
    }
    if (entry.path && parsed.path) {
      const parsedFull = normalizeObjectPath(parsed.path)
      const entryBase = entry.path.slice(entry.path.lastIndexOf('/') + 1)
      const parsedBase = parsedFull.slice(parsedFull.lastIndexOf('/') + 1)
      if (entryBase !== parsedBase) {
        findings.push(finding(entry, { rule_code: 'fras_path_mismatch', message: `条目里的路径 ${parsed.path} 与候选路径 ${entry.path} 不一致` }))
      }
    }
    entry.path = entry.path || normalizeObjectPath(parsed.path)

    if (seenPaths.has(entry.path)) {
      findings.push(finding(entry, { rule_code: 'fras_duplicate_in_batch', message: `同一路径在批次里出现多次：${entry.path}` }))
    }
    seenPaths.add(entry.path)

    if (known && entry.path && !known.has(entry.path)) {
      findings.push(finding(entry, { rule_code: 'fras_path_not_managed', severity: 'warn', message: `${entry.path} 不在代码卷条目里（新增文件时正常；改写已有文件时说明路径写错了）` }))
    }

    const tag = checkTag(parsed.tag, dictionary)
    if (!tag.valid) {
      findings.push(finding(entry, { rule_code: 'fras_tag_invalid', actual: parsed.tag, message: `Tag ${parsed.tag || '(空)'} 不合法：${tag.issues.join('；')}` }))
    }
    const c = tag.c

    const fRunes = runeLength(parsed.f)
    if (fRunes > PREFLIGHT_LIMITS.f.runes) {
      findings.push(finding(entry, { field: 'F', rule_code: 'fras_f_too_long', actual: fRunes, limit: PREFLIGHT_LIMITS.f.runes, message: `F 含 ${fRunes} 个 Unicode 字符，上限 ${PREFLIGHT_LIMITS.f.runes}` }))
    }
    const rRunes = runeLength(parsed.r)
    if (rRunes > PREFLIGHT_LIMITS.r.runes) {
      findings.push(finding(entry, { field: 'R', rule_code: 'fras_r_too_long', actual: rRunes, limit: PREFLIGHT_LIMITS.r.runes, message: `R 含 ${rRunes} 个 Unicode 字符，上限 ${PREFLIGHT_LIMITS.r.runes}` }))
    }
    const aRunes = runeLength(parsed.a)
    if (aRunes > PREFLIGHT_LIMITS.a.runes) {
      findings.push(finding(entry, { field: 'A', rule_code: 'fras_a_too_long', actual: aRunes, limit: PREFLIGHT_LIMITS.a.runes, message: `A 含 ${aRunes} 个 Unicode 字符，上限 ${PREFLIGHT_LIMITS.a.runes}` }))
    }

    const rItems = splitRItems(parsed.r)
    if (rItems.length > PREFLIGHT_LIMITS.r.items) {
      findings.push(finding(entry, { field: 'R', rule_code: 'fras_r_too_many_items', actual: rItems.length, limit: PREFLIGHT_LIMITS.r.items, message: `R 有 ${rItems.length} 项，上限 ${PREFLIGHT_LIMITS.r.items} 项（用 ; 分隔）` }))
    }
    const aItems = splitAItems(parsed.a)
    if (aItems.length > PREFLIGHT_LIMITS.a.items) {
      findings.push(finding(entry, { field: 'A', rule_code: 'fras_a_too_many_items', actual: aItems.length, limit: PREFLIGHT_LIMITS.a.items, message: `A 有 ${aItems.length} 项，上限 ${PREFLIGHT_LIMITS.a.items} 项（按 ASCII 逗号/分号/顿号切分）` }))
    }

    if (c > 0) {
      const sLimits = sLimitsForC(c)
      const sRunes = runeLength(parsed.s)
      if (sLimits.runes && sRunes > sLimits.runes) {
        findings.push(finding(entry, { field: 'S', rule_code: 'fras_s_too_long', actual: sRunes, limit: sLimits.runes, message: `S 含 ${sRunes} 个 Unicode 字符，C${c} 档上限 ${sLimits.runes}` }))
      }
      const sTokens = tokenEstimate(parsed.s)
      if (sLimits.tokens && sTokens > sLimits.tokens) {
        findings.push(finding(entry, { field: 'S', rule_code: 'entry_field_budget_exceeded', actual: sTokens, limit: sLimits.tokens, message: `S 按 UTF-8 字节/3 计 ${sTokens} tokens，C${c} 档上限 ${sLimits.tokens}` }))
      }
      const rTokens = tokenEstimate(parsed.r)
      const rTokenLimit = rTokenLimitForC(c)
      if (rTokenLimit && rTokens > rTokenLimit) {
        findings.push(finding(entry, { field: 'R', rule_code: 'entry_field_budget_exceeded', actual: rTokens, limit: rTokenLimit, message: `R 按 UTF-8 字节/3 计 ${rTokens} tokens，C${c} 档上限 ${rTokenLimit}` }))
      }
    }

    if (known && bases) {
      for (const item of rItems) {
        if (!/^code:/i.test(item)) {
          findings.push(finding(entry, { field: 'R', rule_code: 'fras_relation_not_canonical', severity: 'warn', message: `R 项 ${item} 不是 code: 规范身份` }))
          continue
        }
        const target = normalizeObjectPath(item)
        if (!known.has(target)) {
          const base = target.slice(target.lastIndexOf('/') + 1)
          const same = bases.get(base) || []
          if (same.length > 0) {
            findings.push(finding(entry, { field: 'R', rule_code: 'fras_relation_target_ambiguous', message: `R 目标 ${target} 不存在；同名文件名出现在 ${same.slice(0, 3).join('、')}${same.length > 3 ? ' 等' : ''}，请写完整仓库相对路径` }))
          } else {
            findings.push(finding(entry, { field: 'R', rule_code: 'fras_relation_target_missing', message: `R 目标 ${target} 不在受管对象里（悬空引用）` }))
          }
        }
      }
    }

    const candidateId = str(candidate && candidate.candidate_id)
    if (candidateId && !/^[0-9a-f]{64}$/i.test(candidateId)) {
      findings.push(finding(entry, { rule_code: 'candidate_id_invalid', message: `candidate_id 不是 64 位十六进制（长度 ${candidateId.length}）` }))
    }
    const sourceSha = str(candidate && candidate.source_sha256)
    if (sourceSha && !/^[0-9a-f]{64}$/i.test(sourceSha)) {
      findings.push(finding(entry, { rule_code: 'source_sha256_invalid', message: `source_sha256 不是 64 位十六进制（长度 ${sourceSha.length}）` }))
    }
  })

  const errors = findings.filter((item) => item.severity !== 'warn').length
  return { ok: errors === 0, checked, findings, counts: { errors, warnings: findings.length - errors } }
}

/** 人类可读的一行 finding。 */
export function formatFinding(item) {
  const where = item.path ? `${item.path}` : `#${item.index}`
  const field = item.field ? ` ${item.field}` : ''
  const amount = item.actual !== null && item.limit !== null ? `（${item.actual}/${item.limit}）` : ''
  return `${item.severity === 'warn' ? '警告' : '错误'} ${where}${field} ${item.rule_code}${amount} — ${item.message}`
}

/** 把 findings 归并成“按字段计数”的摘要，便于页面顶部展示。 */
export function summarizeFindings(findings) {
  const list = Array.isArray(findings) ? findings : []
  const byField = {}
  const byRule = {}
  for (const item of list) {
    const field = item.field || '其他'
    byField[field] = (byField[field] || 0) + 1
    byRule[item.rule_code] = (byRule[item.rule_code] || 0) + 1
  }
  return {
    errors: list.filter((item) => item.severity !== 'warn').length,
    warnings: list.filter((item) => item.severity === 'warn').length,
    byField,
    byRule,
  }
}
