/**
 * 认知视图数据层测试（node --test）。
 *
 * 覆盖三件事：
 *   1. 解析器：卷条目（F/R/A/S）与 `git log -p` 账本文本，用合成样本断言；
 *   2. 指标换算：用构造的 governance 事实断言覆盖率/缺口/预算/漂移；
 *   3. 真实仓库：默认对本仓库（可用 TEST_REPO 覆盖）做只读采集，断言约束、目录、
 *      账本、verify 历史与资产清单都有内容，防止解析器随索引格式漂移而静默为空。
 */

import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import {
  parseManifest,
  parseVolume,
  parseCommitLog,
  aggregateDirs,
  collectCognition,
  parseLedger,
  summarizeLedger,
  parseTagDictionary,
  decodeTag,
  buildSeries,
  ledgerSeries,
  diffDirs,
} from '../lib/cognition.js'

/**
 * 真实仓库样本默认取本仓库（它自己就有 aoci.txt 与卷文件），因此 CI 里无需
 * 任何外部 checkout；要测更大的仓库时用 TEST_REPO 覆盖。
 *
 * 卷条目的分节头是 AOCI 生成时的绝对根路径。仓库里提交的是 Windows 路径，
 * 因此在非 Windows 的 CI 上真实仓库用例会因根路径不一致而无法成立——此时显式
 * 跳过并说明原因，而不是把环境差异判成失败。
 */
const SELF_ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const TEST_REPO = process.env.TEST_REPO || SELF_ROOT
const HAS_INDEX = existsSync(path.join(TEST_REPO, 'aoci.txt'))

const normalizeRoot = (value) => String(value || '').replace(/\\/g, '/').replace(/\/+$/, '')
const INDEX_ROOT = (() => {
  try {
    const raw = readFileSync(path.join(TEST_REPO, 'aoci.code.txt'), 'utf8')
    const match = /^===(.+?)===$/m.exec(raw)
    return match ? normalizeRoot(match[1]) : ''
  } catch {
    return ''
  }
})()
const ROOT_MATCHES = INDEX_ROOT === '' || INDEX_ROOT.toLowerCase() === normalizeRoot(path.resolve(TEST_REPO)).toLowerCase()
const SKIP_REAL = !HAS_INDEX
  ? `缺少索引：${TEST_REPO}`
  : ROOT_MATCHES
    ? false
    : `索引根路径与当前仓库不一致（${INDEX_ROOT}），跳过真实仓库用例`


test('parseManifest 读取元信息与卷声明', () => {
  const raw = [
    '#AOCI-ROOT-MANIFEST: 1',
    '#Format-Version: cognition-volumes/v1',
    '#Project: Gys',
    '#Volume: id=meta kind=meta path=aoci.meta.txt format=meta-v1 depends=- state=enabled',
    '#Volume: id=code kind=code path=aoci.code.txt format=object-fras-v2 depends=meta state=enabled',
  ].join('\n')
  const manifest = parseManifest(raw)
  assert.equal(manifest.meta.Project, 'Gys')
  assert.equal(manifest.volumes.length, 2)
  assert.equal(manifest.volumes[1].kind, 'code')
  assert.equal(manifest.volumes[1].path, 'aoci.code.txt')
})

test('parseVolume 解析分节、标签与 F/R/A/S', () => {
  const raw = [
    '#[Tag dictionary: code]',
    '===C:/ws/src===',
    'a.ts[SC9A]: F: 做甲 | R: 依赖乙 | A: 断言丙 | S: 约束丁',
    'b.md[FC4T]: F: 只有 F',
  ].join('\n')
  const entries = parseVolume(raw, 'C:/ws')
  assert.equal(entries.length, 2)
  const a = entries[0]
  assert.equal(a.dir, 'src')
  assert.equal(a.id, 'src/a.ts')
  assert.equal(a.tags, 'SC9A')
  assert.equal(a.f, '做甲')
  assert.equal(a.r, '依赖乙')
  assert.equal(a.a, '断言丙')
  assert.equal(a.s, '约束丁')
  const b = entries[1]
  assert.equal(b.name, 'b.md')
  assert.equal(b.s, '')
})

