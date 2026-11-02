/**
 * dsh-aoci-panel —— 认知视图数据层（纯 Node，只读）。
 *
 * 面板的「认知」tab 回答一个问题：AOCI 对这个仓库到底做了什么、对开发者
 * 有什么用。数据全部来自仓库内既有产物，本模块不调用 aoci CLI、不写任何
 * 文件、不修改 aoci.txt / .aoci 正式资产：
 *
 *   1. 条目与约束：解析 aoci.code.txt（F/R/A/S），抽出全部 S 约束与目录分布；
 *   2. 变更账本：`git log -p -- aoci.code.txt`，逐提交列出新增/更新/删除的条目；
 *   3. 健康时间线：列举 .aoci/verify_history 里最近的 verify 记录；
 *   4. 资产清单：aoci.txt / aoci.code.txt / aoci.meta.txt / .aoci/baseline.json
 *      / .aoci/ledger.jsonl / .aoci/verify_history 的存在、大小与最后写入时间。
 *
 * 与宿主半的其余部分（lib/index.js）保持同样的只读边界；这里的 node:fs 与
 * node:child_process 用法都限定在读取仓库文件与执行 `git log` 两类操作。
 */

import { promises as fsp } from 'node:fs'
import { execFile } from 'node:child_process'
import { join } from 'node:path'

/** 变更账本最多回看多少个提交。 */
const COMMIT_LIMIT = 8
/** 账本里展示的 F 摘要长度。 */
const LEDGER_F_LIMIT = 200
/** 健康时间线最多展示多少条 verify 记录。 */
const VERIFY_LIMIT = 10
/** git 调用的兜底超时（毫秒）。 */
const GIT_TIMEOUT_MS = 20000
/** 演进曲线最多回看多少个索引提交（「项目演进」要一条能看出增长/收敛的曲线）。 */
const EVOLUTION_COMMIT_LIMIT = 60
/** 治理账本读取上限：超过时只读尾部（账本按事件追加，尾部才是最新事实）。 */
const LEDGER_READ_BYTES = 16 * 1024 * 1024
/** 治理账本按天聚合最多保留多少天。 */
const LEDGER_DAY_LIMIT = 30
/** 「AI 行动」最近事件流展示条数。 */
const RECENT_EVENT_LIMIT = 40
/** 「需要注意」事件条数。 */
const ATTENTION_LIMIT = 8
/** 演进曲线目录差异展示条数。 */
const DIR_DELTA_LIMIT = 20

/**
 * 治理账本 op 的中文名。
 *
 * 账本里的 op 是机器事件名（overview / maintain / update_entries_batch…），
 * 不翻译的话用户只能看到一堆英文；这里把它翻成「模型刚做了什么」。
 */
const OP_LABELS = {
  overview: '读取全量索引',
  maintain: '领取创作批次',
  update_entries_batch: '写入条目',
  update_entries_batch_recover: '恢复未完成写入',
  remove_entry: '移除条目',
  auto_finalize: '自动收尾',
  verify: '结构校验',
  check: '治理检查',
  cognition_check: '轻量认知校验',
  managed_scope_change_apply: '应用受管范围变更',
  rules: '读取运行合同',
  header_show: '读取 Header/Meta',
  get_entries: '按需读取条目',
  scan: '全量扫描',
}

/** 会改变索引内容的事件（用于区分「读」与「写」）。 */
const WRITE_OPS = new Set([
  'update_entries_batch',
  'update_entries_batch_recover',
  'remove_entry',
  'auto_finalize',
  'managed_scope_change_apply',
])

/** 时间戳 → 毫秒；解析不了返回 null。 */
function tsMs(value) {
  const text = str(value).trim()
  if (!text) return null
  const parsed = Date.parse(text)
  return Number.isFinite(parsed) ? parsed : null
}

/** 毫秒差 → 天数（保留一位小数）。 */
function daysBetween(from, to) {
  if (from === null || to === null) return null
  return Math.round(((to - from) / 86400000) * 10) / 10
}

/** AOCI 在仓库里生成并维护的资产；用途文案与 README 保持一致。 */
const ASSET_SPEC = [
  { path: 'aoci.txt', use: '项目根卷：Header/Meta 规则与全局认知入口' },
  { path: 'aoci.code.txt', use: '代码卷：逐文件认知（F/R/A/S）' },
  { path: 'aoci.meta.txt', use: '元卷：项目级共享规则与标签字典' },
  { path: join('.aoci', 'baseline.json'), use: '基线指纹：受管源文件的内容哈希' },
  { path: join('.aoci', 'ledger.jsonl'), use: '治理账本：每次 maintain/verify 的审计记录' },
  { path: join('.aoci', 'verify_history'), use: '校验历史：最近若干次 verify 记录', dir: true },
]

function str(value) {
  return value === undefined || value === null ? '' : String(value)
}

function num(value) {
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : 0
}

