/**
 * 批次预检（lib/preflight.js）的零依赖单测。
 *
 * 断言口径来自 aoci-rc19 `update-entry --preview` 的实测限额：
 * F 160 runes、R 360 runes/8 项、A 400 runes/6 项、
 * S rune 档 50/200/600、R token 档 50/90/140/180、S token 档 40/80/140/200，
 * token 按 UTF-8 字节 ÷ 3 向上取整。
 */

import assert from 'node:assert/strict'
import test from 'node:test'

import {
  PREFLIGHT_LIMITS,
  checkTag,
  dictionaryFromMeta,
  formatFinding,
  normalizeObjectPath,
  parseEntryLine,
  runeLength,
  sLimitsForC,
  splitAItems,
  splitRItems,
  summarizeFindings,
  tokenEstimate,
  validateBatch,
} from '../lib/preflight.js'

const repeat = (unit, count) => unit.repeat(count)

/** 构造一条合法条目。 */
function line(path, tag, fields) {
  return `${path}[${tag}]: F:${fields.f || '一句话'} | R:${fields.r || '-'} | A:${fields.a || '-'} | S:${fields.s || '-'}`
}

const META = [
  '[Tag dictionary: code]',
  '#A Layer: C-共享基础 E-入口边界 A-应用编排 D-领域逻辑 K-算法计算 M-中间件 P-持久化 I-集成适配 R-运行基础 L-库与SDK F-声明配置 O-运维交付 T-测试验证 S-文档规范 X-开发工具 Z-其他',
  '#B Module: G-跨域通用 U-用户交互 B-核心业务 D-数据状态 I-身份权限 N-网络协议 M-消息事件 S-安全隐私 C-配置策略 O-可观测性 R-可靠性恢复 P-性能资源 W-流程调度 A-分析智能 H-硬件设备 L-本地化 V-构建发布 Q-质量保障 E-扩展插件 Z-其他',
  '#C Importance: 9-最高 8-很高 7-高 6-较高 5-中等 4-较低 3-低 2-很低 1-最低',
  '#E Scale: L-大>400 M-中200-400 S-小100-200 T-微<100',
].join('\n')

test('runes 按码点计数、token 按 UTF-8 字节/3 向上取整', () => {
  assert.equal(runeLength('abc'), 3)
  assert.equal(runeLength('😀'), 1)
  assert.equal(runeLength('长'.repeat(50)), 50)
  assert.equal(tokenEstimate(''), 0)
  assert.equal(tokenEstimate('约'.repeat(150)), 150)
  assert.equal(tokenEstimate('abcd'), 2)
})

test('解析一行条目：路径、标签与 F/R/A/S 四段', () => {
  const parsed = parseEntryLine('lib/viz.js[KU7M]: F:看板聚合 | R:code:lib/index.js ; code:lib/client.js | A:一行 | S:-')
  assert.equal(parsed.ok, true)
  assert.equal(parsed.path, 'lib/viz.js')
  assert.equal(parsed.tag, 'KU7M')
  assert.equal(parsed.f, '看板聚合')
  assert.equal(parsed.r, 'code:lib/index.js ; code:lib/client.js')
  assert.equal(parsed.a, '一行')
  assert.equal(parsed.s, '-')
  assert.equal(parseEntryLine('没有前缀').ok, false)
  assert.equal(parseEntryLine('').ok, false)
})

test('R/A 按 CLI 口径切分', () => {
  assert.deepEqual(splitRItems('-'), [])
  assert.deepEqual(splitRItems('code:a ; code:b'), ['code:a', 'code:b'])
  assert.deepEqual(splitAItems('-'), [])
  assert.deepEqual(splitAItems('一,二;三、四'), ['一', '二', '三', '四'])
})

test('Tag 必须是 compact A+B+数字C+[D]+E，且字母在字典内', () => {
  const dict = dictionaryFromMeta(META)
  assert.equal(checkTag('EG7T', dict).c, 7)
  assert.equal(checkTag('KU7M', dict).valid, true)
  assert.equal(checkTag('FVT4L', dict).valid, false) // C 位是 T 不是数字
  assert.equal(checkTag('FQT3', dict).valid, false) // 少一位
  const q = checkTag('QZ9S', dict)
  assert.equal(q.valid, false)
  assert.match(q.issues.join(' '), /A 层/)
})

test('字段 rune 上限：F 160 / R 360 / A 400', () => {
  const base = { f: '一句话', r: '-', a: '-', s: '-' }
  const f = validateBatch([{ path: 'a.js', entry: line('a.js', 'KU7T', { ...base, f: repeat('长', 161) }) }])
  assert.equal(f.ok, false)
  assert.ok(f.findings.some((item) => item.rule_code === 'fras_f_too_long' && item.limit === 160))
  const r = validateBatch([{ path: 'a.js', entry: line('a.js', 'KU7T', { ...base, r: 'code:' + repeat('x', 361) }) }])
  assert.ok(r.findings.some((item) => item.rule_code === 'fras_r_too_long' && item.limit === 360))
  const a = validateBatch([{ path: 'a.js', entry: line('a.js', 'KU7T', { ...base, a: repeat('条', 401) }) }])
  assert.ok(a.findings.some((item) => item.rule_code === 'fras_a_too_long' && item.limit === 400))
  assert.equal(validateBatch([{ path: 'a.js', entry: line('a.js', 'KU7T', base) }]).ok, true)
})