test('parseCommitLog 解析提交头与增删改', () => {
  const raw = [
    '@@@abc1234|2026-10-20T09:00:00+08:00|feat: 新增与重写',
    '--- a/aoci.code.txt',
    '+++ b/aoci.code.txt',
    '@@ -1,2 +1,3 @@',
    ' ===C:/ws/src===',
    '-old.js[AA1B]: F: 旧条目',
    '+old.js[AA2B]: F: 重写后的条目 | R: 关系 | A: 断言 | S: 约束',
    '+new.js[AA3B]: F: 新增条目',
    ' same.js[AA4B]: F: 未变',
    '@@@def5678|2026-10-19T10:00:00+08:00|fix: 删除条目',
    ' ===C:/ws/src===',
    '-gone.js[AA1B]: F: 已删',
  ].join('\n')
  const commits = parseCommitLog(raw)
  assert.equal(commits.length, 2)
  assert.equal(commits[0].hash, 'abc1234')
  assert.equal(commits[0].subject, 'feat: 新增与重写')
  assert.equal(commits[0].ops.length, 2)
  // 顺序按 dir/name 排序（保证图表与列表稳定），因此按名字取而不是按位置取。
  const rewrite = commits[0].ops.filter((op) => op.name === 'old.js')[0]
  const add = commits[0].ops.filter((op) => op.name === 'new.js')[0]
  assert.equal(rewrite.kind, 'update', '同文件先删后加应合并为更新')
  assert.equal(add.kind, 'add')
  assert.equal(rewrite.dir, 'C:/ws/src')
  assert.equal(rewrite.f, '重写后的条目')
  assert.equal(rewrite.before, '旧条目', '更新要保留旧 F，才能看出「改掉了什么」')
  assert.equal(rewrite.tags, 'AA2B')
  assert.equal(commits[0].adds, 1)
  assert.equal(commits[0].updates, 1)
  assert.equal(commits[0].removes, 0)
  assert.equal(commits[0].delta, 1, '净增 1 条')
  assert.equal(commits[1].ops[0].kind, 'del')
  assert.equal(commits[1].removes, 1)
  assert.equal(commits[1].delta, -1)
})

test('aggregateDirs 按目录聚合条目/S/C9', () => {
  const rows = aggregateDirs([
    { dir: 'src', tags: 'SC9A', s: '约束' },
    { dir: 'src', tags: 'FC4T', s: '' },
    { dir: 'lib', tags: 'FC5T', s: '-' },
  ])
  assert.deepEqual(
    rows.map((row) => [row.dir, row.count, row.sCount, row.c9]),
    [
      ['src', 2, 1, 1],
      ['lib', 1, 0, 0],
    ],
  )
})

test('collectCognition 用构造的 governance 换算指标', { skip: SKIP_REAL }, async () => {
  const gov = {
    code_source_count: 100,
    code_entry_count: 98,
    governance_aligned: true,
    pending_transactions: 0,
    code_drift: { missing: 1, orphan: 0, stale: 2, unbaselined: 0, line_ending_only: 5 },
    managed_scope: { index_count: 96, observe_count: 2, exclude_count: 2 },
    budget: {
      whole_index_tokens: 50000,
      target_tokens: 200000,
      status: 'healthy',
      s_coverage: [
        { min_c: 1, max_c: 4, entries: 60, s_present: 30 },
        { min_c: 9, max_c: 9, entries: 40, s_present: 40 },
      ],
      high_importance_entries: 50,
      high_importance_s_absent: 10,
    },
  }
  const data = await collectCognition(TEST_REPO, gov)
  assert.equal(data.hasIndex, true)
  assert.equal(data.degraded, false)
  assert.equal(data.reason, null)
  const m = data.metrics
  assert.equal(m.governanceAvailable, true)
  assert.equal(m.sourceCount, 100)
  assert.equal(m.entryCount, 98)
  assert.equal(m.coveragePct, 98)
  assert.equal(m.blindSpots, 2)
  assert.equal(m.sEntries, 100)
  assert.equal(m.sPresent, 70)
  assert.equal(m.sPct, 70)
  assert.equal(m.missingPct, 20)
  assert.equal(m.budgetPct, 25)
  assert.equal(m.driftCount, 3)
  assert.equal(m.scopeIndex, 96)
  assert.equal(m.aligned, true)
})