function clip(value, limit) {
  const text = str(value)
  return text.length > limit ? text.slice(0, limit) + '…' : text
}

/** 路径归一：反斜杠转正斜杠、去掉尾部斜杠（与宿主半 norm 一致）。 */
function norm(value) {
  return str(value).replace(/\\/g, '/').replace(/\/+$/, '')
}

function winJoin(dir, leaf) {
  return str(dir).replace(/[\\/]+$/, '') + '\\' + str(leaf)
}

/** 解析根清单：`#Key: value` 进 meta，`#Volume: k=v ...` 进 volumes。 */
export function parseManifest(raw) {
  const meta = {}
  const volumes = []
  for (const line of str(raw).split(/\r?\n/)) {
    const trimmed = line.trim()
    if (!trimmed) continue
    if (trimmed.indexOf('#Volume:') === 0) {
      const kv = {}
      for (const part of trimmed.slice(8).trim().split(/\s+/)) {
        const at = part.indexOf('=')
        if (at > 0) kv[part.slice(0, at)] = part.slice(at + 1)
      }
      volumes.push({
        id: str(kv.id),
        kind: str(kv.kind),
        path: str(kv.path),
        format: str(kv.format),
        state: str(kv.state),
      })
    } else if (trimmed.charAt(0) === '#') {
      const at = trimmed.indexOf(':')
      if (at > 1) meta[trimmed.slice(1, at).trim()] = trimmed.slice(at + 1).trim()
    }
  }
  return { meta, volumes }
}

/**
 * 解析卷文件：`===<目录>===` 为分节，其余非注释行为
 * `name[TAGS]: F:… | R:… | A:… | S:…`。切分方式与宿主半 parseVolume 一致。
 */
export function parseVolume(raw, repoRoot) {
  const lines = str(raw).split(/\r?\n/)
  const entries = []
  let dir = ''
  for (const line of lines) {
    const trimmed = line.trim()
    if (!trimmed) continue
    if (trimmed.charAt(0) === '#') continue
    if (trimmed.indexOf('===') === 0) {
      dir = trimmed.replace(/^=+/, '').replace(/=+$/, '').trim()
      continue
    }
    const head = /^(.+?)\[([^\]]*)\]:\s*(.*)$/.exec(trimmed)
    if (!head) continue
    const label = head[1].trim()
    const tags = head[2].trim()
    const rest = head[3]
    let f = rest
    let r = ''
    let a = ''
    let s = ''
    const iS = rest.lastIndexOf(' | S:')
    const iA = rest.lastIndexOf(' | A:')
    const iR = rest.lastIndexOf(' | R:')
    if (iR > 2 && iA > iR && iS > iA) {
      // 分隔符 ' | R:' / ' | A:' / ' | S:' 都是 5 个字符：
      // 起点是 lastIndexOf 命中的空格，所以 +5 才落在 R/A/S 正文的第一个字符上。
      f = rest.slice(2, iR)
      r = rest.slice(iR + 5, iA)
      a = rest.slice(iA + 5, iS)
      s = rest.slice(iS + 5)
    } else if (rest.indexOf('F:') === 0) {
      f = rest.slice(2)
    }
    const dirNorm = norm(dir)
    const rootLow = norm(repoRoot).toLowerCase()
    const rel =
      rootLow && dirNorm.toLowerCase().indexOf(rootLow) === 0
        ? dirNorm.slice(norm(repoRoot).length).replace(/^\/+/, '')
        : ''
    entries.push({
      id: (rel ? rel + '/' : '') + label,
      name: label,
      dir: rel,
      tags,
      f: f.trim(),
      r: r.trim(),
      a: a.trim(),
      s: s.trim(),
    })
  }
  return entries
}

/**
 * 从一段 `git log -p` 文本解析逐提交的条目变更。
 *
 * 输入格式由本模块调用处固定为 `--format=@@@%h|%ad|%s --date=iso-strict`，
 * 因此提交头可无歧义识别；其余行只看 diff 的 `+` / `-` 前缀。
 */