test('items 上限：R 8 项、A 6 项', () => {
  const base = { f: '一句话', r: '-', a: '-', s: '-' }
  const r9 = Array.from({ length: 9 }, (_, index) => `code:p${index}.js`).join(' ; ')
  const r = validateBatch([{ path: 'a.js', entry: line('a.js', 'KU7T', { ...base, r: r9 }) }])
  assert.ok(r.findings.some((item) => item.rule_code === 'fras_r_too_many_items' && item.limit === 8))
  const a7 = Array.from({ length: 7 }, (_, index) => `项${index}`).join(',')
  const a = validateBatch([{ path: 'a.js', entry: line('a.js', 'KU7T', { ...base, a: a7 }) }])
  assert.ok(a.findings.some((item) => item.rule_code === 'fras_a_too_many_items' && item.limit === 6))
})

test('S 双上限按 C 档：C7 rune 200 / token 80，C9 rune 600 / token 200', () => {
  assert.deepEqual(sLimitsForC(7), { runes: 200, tokens: 80 })
  assert.deepEqual(sLimitsForC(9), { runes: 600, tokens: 200 })
  const long = validateBatch([{ path: 'a.js', entry: line('a.js', 'KU7T', { s: repeat('约', 201) }) }])
  assert.ok(long.findings.some((item) => item.rule_code === 'fras_s_too_long' && item.limit === 200))
  const budget = validateBatch([{ path: 'a.js', entry: line('a.js', 'KU7T', { s: repeat('约', 150) }) }])
  assert.ok(budget.findings.some((item) => item.rule_code === 'entry_field_budget_exceeded' && item.field === 'S' && item.limit === 80))
  const c9 = validateBatch([{ path: 'a.js', entry: line('a.js', 'KU9T', { s: repeat('约', 201) }) }])
  assert.ok(!c9.findings.some((item) => item.rule_code === 'fras_s_too_long'))
})

test('R 的 token 上限按 C 档（C7 = 90）', () => {
  const r = 'code:' + repeat('y', 300)
  const result = validateBatch([{ path: 'a.js', entry: line('a.js', 'KU7T', { r }) }])
  assert.ok(result.findings.some((item) => item.rule_code === 'entry_field_budget_exceeded' && item.field === 'R' && item.limit === 90))
  assert.ok(!validateBatch([{ path: 'a.js', entry: line('a.js', 'KU9T', { r }) }]).findings.some((item) => item.field === 'R'))
})

test('R 目标：受管集合内的悬空与 basename 歧义都能提前报出', () => {
  const knownPaths = ['lib/index.js', 'lib/client.js', 'api/index.js']
  const missing = validateBatch(
    [{ path: 'lib/index.js', entry: line('lib/index.js', 'KU7T', { r: 'code:lib/nothere.js' }) }],
    { knownPaths },
  )
  assert.ok(missing.findings.some((item) => item.rule_code === 'fras_relation_target_missing'))
  const ambiguous = validateBatch(
    [{ path: 'lib/index.js', entry: line('lib/index.js', 'KU7T', { r: 'code:index.js' }) }],
    { knownPaths },
  )
  assert.ok(ambiguous.findings.some((item) => item.rule_code === 'fras_relation_target_ambiguous'))
  const fine = validateBatch(
    [{ path: 'lib/index.js', entry: line('lib/index.js', 'KU7T', { r: 'code:lib/client.js' }) }],
    { knownPaths },
  )
  assert.equal(fine.ok, true, formatFinding(fine.findings[0] || {}))
})

test('批次级检查：路径重复、路径与管理集合不一致、candidate 元数据格式', () => {
  const dup = validateBatch([
    { path: 'a.js', entry: line('a.js', 'KU7T', {}) },
    { path: 'a.js', entry: line('a.js', 'KU7T', {}) },
  ])
  assert.ok(dup.findings.some((item) => item.rule_code === 'fras_duplicate_in_batch'))
  const mismatch = validateBatch([{ path: 'b.js', entry: line('a.js', 'KU7T', {}) }])
  assert.ok(mismatch.findings.some((item) => item.rule_code === 'fras_path_mismatch'))
  const badId = validateBatch([{ path: 'a.js', entry: line('a.js', 'KU7T', {}), candidate_id: 'abc', source_sha256: 'zzz' }])
  assert.ok(badId.findings.some((item) => item.rule_code === 'candidate_id_invalid'))
  assert.ok(badId.findings.some((item) => item.rule_code === 'source_sha256_invalid'))
  const goodId = 'a'.repeat(64)
  assert.equal(validateBatch([{ path: 'a.js', entry: line('a.js', 'KU7T', {}), candidate_id: goodId, source_sha256: goodId }]).ok, true)
})

test('字典来自 meta：非法字母给出警告而非崩溃；摘要按字段计数', () => {
  const dict = dictionaryFromMeta('')
  assert.equal(dict.hasDictionary, false)
  const result = validateBatch([{ path: 'a.js', entry: line('a.js', 'QQ1Z', {}) }], { dictionary: dict })
  assert.ok(result.findings.some((item) => item.rule_code === 'fras_tag_invalid'))
  const summary = summarizeFindings([
    { field: 'S', rule_code: 'entry_field_budget_exceeded', severity: 'error' },
    { field: 'S', rule_code: 'fras_s_too_long', severity: 'error' },
    { field: 'R', rule_code: 'fras_relation_not_canonical', severity: 'warn' },
  ])
  assert.deepEqual(summary, { errors: 2, warnings: 1, byField: { S: 2, R: 1 }, byRule: { entry_field_budget_exceeded: 1, fras_s_too_long: 1, fras_relation_not_canonical: 1 } })
  assert.equal(PREFLIGHT_LIMITS.f.runes, 160)
  assert.equal(normalizeObjectPath('code:lib\\x.js'), 'lib/x.js')
})