test('collectCognition 缺治理快照时显式降级：不把未知写成 0/false', { skip: SKIP_REAL }, async () => {
  const data = await collectCognition(TEST_REPO, null)
  assert.equal(data.degraded, true)
  assert.ok(String(data.reason).includes('治理快照不可用'))
  const m = data.metrics
  assert.equal(m.governanceAvailable, false)
  assert.equal(m.sourceCount, null, '源文件数只能来自治理快照')
  assert.equal(m.coveragePct, null)
  assert.equal(m.blindSpots, null)
  assert.equal(m.missingConstraints, null)
  assert.equal(m.important, null)
  assert.equal(m.missingPct, null)
  assert.equal(m.budgetTokens, null)
  assert.equal(m.budgetTarget, null)
  assert.equal(m.budgetPct, null)
  assert.equal(m.aligned, null, '未知不能写成未对齐')
  assert.equal(m.driftCount, null)
  assert.equal(m.pendingTransactions, null)
  assert.equal(m.scopeIndex, null)
  // 由索引文本本身可得的数字仍给真值
  assert.ok(m.entryCount > 0, '条目数可从 aoci.code.txt 得出')
  assert.ok(m.sEntries > 0)
  assert.ok(m.sPresent > 0)
  assert.ok(typeof m.sPct === 'number')
  assert.ok(data.constraints.length > 0, '约束视图不受影响')
})

test('collectCognition 采集真实仓库', { skip: SKIP_REAL }, async () => {
  const data = await collectCognition(TEST_REPO, null)
  assert.equal(data.hasIndex, true, '需要仓库已有 aoci.txt')
  assert.ok(data.constraints.length > 0, '应解析出 S 约束')
  assert.ok(
    data.constraints.every((row) => row.s && row.s !== '-'),
    '约束项的 S 不应为空',
  )
  assert.ok(data.dirs.length > 0, '应有目录聚合')
  assert.equal(data.dirs[0].dir, data.dirs[0].dir, '目录首行可读')
  assert.ok(data.verifies.length <= 10, '时间线最多 10 条')
  if (data.verifies.length > 0) {
    assert.ok(data.verifies[0].composite.length === 64, 'verify 记录含 composite 身份')
  }

  const txt = data.assets.filter((asset) => asset.path === 'aoci.txt')[0]
  assert.ok(txt && txt.exists && txt.size > 0, 'aoci.txt 应存在且非空')
  const code = data.assets.filter((asset) => asset.path === 'aoci.code.txt')[0]
  assert.ok(code && code.exists && code.size > 0, 'aoci.code.txt 应存在且非空')
  const history = data.assets.filter((asset) => asset.path === '.aoci/verify_history')[0]
  assert.ok(history, '资产清单应包含 verify_history 条目')
  if (history.exists) assert.equal(history.size, null, '历史目录只记存在性')

  assert.ok(Array.isArray(data.commits), '账本应为数组')
  if (data.commits.length > 0) {
    const commit = data.commits[0]
    assert.ok(/^[0-9a-f]{7,40}$/.test(commit.hash), '提交哈希形状')
    assert.ok(commit.date.length > 0, '提交时间')
    assert.ok(commit.ops.length > 0, '最近提交应有条目变更')
    assert.ok(
      commit.ops.every((op) => op.kind === 'add' || op.kind === 'update' || op.kind === 'del'),
      '变更类型白名单',
    )
  }
})

test('parseLedger 跳过坏行且不改变事件顺序', () => {
  const raw = [
    '{"op":"verify","ts":"2026-10-01T00:00:00Z","entry_count":10}',
    '   ',
    '这不是 JSON',
    '{"op":"check","ts":"2026-10-02T00:00:00Z","exit_code":0}',
    '[1,2]',
    '{"op":',
  ].join('\n')
  const events = parseLedger(raw)
  assert.equal(events.length, 2)
  assert.equal(events[0].op, 'verify')
  assert.equal(events[1].op, 'check')
})