export function parseCommitLog(raw) {
  const commits = []
  let current = null
  let dir = ''
  const push = () => {
    if (current) commits.push(current)
  }
  for (const line of str(raw).split(/\r?\n/)) {
    if (line.indexOf('@@@') === 0) {
      push()
      const parts = line.slice(3).split('|')
      current = {
        hash: str(parts[0]).trim(),
        date: str(parts[1]).trim(),
        subject: str(parts.slice(2).join('|')).trim(),
        ops: [],
      }
      dir = ''
      continue
    }
    if (!current) continue
    const marker = line.charAt(0)
    if (marker !== '+' && marker !== '-' && marker !== ' ') continue
    const body = line.slice(1)
    const section = /^=+\s*(.*?)\s*=+$/.exec(body.trim())
    if (section) {
      dir = section[1]
      continue
    }
    const head = /^(.+?)\[([^\]]*)\]:\s*(.*)$/.exec(body.trim())
    if (!head) continue
    const kind = marker === '+' ? 'add' : marker === '-' ? 'del' : 'ctx'
    if (kind === 'ctx') continue
    const rest = head[3]
    let f = rest
    if (rest.indexOf('F:') === 0) {
      const iR = rest.indexOf(' | R:')
      f = iR > 2 ? rest.slice(2, iR) : rest.slice(2)
    }
    current.ops.push({
      kind,
      name: head[1].trim(),
      tags: head[2].trim(),
      dir: norm(dir),
      f: clip(f.trim(), LEDGER_F_LIMIT),
    })
  }
  push()
  for (const commit of commits) {
    // 同一提交里同一文件先删后加 = 内容被重写：合并成一条「更新」，并同时保留
    // 旧 F（before）与新 F（after）。只留新文本的话，「AI 改了什么」就只剩结论、
    // 看不到它改掉了什么，这正是用户看不懂演进的主要原因之一。
    const byKey = new Map()
    for (const op of commit.ops) {
      const key = op.dir + '/' + op.name
      const row = byKey.get(key) || { add: null, del: null }
      if (op.kind === 'del') row.del = op
      else if (op.kind === 'add') row.add = op
      byKey.set(key, row)
    }
    const merged = []
    let adds = 0
    let updates = 0
    let removes = 0
    for (const row of byKey.values()) {
      const add = row.add
      const del = row.del
      if (add && del) {
        updates += 1
        merged.push({
          kind: 'update',
          name: add.name,
          dir: add.dir,
          tags: add.tags,
          f: add.f,
          before: del.f,
        })
      } else if (add) {
        adds += 1
        merged.push({ kind: 'add', name: add.name, dir: add.dir, tags: add.tags, f: add.f })
      } else if (del) {
        removes += 1
        merged.push({ kind: 'del', name: del.name, dir: del.dir, tags: del.tags, f: del.f })
      }
    }
    merged.sort((left, right) => (left.dir + '/' + left.name).localeCompare(right.dir + '/' + right.name))
    commit.ops = merged
    commit.changed = merged.length
    commit.adds = adds
    commit.updates = updates
    commit.removes = removes
    commit.delta = adds - removes
  }
  return commits
}

/** 执行一个本地命令并返回 stdout（失败时返回空串，不抛错）。 */
function runCapture(file, args, cwd) {
  return new Promise((resolve) => {
    let settled = false
    const done = (value) => {
      if (settled) return
      settled = true
      resolve(value)
    }
    try {
      execFile(
        file,
        args,
        { cwd, timeout: GIT_TIMEOUT_MS, windowsHide: true, maxBuffer: 32 * 1024 * 1024 },
        (error, stdout) => done(error ? '' : str(stdout)),
      )
    } catch (error) {
      done('')
    }
    setTimeout(() => done(''), GIT_TIMEOUT_MS + 2000).unref?.()
  })
}

/** 读取目录列表；不存在或不可读时返回空数组。 */
async function listDirSafe(dir) {
  try {
    const items = await fsp.readdir(join(dir), { withFileTypes: true })
    return items.map((item) => ({ name: item.name, dir: item.isDirectory() }))
  } catch (error) {
    return []
  }
}

/** 读取文件大小与修改时间；不存在时返回 null。 */
async function statSafe(path) {
  try {
    const info = await fsp.stat(path)
    return { size: info.size, mtime: info.mtimeMs, dir: info.isDirectory() }
  } catch (error) {
    return null
  }
}

/** 列出 verify 历史（文件名按时间倒序，取最近若干条）。 */
async function readVerifies(repo) {
  const dir = join(repo, '.aoci', 'verify_history')
  const files = (await listDirSafe(dir))
    .filter((item) => item.dir === false && /\.txt$/i.test(item.name))
    .map((item) => item.name)
    .sort()
    .reverse()
    .slice(0, VERIFY_LIMIT)
  const out = []
  for (const name of files) {
    let text = ''
    try {
      text = await fsp.readFile(join(dir, name), 'utf8')
    } catch (error) {
      continue
    }
    const result = clip(str(text).split(/\r?\n/)[0], 160)
    const composite = (/composite_identity:\s*([0-9a-f]{64})/i.exec(text) || [])[1] || ''
    const match = /^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})Z/.exec(name)
    const ms = match
      ? Date.UTC(
          Number(match[1]),
          Number(match[2]) - 1,
          Number(match[3]),
          Number(match[4]),
          Number(match[5]),
          Number(match[6]),
        )
      : null
    out.push({ file: name, time: ms, result, composite })
  }
  return out
}

/**
 * 解析治理账本 `.aoci/ledger.jsonl`（每行一个 JSON 事件）。
 *
 * 账本是「AI 到底做了什么」唯一的机器记录：git 只记索引结果，账本记过程
 * （读过几次全量索引、写了几批条目、有没有失败与恢复）。坏行直接跳过，
 * 不让一行被截断的尾巴拖垮整个视图。
 */
