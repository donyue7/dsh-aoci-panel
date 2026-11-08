/**
 * 工作区总览看板的数据聚合：把 `/aoci-panel/workspaces`（深查询）的原始工作区
 * 列表压成「一眼能看懂」的看板模型。
 *
 * 纯函数模块：不做文件 IO、不调 CLI、不碰 ctx，因而可以在 node 里直接单测；
 * 宿主半只负责取数，浏览器半只负责画。
 *
 * 约定：
 *   - 缺失事实（CLI 不可用、没有治理快照）一律用 null 表示，客户端显示「—」；
 *     绝不把「不知道」写成 0 或 false，否则看板会撒谎。
 *   - 所有百分比都由 ratio() 计算，分母为 0 或缺失时返回 null。
 */

/** 数值归一：非有限数返回 null，避免 NaN 传播到界面。 */
function num(value) {
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : null
}

/** 百分比（整数），分母缺失或为 0 时返回 null。 */
function ratio(part, total) {
  const a = num(part)
  const b = num(total)
  if (a === null || b === null || b <= 0) return null
  return Math.round((a / b) * 100)
}

/** 一组值求和；一个数字都没有时返回 null（而不是 0）。 */
function sumOf(values) {
  let sum = 0
  let seen = false
  for (const value of values) {
    const parsed = num(value)
    if (parsed === null) continue
    sum += parsed
    seen = true
  }
  return seen ? sum : null
}

/** 从治理事实的 budget.s_coverage 里读出「条目总数 / 带 S 的条目数」。 */
function sCoverage(governance) {
  const budget = governance && governance.budget ? governance.budget : null
  const rows = budget && Array.isArray(budget.s_coverage) ? budget.s_coverage : []
  if (rows.length === 0) return { sEntries: null, sPresent: null }
  let sEntries = 0
  let sPresent = 0
  for (const row of rows) {
    sEntries += num(row.entries) || 0
    sPresent += num(row.s_present) || 0
  }
  return { sEntries, sPresent }
}

/**
 * 单个工作区的状态判定。顺序即优先级：先报「不能读」，再报「有事」，
 * 最后才是「对齐 / 未知」。
 */
function rowState(row) {
  if (!row.hasIndex) {
    return { key: 'missing', label: '未建索引', tone: 'warn', reason: '该工作区还没有 aoci.txt' }
  }
  if (row.cliError) {
    return {
      key: 'attention',
      label: '无治理事实',
      tone: 'warn',
      reason: '探测不到 aoci CLI：' + row.cliError,
    }
  }
  if (row.recovery) {
    return {
      key: 'attention',
      label: '待恢复',
      tone: 'bad',
      reason: '存在待处理事务 / Recovery，需要先按 Guide 处置再继续',
    }
  }
  if (row.pendingTx !== null && row.pendingTx > 0) {
    return {
      key: 'attention',
      label: '待处理事务',
      tone: 'bad',
      reason: '有 ' + row.pendingTx + ' 个待处理事务未收尾',
    }
  }
  if (row.aligned === false) {
    return {
      key: 'attention',
      label: '未对齐',
      tone: 'warn',
      reason: row.driftCount !== null ? '索引与源文件有 ' + row.driftCount + ' 处漂移' : '索引与源文件未对齐',
    }
  }
  if (row.findings !== null && row.findings > 0) {
    return { key: 'attention', label: '有问题', tone: 'warn', reason: '校验发现 ' + row.findings + ' 条 Findings' }
  }
  if (row.aligned === true) {
    return { key: 'aligned', label: '已对齐', tone: 'ok', reason: '' }
  }
  return { key: 'unknown', label: '未知', tone: 'warn', reason: '没有治理快照，无法判定对齐状态' }
}

/** 把一个原始工作区（buildWorkspaces 的元素）压成看板行。 */
export function workspaceRow(workspace) {
  const source = workspace || {}
  const governance = source.governance || null
  const budget = governance && governance.budget ? governance.budget : null
  const s = sCoverage(governance)
  const entries = num(source.entryCount)
  const sources = governance ? num(governance.code_source_count) : null
  const bindings = Array.isArray(source.binding) ? source.binding : []
  const offline = source.offline || {}
  const check = source.check || null
  const drift = governance && governance.code_drift ? governance.code_drift : null
  const row = {
    id: String(source.id || ''),
    title: String(source.title || '') || String(source.path || ''),
    path: String(source.path || ''),
    isSession: !!source.isSession,
    hasIndex: !!source.hasIndex,
    project: String(source.project || ''),
    entries,
    sources,
    coveragePct: ratio(entries, sources),
    sEntries: s.sEntries,
    sPresent: s.sPresent,
    aligned: check ? check.governanceAligned === true : governance ? governance.governance_aligned === true : null,
    recovery: governance ? governance.recovery_pending === true : null,
    pendingTx: governance ? num(governance.pending_transactions) : null,
    findings: check && Array.isArray(check.findings) ? check.findings.length : null,
    driftCount: drift ? num(drift.count) : null,
    budgetTokens: budget ? num(budget.whole_index_tokens) : null,
    budgetTarget: budget ? num(budget.target_tokens) : null,
    budgetStatus: budget ? String(budget.status || '') : '',
    bindings: bindings.length,
    bindingConflict: bindings.some((item) => item && item.conflict === true),
    serverNames: bindings.map((item) => String(item && item.serverName ? item.serverName : '')).filter(Boolean),
    lastVerify: String(offline.lastVerify || ''),
    lastVerifyResult: String(offline.lastVerifyResult || ''),
    lastCheck: String(offline.lastCheck || ''),
    cliError: String(source.cliError || ''),
    volumeStates: source.volumeStates || {},
    cachedAt: num(source.cachedAt) || 0,
    workspaceId: String(source.id || ''),
  }
  row.budgetPct = ratio(row.budgetTokens, row.budgetTarget)
  const state = rowState(row)
  row.state = state.key
  row.stateLabel = state.label
  row.stateTone = state.tone
  row.reason = state.reason
  return row
}