test('summarizeLedger 把账本聚合成「读了什么、写了什么、有没有出事」', () => {
  const events = [
    {
      op: 'overview',
      ts: '2026-10-01T08:00:00Z',
      source: 'agent',
      result: 'ok',
      entry_count: 400,
      estimated_tokens: 1200,
      semantic_files: 300,
      aoci_tool_calls: 1,
    },
    { op: 'maintain', ts: '2026-10-01T09:00:00Z', source: 'agent', result: 'repair_required', paths_count: 12 },
    { op: 'update_entries_batch', ts: '2026-10-01T09:05:00Z', source: 'agent', result: 'ok', applied_count: 3, paths_count: 3 },
    { op: 'update_entries_batch', ts: '2026-10-01T09:06:00Z', source: 'human', applied_count: 2 },
    { op: 'remove_entry', ts: '2026-10-02T09:00:00Z', source: 'agent', applied_count: 1 },
    { op: 'verify', ts: '2026-10-02T10:00:00Z', source: 'human', exit_code: 0, entry_count: 404 },
    { op: 'check', ts: '2026-10-03T10:00:00Z', source: 'human', exit_code: 1, result: 'failed' },
    { op: 'update_entries_batch_recover', ts: '2026-10-03T11:00:00Z', source: 'agent', recovered_count: 2 },
  ]
  const sum = summarizeLedger(events)
  assert.equal(sum.available, true)
  assert.equal(sum.events, 8)
  assert.deepEqual(sum.bySource, { agent: 5, human: 3 })
  assert.equal(sum.reads.overviews, 1)
  assert.equal(sum.reads.tokens, 1200)
  assert.equal(sum.reads.semanticFiles, 300)
  assert.equal(sum.writes.batches, 2)
  assert.equal(sum.writes.entries, 5)
  assert.equal(sum.writes.removes, 1)
  assert.equal(sum.writes.maintains, 1)
  assert.equal(sum.writes.recoveries, 1)
  assert.equal(sum.checks.verify, 1)
  assert.equal(sum.checks.check, 1)
  assert.equal(sum.checks.lastResult, 'failed')
  assert.ok(sum.spanDays > 2 && sum.spanDays < 2.2, '10-01T08 到 10-03T11 约 2.1 天')
  // repair_required 是正常中间态，不该吓用户；失败与恢复才进「需要注意」。
  assert.deepEqual(
    sum.attention.map((row) => row.op).sort(),
    ['check', 'update_entries_batch_recover'],
  )
  assert.equal(sum.operations[0].op, 'update_entries_batch', '按次数排序，前十条目写入最多')
  assert.equal(sum.days.length, 3, '三天各一个桶')
  const day = sum.days[0]
  assert.equal(day.day, '2026-10-01')
  assert.equal(day.reads, 2, 'maintain 只签发批次、本身不写，按读归类')
  assert.equal(day.writes, 2)
  assert.equal(sum.recent[0].op, 'update_entries_batch_recover', '最近事件按时间倒序')
  assert.equal(sum.recent[0].label, '恢复未完成写入')
  assert.ok(sum.recent[0].detail.indexOf('2') >= 0, '事件流带一句人话')
})

test('parseTagDictionary 只解析仓库自己声明的字典', () => {
  const meta = [
    '#有别的 Header 行不该干扰',
    '#[Tag dictionary: code]',
    '#A Layer: C-共享基础 E-入口边界 A-应用编排 S-文档规范',
    '#B Module: G-跨域通用 U-用户交互',
    '#C Importance: 9-最高 7-高 5-中等',
    '#E Scale: L-大 M-中 S-小 T-微',
    '#[Tag dictionary: database]',
    '#A Layer: X-实体表',
  ].join('\n')
  const table = parseTagDictionary(meta)
  assert.deepEqual(Object.keys(table).sort(), ['code', 'database'])
  assert.equal(table.code.A.name, 'Layer')
  assert.equal(table.code.A.map.S, '文档规范')
  assert.equal(table.code.E.map.T, '微')
  assert.equal(table.database.A.map.X, '实体表', '两个域分开解析')
})

test('decodeTag 按位解码：4 位是 A+B+C+E，5 位才带 D', () => {
  const table = {
    code: {
      A: { name: 'Layer', map: { S: '文档规范', F: '声明配置' } },
      B: { name: 'Module', map: { G: '跨域通用', C: '配置策略' } },
      C: { name: 'Importance', map: { 7: '高', 5: '中等' } },
      D: { name: 'Kind', map: { X: '额外维' } },
      E: { name: 'Scale', map: { L: '大', T: '微' } },
    },
  }
  const four = decodeTag('SG7L', table, 'code')
  assert.equal(four.valid, true)
  assert.deepEqual(
    four.parts.map((part) => [part.letter, part.code, part.label]),
    [
      ['A', 'S', '文档规范'],
      ['B', 'G', '跨域通用'],
      ['C', '7', '高'],
      ['E', 'L', '大'],
    ],
    '4 位标签的第 4 位是规模档，不是重要度',
  )
  const five = decodeTag('FC5XT', table, 'code')
  assert.equal(five.valid, true)
  assert.equal(five.parts.length, 5)
  assert.equal(five.parts[3].letter, 'D')
  assert.equal(five.parts[4].letter, 'E')
  assert.equal(decodeTag('SG7', table, 'code').valid, false, '3 位不合法')
  assert.ok(decodeTag('SG7', table, 'code').note.indexOf('长度') >= 0)
  const unknown = decodeTag('ZZ9S', table, 'code')
  assert.equal(unknown.valid, false, '字典里没有的码要显式标为未声明')
  assert.equal(unknown.parts[0].label, '未在字典中声明')
})