export function parseLedger(raw) {
  const events = []
  for (const line of str(raw).split(/\r?\n/)) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.charAt(0) !== '{') continue
    try {
      const event = JSON.parse(trimmed)
      if (event && typeof event === 'object' && !Array.isArray(event)) events.push(event)
    } catch (error) {
      // 忽略坏行
    }
  }
  return events
}

/** 一条账本事件 → 一句人话（用于「AI 行动」事件流与注意事项）。 */
function eventDetail(event) {
  const op = str(event.op)
  const paths = num(event.paths_count)
  if (op === 'overview') {
    return '全量索引 ' + num(event.entry_count) + ' 条 ≈' + num(event.estimated_tokens) + ' tokens'
  }
  if (op === 'update_entries_batch') {
    return '写入 ' + num(event.applied_count) + ' 条条目' + (paths ? '（' + paths + ' 个对象）' : '')
  }
  if (op === 'remove_entry') return '移除 ' + num(event.applied_count) + ' 条条目'
  if (op === 'maintain') return '比对 ' + paths + ' 个受管对象 → ' + (str(event.result) || 'ok')
  if (op === 'auto_finalize') return '收尾 ' + num(event.semantic_files) + ' 个语义文件'
  if (op === 'update_entries_batch_recover') return '恢复 ' + num(event.recovered_count) + ' 条未完成写入'
  if (op === 'managed_scope_change_apply') return '应用受管范围变更 ' + num(event.applied_count) + ' 条'
  if (op === 'verify') return '条目 ' + num(event.entry_count) + ' · exit ' + num(event.exit_code)
  if (op === 'check') return '检查 ' + paths + ' 个文件 · exit ' + num(event.exit_code)
  if (op === 'cognition_check') return '≈' + num(event.estimated_tokens) + ' tokens'
  if (op === 'get_entries') return '读取 ' + (paths || '若干') + ' 条'
  return paths ? paths + ' 个对象' : ''
}

/** 这条事件是否需要人看一眼（失败 / 非 ok / 恢复）。 */
function eventNeedsAttention(event) {
  const result = str(event.result)
  // repair_required 是「有活要干」的正常中间态（随后就会被 update_entry 消化），
  // 不当成问题报给用户；真正要看的是失败、异常退出与恢复。
  if (result && result !== 'ok' && result !== 'repair_required') return true
  if (event.exit_code !== undefined && event.exit_code !== null && num(event.exit_code) !== 0) return true
  if (str(event.fail_code)) return true
  if (str(event.op) === 'update_entries_batch_recover') return true
  return false
}

/**
 * 把账本事件聚合成「AI 做了什么」。
 *
 * 读（reads）回答「AI 为了理解这个仓库花掉多少上下文」；写（writes）回答
 * 「AI 改了多少条目」；检查（checks）与注意（attention）回答「有没有出事」。
 */