/** 看板行的排序：先本会话，再需处理，再一次未建索引，最后按条目数降序。 */
function rowRank(row) {
  if (row.isSession) return 0
  if (row.state === 'attention' || row.state === 'unknown') return 1
  if (row.state === 'missing') return 3
  return 2
}

function byRows(a, b) {
  const rank = rowRank(a) - rowRank(b)
  if (rank !== 0) return rank
  const left = a.entries === null ? -1 : a.entries
  const right = b.entries === null ? -1 : b.entries
  if (left !== right) return right - left
  return String(a.title).localeCompare(String(b.title), 'zh-CN')
}

/**
 * 生成看板模型。
 *
 * @param {Array<object>} workspaces buildWorkspaces().workspaces
 * @param {object} meta        { bin, binDir, bins, cliVersion, generatedAt, sessionRepo, deep, dshHome }
 */
export function buildViz(workspaces, meta) {
  const list = Array.isArray(workspaces) ? workspaces : []
  const rows = list.map(workspaceRow).sort(byRows)
  const indexed = rows.filter((row) => row.hasIndex)
  const attentionRows = rows.filter((row) => row.hasIndex && row.state !== 'aligned')
  const missingRows = rows.filter((row) => !row.hasIndex)
  const alignedRows = rows.filter((row) => row.state === 'aligned')

  const entries = sumOf(indexed.map((row) => row.entries))
  const sources = sumOf(indexed.map((row) => row.sources))
  const budgetTokens = sumOf(indexed.map((row) => row.budgetTokens))
  const budgetTarget = sumOf(indexed.map((row) => row.budgetTarget))

  const bars = indexed
    .slice()
    .sort((a, b) => (b.entries === null ? -1 : b.entries) - (a.entries === null ? -1 : a.entries))
    .slice(0, 10)
    .map((row) => ({
      id: row.id,
      title: row.title,
      path: row.path,
      entries: row.entries,
      sPresent: row.sPresent,
      tone: row.stateTone,
      state: row.state,
    }))
  const barMax = bars.reduce((max, item) => Math.max(max, item.entries || 0), 0)

  const totals = {
    all: rows.length,
    indexed: indexed.length,
    missing: missingRows.length,
    aligned: alignedRows.length,
    attention: attentionRows.length,
    entries,
    sources,
    coveragePct: ratio(entries, sources),
    sPresent: sumOf(indexed.map((row) => row.sPresent)),
    sEntries: sumOf(indexed.map((row) => row.sEntries)),
    budgetTokens,
    budgetTarget,
    budgetPct: ratio(budgetTokens, budgetTarget),
    bindings: indexed.reduce((sum, row) => sum + row.bindings, 0),
    conflicts: indexed.filter((row) => row.bindingConflict).length,
  }

  const stateBuckets = [
    { key: 'aligned', label: '已对齐', tone: 'ok', count: alignedRows.length },
    { key: 'attention', label: '需处理', tone: 'warn', count: attentionRows.length },
    { key: 'missing', label: '未建索引', tone: 'muted', count: missingRows.length },
  ]

  const issues = attentionRows
    .slice()
    .sort((a, b) => (a.stateTone === 'bad' ? 0 : 1) - (b.stateTone === 'bad' ? 0 : 1))
    .slice(0, 12)
    .map((row) => ({
      id: row.id,
      title: row.title,
      path: row.path,
      state: row.state,
      stateLabel: row.stateLabel,
      tone: row.stateTone,
      reason: row.reason,
    }))

  return {
    bin: String((meta && meta.bin) || ''),
    binDir: String((meta && meta.binDir) || ''),
    bins: Array.isArray(meta && meta.bins) ? meta.bins : [],
    cliVersion: String((meta && meta.cliVersion) || ''),
    dshHome: String((meta && meta.dshHome) || ''),
    sessionRepo: String((meta && meta.sessionRepo) || ''),
    generatedAt: num(meta && meta.generatedAt) || Date.now(),
    deep: !!(meta && meta.deep),
    totals,
    rows,
    bars,
    barMax,
    stateBuckets,
    issues,
  }
}