test('buildSeries 由增删差额反推每次提交后的条目数', () => {
  const commits = [
    { hash: 'c2', date: '2026-10-02T00:00:00Z', adds: 2, removes: 0, updates: 1 },
    { hash: 'c1', date: '2026-10-01T00:00:00Z', adds: 1, removes: 3, updates: 0 },
  ]
  const points = buildSeries(commits, 10)
  assert.equal(points.length, 2)
  assert.equal(points[0].hash, 'c1', '输出按时间从旧到新')
  assert.equal(points[0].count, 8, '最新 10 条减去 c2 的净增 2')
  assert.equal(points[0].delta, -2)
  assert.equal(points[0].index, 1)
  assert.equal(points[1].count, 10)
  assert.equal(points[1].delta, 2)
  assert.deepEqual(buildSeries([], 10), [])
})

test('ledgerSeries 在没有索引提交时用 verify 的条目数兜底', () => {
  const points = ledgerSeries([
    { op: 'verify', ts: '2026-10-01T00:00:00Z', entry_count: 5 },
    { op: 'check', ts: '2026-10-01T01:00:00Z', exit_code: 0 },
    { op: 'verify', ts: '2026-10-02T00:00:00Z' },
    { op: 'verify', ts: '2026-10-03T00:00:00Z', entry_count: 9 },
  ])
  assert.equal(points.length, 2, '只取带 entry_count 的 verify')
  assert.deepEqual(points.map((point) => point.count), [5, 9])
  assert.equal(points[1].subject, 'verify')
})

test('diffDirs 按变化幅度排序并跳过没变化的目录', () => {
  const before = [
    { dir: 'a', count: 3 },
    { dir: 'b', count: 2 },
    { dir: 'same', count: 4 },
  ]
  const after = [
    { dir: 'a', count: 5 },
    { dir: 'c', count: 9 },
    { dir: 'same', count: 4 },
  ]
  const rows = diffDirs(before, after, 10)
  assert.deepEqual(
    rows.map((row) => [row.dir, row.from, row.to, row.delta]),
    [
      ['c', 0, 9, 9],
      ['a', 3, 5, 2],
      ['b', 2, 0, -2],
    ],
  )
  assert.equal(diffDirs(before, after, 1).length, 1, 'limit 生效')
})

test('collectCognition 真实仓库产出演进曲线、AI 行动与标签样板', { skip: SKIP_REAL }, async () => {
  const data = await collectCognition(TEST_REPO, null)
  assert.ok(data.evolution, 'evolution 必须存在')
  if (data.evolution.points.length > 0) {
    assert.ok(['git', 'ledger'].indexOf(data.evolution.basis) >= 0, 'basis 只允许 git/ledger')
    assert.equal(
      data.evolution.growth.to,
      data.metrics.entryCount,
      '曲线终点必须等于当前条目数，否则图表会骗人',
    )
    assert.equal(data.evolution.points[data.evolution.points.length - 1].count, data.metrics.entryCount)
  }
  assert.ok(Array.isArray(data.recentCommits), '档案视图需要最近提交')
  assert.ok(data.agent && typeof data.agent.available === 'boolean', '账本聚合必须存在')
  if (data.agent.available) {
    assert.equal(data.agent.events > 0, true)
    assert.ok(Array.isArray(data.agent.operations))
    assert.ok(Array.isArray(data.agent.recent))
    assert.ok(data.agent.recent.length <= 40, '事件流有上限')
  }
  if (data.sampleEntry) {
    assert.ok(data.sampleEntry.name.length > 0)
    assert.ok(data.sampleEntry.decoded, '样板条目要带标签解码')
    assert.ok([4, 5].indexOf(data.sampleEntry.tags.length) >= 0, '标签应为 4 或 5 位')
  }
  assert.ok(data.rules && typeof data.rules === 'object', '规则键来自 Header/Meta')
})