export function summarizeLedger(events) {
  const list = Array.isArray(events) ? events : []
  const out = {
    available: list.length > 0,
    events: list.length,
    firstTs: null,
    lastTs: null,
    spanDays: null,
    bySource: {},
    operations: [],
    reads: { overviews: 0, tokens: 0, semanticFiles: 0, toolCalls: 0, lookups: 0 },
    writes: {
      batches: 0,
      entries: 0,
      removes: 0,
      maintains: 0,
      finalizes: 0,
      recoveries: 0,
      scopeChanges: 0,
    },
    checks: { verify: 0, check: 0, lastTs: null, lastResult: null },
    attention: [],
    days: [],
    recent: [],
  }
  if (list.length === 0) return out

  const opCount = new Map()
  const dayMap = new Map()
  let firstMs = null
  let lastMs = null
  for (const event of list) {
    const op = str(event.op) || 'unknown'
    opCount.set(op, (opCount.get(op) || 0) + 1)
    const source = str(event.source) || 'unknown'
    out.bySource[source] = (out.bySource[source] || 0) + 1

    const ms = tsMs(event.ts)
    if (ms !== null) {
      if (firstMs === null || ms < firstMs) firstMs = ms
      if (lastMs === null || ms > lastMs) lastMs = ms
      const day = str(event.ts).slice(0, 10)
      const bucket = dayMap.get(day) || { day, total: 0, reads: 0, writes: 0, checks: 0 }
      bucket.total += 1
      if (WRITE_OPS.has(op)) bucket.writes += 1
      else if (op === 'verify' || op === 'check') bucket.checks += 1
      else bucket.reads += 1
      dayMap.set(day, bucket)
    }

    if (op === 'overview') {
      out.reads.overviews += 1
      out.reads.tokens += num(event.estimated_tokens)
      out.reads.semanticFiles += num(event.semantic_files)
      out.reads.toolCalls += num(event.aoci_tool_calls)
    } else if (op === 'get_entries' || op === 'rules' || op === 'header_show') {
      out.reads.lookups += 1
    }
    if (op === 'update_entries_batch') {
      out.writes.batches += 1
      out.writes.entries += num(event.applied_count)
    } else if (op === 'remove_entry') {
      out.writes.removes += num(event.applied_count)
    } else if (op === 'maintain') {
      out.writes.maintains += 1
    } else if (op === 'auto_finalize') {
      out.writes.finalizes += 1
    } else if (op === 'update_entries_batch_recover') {
      out.writes.recoveries += 1
    } else if (op === 'managed_scope_change_apply') {
      out.writes.scopeChanges += 1
    }
    if (op === 'verify') out.checks.verify += 1
    if (op === 'check') out.checks.check += 1
    if (op === 'verify' || op === 'check') {
      if (!out.checks.lastTs || str(event.ts) > out.checks.lastTs) {
        out.checks.lastTs = str(event.ts)
        out.checks.lastResult = str(event.result) || (num(event.exit_code) === 0 ? 'ok' : 'failed')
      }
    }
    if (eventNeedsAttention(event)) {
      out.attention.push({
        ts: str(event.ts),
        op,
        label: OP_LABELS[op] || op,
        source,
        result: str(event.result) || (num(event.exit_code) === 0 ? 'ok' : 'failed'),
        detail: eventDetail(event),
      })
    }
  }

  out.firstTs = firstMs === null ? null : new Date(firstMs).toISOString()
  out.lastTs = lastMs === null ? null : new Date(lastMs).toISOString()
  out.spanDays = daysBetween(firstMs, lastMs)
  out.operations = [...opCount.entries()]
    .map((pair) => ({ op: pair[0], label: OP_LABELS[pair[0]] || pair[0], count: pair[1] }))
    .sort((left, right) => right.count - left.count || left.op.localeCompare(right.op))
  out.attention = out.attention.slice(-ATTENTION_LIMIT).reverse()
  out.days = [...dayMap.values()]
    .sort((left, right) => left.day.localeCompare(right.day))
    .slice(-LEDGER_DAY_LIMIT)
  out.recent = list
    .slice(-RECENT_EVENT_LIMIT)
    .reverse()
    .map((event) => {
      const op = str(event.op) || 'unknown'
      return {
        ts: str(event.ts),
        op,
        label: OP_LABELS[op] || op,
        source: str(event.source) || 'unknown',
        result: str(event.result) || (num(event.exit_code) === 0 ? 'ok' : ''),
        detail: eventDetail(event),
      }
    })
  return out
}

/**
 * 解析 aoci.meta.txt 里的标签字典。
 *
 * 形状：`#[Tag dictionary: code]` 分段，段内 `#A Layer: C-共享基础 E-入口边界 …`。
 * 只解析仓库自己声明的字典 —— 面板不内置标签含义，避免和仓库契约漂移。
 */
export function parseTagDictionary(raw) {
  const table = {}
  let domain = ''
  let letter = ''
  for (const line of str(raw).split(/\r?\n/)) {
    const trimmed = line.trim()
    if (!trimmed) continue
    const head = /^#\[Tag dictionary:\s*([a-z0-9_-]+)\]/i.exec(trimmed)
    if (head) {
      domain = head[1].toLowerCase()
      table[domain] = table[domain] || {}
      letter = ''
      continue
    }
    if (!domain) continue
    const row = /^#([A-Z])\s+([^:]+):\s*(.+)$/.exec(trimmed)
    if (!row) continue
    letter = row[1]
    const name = row[2].trim()
    const map = {}
    for (const part of row[3].trim().split(/\s+/)) {
      const at = part.indexOf('-')
      if (at > 0) map[part.slice(0, at)] = part.slice(at + 1)
    }
    table[domain][letter] = { name, map }
  }
  return table
}

/**
 * 解码一个 compact 标签：`A+B+C+[D]+E`。
 *
 * 4 位 = A B C E；5 位 = A B C D E。绝不能假设第 4 位是 C —— 真实仓库里
 * 绝大多数标签是 4 位（A+B+C+E），把第 4 位当 C 会把「规模档」读成「重要度」。
 */
export function decodeTag(tag, table, domain) {
  const text = str(tag).trim().toUpperCase()
  const dict = (table && (table[domain] || table.code)) || {}
  const parts = []
  if (text.length !== 4 && text.length !== 5) {
    return { tag: text, parts, valid: false, note: '长度 ' + text.length + '（应为 4 或 5 位）' }
  }
  const slots = text.length === 4 ? ['A', 'B', 'C', 'E'] : ['A', 'B', 'C', 'D', 'E']
  let valid = true
  for (let index = 0; index < slots.length; index += 1) {
    const letter = slots[index]
    const code = text.charAt(index)
    const group = dict[letter]
    const label = group ? group.map[code] : undefined
    if (!label) valid = false
    parts.push({
      letter,
      name: group ? group.name : letter,
      code,
      label: label || '未在字典中声明',
    })
  }
  return { tag: text, parts, valid, note: '' }
}

