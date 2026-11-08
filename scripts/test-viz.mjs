/**
 * 工作区总览看板的数据聚合（node --test）：验证 lib/viz.js 的纯函数。
 *
 * 重点不是「画得好看」，而是看板不撒谎：
 *   - 缺治理快照时对齐/预算/覆盖率必须是 null（界面显示 —），不能变成 0/false；
 *   - 状态判定的优先级（未建索引 / 无 CLI / Recovery / 事务 / 漂移 / Findings）；
 *   - 汇总数字只在有事实的工作区上求和；
 *   - 排序与条数上限稳定。
 */

import test from 'node:test'
import assert from 'node:assert/strict'

import { buildViz, workspaceRow } from '../lib/viz.js'

const BIN = 'C:\\aoci\\bin\\aoci-rc19.exe'

function ws(over) {
  return Object.assign(
    {
      id: 'a',
      title: 'repo-a',
      path: 'C:\\repos\\a',
      isSession: false,
      hasIndex: true,
      project: 'a',
      entryCount: 120,
      status: null,
      volumeStates: { code: 'ok' },
      governance: null,
      check: null,
      binding: [],
      offline: {},
      cliError: '',
      cachedAt: 1761650000000,
    },
    over,
  )
}

function gov(over) {
  return Object.assign(
    {
      governance_aligned: true,
      recovery_pending: false,
      pending_transactions: 0,
      code_source_count: 150,
      code_drift: { count: 0 },
      budget: {
        whole_index_tokens: 40000,
        target_tokens: 200000,
        status: 'healthy',
        high_importance_s_absent: 3,
        high_importance_entries: 60,
        s_coverage: [
          { entries: 80, s_present: 55 },
          { entries: 40, s_present: 25 },
        ],
      },
    },
    over,
  )
}

test('空工作区：计数为 0，但求和类事实是 null 而不是 0', () => {
  const view = buildViz([], { bin: BIN, generatedAt: 123, deep: true })
  assert.equal(view.totals.all, 0)
  assert.equal(view.totals.indexed, 0)
  assert.equal(view.totals.entries, null)
  assert.equal(view.totals.coveragePct, null)
  assert.equal(view.totals.sPresent, null)
  assert.equal(view.totals.budgetPct, null)
  assert.deepEqual(view.rows, [])
  assert.deepEqual(view.bars, [])
  assert.equal(view.stateBuckets.length, 3)
  assert.equal(view.generatedAt, 123)
})

test('单个已对齐工作区：覆盖、S、预算、状态都对', () => {
  const row = workspaceRow(
    ws({
      governance: gov(),
      binding: [{ serverName: 'aoci-a', conflict: false }],
      offline: { lastVerify: '2026-10-20T10:00:00.000Z', lastVerifyResult: 'ok' },
    }),
  )
  assert.equal(row.state, 'aligned')
  assert.equal(row.aligned, true)
  assert.equal(row.entries, 120)
  assert.equal(row.sources, 150)
  assert.equal(row.coveragePct, 80)
  assert.equal(row.sEntries, 120)
  assert.equal(row.sPresent, 80)
  assert.equal(row.budgetPct, 20)
  assert.equal(row.bindings, 1)
  assert.equal(row.lastVerify, '2026-10-20T10:00:00.000Z')

  const view = buildViz([ws({ governance: gov(), binding: [{ serverName: 'aoci-a' }] })], { bin: BIN })
  assert.equal(view.totals.indexed, 1)
  assert.equal(view.totals.aligned, 1)
  assert.equal(view.totals.attention, 0)
  assert.equal(view.totals.entries, 120)
  assert.equal(view.totals.coveragePct, 80)
  assert.equal(view.totals.sPresent, 80)
  assert.equal(view.stateBuckets[0].count, 1)
  assert.equal(view.bars.length, 1)
  assert.equal(view.barMax, 120)
})