/** 由提交的增删差额反推「每次索引提交之后的条目数」，组成演进曲线。 */
export function buildSeries(commits, currentCount) {
  const list = Array.isArray(commits) ? commits : []
  if (list.length === 0) return []
  const points = []
  let count = num(currentCount)
  for (const commit of list) {
    // 提交列表是「新 → 旧」；当前条目数就是最新一次提交之后的数量。
    const adds = num(commit.adds)
    const removes = num(commit.removes)
    points.push({
      hash: str(commit.hash),
      date: str(commit.date),
      subject: str(commit.subject),
      count,
      delta: adds - removes,
      adds,
      removes,
      updates: num(commit.updates),
    })
    count -= adds - removes
  }
  points.reverse()
  return points.map((point, index) => ({ ...point, index: index + 1 }))
}

/** 没有索引提交时，用账本里 verify 的 entry_count 拼一条曲线。 */
export function ledgerSeries(events) {
  const list = Array.isArray(events) ? events : []
  const points = []
  for (const event of list) {
    if (str(event.op) !== 'verify') continue
    if (event.entry_count === undefined || event.entry_count === null) continue
    points.push({ date: str(event.ts), count: num(event.entry_count), hash: '', subject: 'verify' })
  }
  return points
}

/** 当前目录分布与「窗口起点之前」的目录分布作差，找增长/收缩最多的目录。 */
export function diffDirs(beforeDirs, afterDirs, limit) {
  const before = new Map((Array.isArray(beforeDirs) ? beforeDirs : []).map((row) => [row.dir, num(row.count)]))
  const after = new Map((Array.isArray(afterDirs) ? afterDirs : []).map((row) => [row.dir, num(row.count)]))
  const keys = new Set([...before.keys(), ...after.keys()])
  const rows = []
  for (const dir of keys) {
    const from = before.get(dir) || 0
    const to = after.get(dir) || 0
    if (from === to) continue
    rows.push({ dir, from, to, delta: to - from })
  }
  rows.sort((left, right) => Math.abs(right.delta) - Math.abs(left.delta) || left.dir.localeCompare(right.dir))
  return rows.slice(0, limit || DIR_DELTA_LIMIT)
}

/** 从当前目录分布倒推「最早那次索引提交之前」的目录分布（不额外调 git）。 */
function dirsBeforeCommits(dirs, commits, relDir) {
  const map = new Map((Array.isArray(dirs) ? dirs : []).map((row) => [row.dir, num(row.count)]))
  const relative = typeof relDir === 'function' ? relDir : (value) => norm(value)
  for (const commit of Array.isArray(commits) ? commits : []) {
    for (const op of commit.ops || []) {
      const dir = relative(op.dir) || '.'
      const at = map.get(dir) || 0
      if (op.kind === 'add') map.set(dir, Math.max(0, at - 1))
      else if (op.kind === 'del') map.set(dir, at + 1)
    }
  }
  return [...map.entries()]
    .map((pair) => ({ dir: pair[0], count: pair[1] }))
    .filter((row) => row.count > 0)
}

/** 读取治理账本；超过上限时只读尾部，并丢掉被截断的首行。 */
async function readLedgerRaw(repo) {
  const path = join(repo, '.aoci', 'ledger.jsonl')
  const info = await statSafe(path)
  if (!info) return ''
  if (info.size <= LEDGER_READ_BYTES) {
    return fsp.readFile(path, 'utf8').catch(() => '')
  }
  const handle = await fsp.open(path, 'r').catch(() => null)
  if (!handle) return ''
  try {
    const length = LEDGER_READ_BYTES
    const buffer = Buffer.alloc(length)
    const { bytesRead } = await handle.read(buffer, 0, length, info.size - length)
    const text = buffer.slice(0, bytesRead).toString('utf8')
    const firstBreak = text.indexOf('\n')
    return firstBreak >= 0 ? text.slice(firstBreak + 1) : ''
  } catch (error) {
    return ''
  } finally {
    await handle.close().catch(() => {})
  }
}

/** 挑一条「最能说明 F/R/A/S 长什么样」的条目：优先 S 完整、A 非 '-'、标签可解码。 */
function pickSampleEntry(entries) {
  const list = Array.isArray(entries) ? entries : []
  let best = null
  let bestScore = -1
  for (const entry of list) {
    if (!entry || !entry.f || entry.f === '-') continue
    let score = 0
    if (entry.s && entry.s !== '-') score += 3
    if (entry.a && entry.a !== '-') score += 2
    if (entry.r && entry.r !== '-') score += 1
    if (str(entry.tags).length === 4) score += 1
    if (score > bestScore) {
      best = entry
      bestScore = score
    }
  }
  return best || list[0] || null
}


/** 把条目聚合成目录维度：条目数、S 覆盖数、C9 高价值条目数。 */
export function aggregateDirs(entries) {
  const map = new Map()
  for (const entry of entries) {
    const key = entry.dir || '.'
    const row = map.get(key) || { dir: key, count: 0, sCount: 0, c9: 0 }
    row.count += 1
    if (entry.s && entry.s !== '-') row.sCount += 1
    if (/C9/.test(entry.tags)) row.c9 += 1
    map.set(key, row)
  }
  return [...map.values()].sort((a, b) => b.count - a.count || a.dir.localeCompare(b.dir))
}

/**
 * 收集一个仓库的认知视图全部数据。
 *
 * @param repo 仓库绝对路径。
 * @param governance 宿主半快照里的 `check --json` governance 事实（可为 null）。
 * @returns 认知视图数据；仓库没有 aoci.txt 时返回 `{ hasIndex: false }`。
 */
export async function collectCognition(repo, governance) {
  const manifestRaw = await fsp.readFile(winJoin(repo, 'aoci.txt'), 'utf8').catch(() => null)
  if (manifestRaw === null) return { hasIndex: false, repo }
  const manifest = parseManifest(manifestRaw)
  const entries = []
  for (const volume of manifest.volumes) {
    if (volume.kind !== 'code' && volume.kind !== 'database') continue
    if (!volume.path) continue
    const body = await fsp.readFile(winJoin(repo, volume.path), 'utf8').catch(() => null)
    if (body === null) continue
    for (const entry of parseVolume(body, repo)) {
      entries.push({ ...entry, domain: volume.kind })
    }
  }

  const constraints = entries
    .filter((entry) => entry.s && entry.s !== '-')
    .map((entry) => ({ id: entry.id, name: entry.name, dir: entry.dir, tags: entry.tags, s: entry.s }))

  const log = await runCapture(
    'git',
    [
      '-C',
      repo,
      'log',
      '-p',
      '-' + String(EVOLUTION_COMMIT_LIMIT),
      '--date=iso-strict',
      '--format=@@@%h|%ad|%s',
      '--',
      'aoci.code.txt',
    ],
    repo,
  )
  const commits = parseCommitLog(log)
  // 演进曲线要更长窗口，档案里的「变更账本」只保留最近几条，避免列表淹没用户。
  const recentCommits = commits.slice(0, COMMIT_LIMIT)
  const dirs = aggregateDirs(entries)

  const metaVolume = manifest.volumes.filter((item) => norm(item.path) === 'aoci.meta.txt')[0]
  const metaRaw = metaVolume
    ? await fsp.readFile(winJoin(repo, metaVolume.path), 'utf8').catch(() => '')
    : await fsp.readFile(winJoin(repo, 'aoci.meta.txt'), 'utf8').catch(() => '')
  const tagDict = parseTagDictionary(metaRaw)

  const ledgerEvents = parseLedger(await readLedgerRaw(repo))
  const agent = summarizeLedger(ledgerEvents)

  const assets = []
  for (const spec of ASSET_SPEC) {
    const info = await statSafe(winJoin(repo, spec.path))
    const volume = manifest.volumes.filter((item) => norm(item.path) === norm(spec.path))[0]
    assets.push({
      path: spec.path.replace(/\\/g, '/'),
      use: spec.use,
      exists: info !== null,
      size: info ? (spec.dir ? null : info.size) : null,
      mtime: info ? info.mtime : null,
      missing: volume ? volume.state === 'missing' : false,
    })
  }

  const verifies = await readVerifies(repo)

  // 治理事实（check --json 的 governance）是可选的：调用方没给二进制、或
  // aoci check 不可用时拿不到。这时绝不能把「不知道」写成 0 / false ——
  // 那会让消费者把「没查到」误读成「这个仓 0 源、未对齐」。凡是只能由
  // governance 得出的指标一律给 null，并用 degraded + reason 显式说明。
  const govAvailable =
    governance !== null &&
    governance !== undefined &&
    typeof governance === 'object' &&
    !Array.isArray(governance) &&
    Object.keys(governance).length > 0
  const g = govAvailable ? governance : {}
  const drift = g.code_drift || {}
  const budget = g.budget || {}
  const scope = g.managed_scope || {}
  const sCov = Array.isArray(budget.s_coverage) ? budget.s_coverage : []
  const latest = commits[0] || null

  // 由索引文本本身可得的数字（不依赖 governance）。
  const textEntries = entries.length
  const textS = constraints.length
  const sourceCount = govAvailable ? num(g.code_source_count) : null
  const entryCount = govAvailable ? num(g.code_entry_count) : textEntries
  const sEntries = govAvailable
    ? sCov.reduce((sum, row) => sum + num(row.entries), 0)
    : textEntries
  const sPresent = govAvailable
    ? sCov.reduce((sum, row) => sum + num(row.s_present), 0)
    : textS
  const missingConstraints = govAvailable ? num(budget.high_importance_s_absent) : null
  const important = govAvailable ? num(budget.high_importance_entries) : null

  // 演进：优先用索引提交（谁、何时、加/删了多少条）；一个索引提交都没有时
  // 退回账本里 verify 的 entry_count —— 至少还能看出条目数随时间的走向。
  const seriesPoints = buildSeries(commits, entryCount)
  const fallbackPoints = seriesPoints.length === 0 ? ledgerSeries(ledgerEvents) : []
  const points = seriesPoints.length > 0 ? seriesPoints : fallbackPoints
  const oldest = points[0] || null
  const newest = points[points.length - 1] || null
  const oldestCommit = commits.length > 0 ? commits[commits.length - 1] : null
  // 卷里的目录段是绝对路径，条目 dir 是相对路径：做目录差异前先统一成相对路径，
  // 否则两边键不相等，差异表会整片失真。
  const rootLow = norm(repo).toLowerCase()
  const rootNorm = norm(repo)
  const relDir = (value) => {
    const dir = norm(value)
    if (rootLow && dir.toLowerCase().indexOf(rootLow) === 0) {
      return dir.slice(rootNorm.length).replace(/^\/+/, '')
    }
    return dir
  }
  const touchedDirs = new Set()
  for (const commit of commits) for (const op of commit.ops || []) touchedDirs.add(relDir(op.dir) || '.')
  const evolution = {
    basis: seriesPoints.length > 0 ? 'git' : fallbackPoints.length > 0 ? 'ledger' : 'none',
    points,
    growth: {
      from: oldest ? oldest.count : null,
      to: newest ? newest.count : null,
      delta: oldest && newest ? newest.count - oldest.count : null,
      points: points.length,
      commitCount: seriesPoints.length,
      days: oldest && newest ? daysBetween(tsMs(oldest.date), tsMs(newest.date)) : null,
      dirs: touchedDirs.size,
    },
    dirDelta: oldestCommit ? diffDirs(dirsBeforeCommits(dirs, commits, relDir), dirs, DIR_DELTA_LIMIT) : [],
    dirDeltaFrom: oldestCommit
      ? { hash: oldestCommit.hash, date: oldestCommit.date, subject: oldestCommit.subject }
      : null,
  }

  const sample = pickSampleEntry(entries)
  const sampleEntry = sample
    ? {
        id: sample.id,
        name: sample.name,
        dir: sample.dir,
        tags: sample.tags,
        f: sample.f,
        r: sample.r,
        a: sample.a,
        s: sample.s,
        domain: sample.domain || 'code',
        decoded: decodeTag(sample.tags, tagDict, sample.domain || 'code'),
      }
    : null

  const metrics = {
    governanceAvailable: govAvailable,
    project: str(manifest.meta['Project']),
    sourceCount,
    entryCount,
    coveragePct:
      sourceCount !== null && sourceCount > 0 ? Math.round((entryCount / sourceCount) * 100) : null,
    blindSpots: sourceCount !== null ? Math.max(sourceCount - entryCount, 0) : null,
    sEntries,
    sPresent,
    sPct: sEntries > 0 ? Math.round((sPresent / sEntries) * 100) : null,
    missingConstraints,
    important,
    missingPct:
      important !== null && important > 0
        ? Math.round((missingConstraints / important) * 100)
        : null,
    budgetTokens: govAvailable ? num(budget.whole_index_tokens) : null,
    budgetTarget: govAvailable ? num(budget.target_tokens) : null,
    budgetPct:
      govAvailable && num(budget.target_tokens) > 0
        ? Math.round((num(budget.whole_index_tokens) / num(budget.target_tokens)) * 100)
        : null,
    budgetStatus: govAvailable ? str(budget.status) : null,
    aligned: govAvailable ? g.governance_aligned === true : null,
    driftCount: govAvailable
      ? num(drift.missing) + num(drift.orphan) + num(drift.stale) + num(drift.unbaselined)
      : null,
    pendingTransactions: govAvailable ? num(g.pending_transactions) : null,
    scopeIndex: govAvailable ? num(scope.index_count) : null,
    scopeObserve: govAvailable ? num(scope.observe_count) : null,
    scopeExclude: govAvailable ? num(scope.exclude_count) : null,
    latest: latest
      ? { hash: latest.hash, date: latest.date, subject: latest.subject, changed: latest.changed }
      : null,
    changeCount: commits.reduce((sum, commit) => sum + commit.changed, 0),
  }

  return {
    hasIndex: true,
    repo,
    degraded: !govAvailable,
    reason: govAvailable
      ? null
      : '治理快照不可用（未传 bin 参数，或本机 aoci 二进制不可用）：覆盖/预算/对齐等指标暂缺，其余视图（账本、约束、地图、资产）不受影响。',
    metrics,
    constraints,
    dirs,
    commits,
    recentCommits,
    evolution,
    agent,
    tagDict,
    sampleEntry,
    rules: manifest.meta,
    verifies,
    assets,
  }
}