test('状态优先级：未建索引 → 无 CLI → Recovery → 待处理事务 → 漂移 → Findings → 已对齐', () => {
  assert.equal(workspaceRow(ws({ hasIndex: false })).state, 'missing')

  const noCli = workspaceRow(ws({ governance: null, cliError: 'spawn aoci ENOENT' }))
  assert.equal(noCli.state, 'attention')
  assert.match(noCli.reason, /aoci CLI/)

  const recovery = workspaceRow(ws({ governance: gov({ recovery_pending: true }), cliError: '' }))
  assert.equal(recovery.state, 'attention')
  assert.match(recovery.reason, /Recovery/)

  const tx = workspaceRow(ws({ governance: gov({ pending_transactions: 2 }) }))
  assert.match(tx.reason, /2 个待处理事务/)

  const drift = workspaceRow(ws({ governance: gov({ governance_aligned: false, code_drift: { count: 9 } }) }))
  assert.equal(drift.state, 'attention')
  assert.match(drift.reason, /9 处漂移/)

  const findings = workspaceRow(ws({ governance: gov({ governance_aligned: true }), check: { governanceAligned: true, findings: [{ code: 'x' }, { code: 'y' }] } }))
  // check 报告了 Findings 就必须进「需处理」，不能因为 governance_aligned 为 true 就放过
  assert.equal(findings.state, 'attention')
  assert.equal(findings.findings, 2)
  assert.match(findings.reason, /2 条 Findings/)

  const unknown = workspaceRow(ws({ governance: null, cliError: '' }))
  assert.equal(unknown.state, 'unknown')
  assert.equal(unknown.aligned, null)
  assert.equal(unknown.coveragePct, null)
})

test('没有治理快照时：条目数来自文本统计，治理字段一律 null', () => {
  const row = workspaceRow(ws({ entryCount: 45 }))
  assert.equal(row.entries, 45)
  assert.equal(row.aligned, null)
  assert.equal(row.recovery, null)
  assert.equal(row.pendingTx, null)
  assert.equal(row.budgetTokens, null)
  assert.equal(row.budgetPct, null)
  assert.equal(row.sPresent, null)
})

test('汇总只累加有数字的工作区，缺失项不拉低结果', () => {
  const view = buildViz(
    [
      ws({ id: 'a', title: 'a', path: 'C:\\a', governance: gov() }),
      ws({ id: 'b', title: 'b', path: 'C:\\b', governance: null, cliError: 'no cli', entryCount: 30 }),
      ws({ id: 'c', title: 'c', path: 'C:\\c', hasIndex: false, entryCount: 0 }),
    ],
    { bin: BIN },
  )
  assert.equal(view.totals.all, 3)
  assert.equal(view.totals.indexed, 2)
  assert.equal(view.totals.missing, 1)
  assert.equal(view.totals.aligned, 1)
  assert.equal(view.totals.attention, 1)
  assert.equal(view.totals.entries, 150, '30 条的仓库没有治理事实，但条目数仍应计入')
  assert.equal(view.totals.sources, 150)
  assert.equal(view.totals.coveragePct, 100)
  assert.equal(view.issues.length, 1)
  assert.match(view.issues[0].reason, /aoci CLI/)
})

test('排序：本会话优先 → 需处理 → 已对齐 → 未建索引', () => {
  const view = buildViz(
    [
      ws({ id: 'miss', title: 'm', path: 'C:\\m', hasIndex: false }),
      ws({ id: 'al', title: 'a', path: 'C:\\a', governance: gov(), entryCount: 50 }),
      ws({ id: 'bad', title: 'b', path: 'C:\\b', governance: gov({ governance_aligned: false }) }),
      ws({ id: 'sess', title: 's', path: 'C:\\s', isSession: true, governance: gov() }),
    ],
    { bin: BIN },
  )
  assert.deepEqual(view.rows.map((row) => row.id), ['sess', 'bad', 'al', 'miss'])
})

test('条目分布条最多 10 条，按条目数降序', () => {
  const many = []
  for (let index = 0; index < 14; index += 1) {
    many.push(ws({ id: 'w' + index, title: 'w' + index, path: 'C:\\w' + index, entryCount: index + 1 }))
  }
  const view = buildViz(many, { bin: BIN })
  assert.equal(view.bars.length, 10)
  assert.equal(view.bars[0].entries, 14)
  assert.equal(view.barMax, 14)
})

test('需处理清单最多 12 条，bad 排在 warn 前', () => {
  const list = []
  for (let index = 0; index < 15; index += 1) {
    list.push(
      ws({
        id: 'x' + index,
        title: 'x' + index,
        path: 'C:\\x' + index,
        governance: gov({ governance_aligned: false, recovery_pending: index === 14 }),
      }),
    )
  }
  const view = buildViz(list, { bin: BIN })
  assert.equal(view.issues.length, 12)
  assert.equal(view.issues[0].tone, 'bad', 'Recovery 应排在前面')
})
