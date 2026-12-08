/**
 * 认知视图（浏览器半）冒烟测试：node scripts/test-client-cognition.mjs
 *
 * 面板的浏览器半是 `window.__ModuleLoader__.load({factory})` 形式的单文件模块，
 * 正常只在 DSH Web 里运行。这里用一个极小的 React 替代品把 CognitionView
 * 真正渲染一遍，验证三件事：
 *   1. 首帧载入 → fetch /aoci-panel/cognition → 渲染出 5 张价值卡与账本；
 *   2. 子视图切换（开发须知 / 认知地图 / 健康时间线 / 资产清单）都能渲染；
 *   3. 渲染结果里没有 undefined / [object Object] 这类泄漏。
 *
 * 不依赖浏览器与宿主：react、fetch、DOM 都在沙箱里替换。数据形状与
 * lib/cognition.js 的返回值保持一致（可用真实仓库数据替换 FIXTURE）。
 */

import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import vm from 'node:vm'

const here = dirname(fileURLToPath(import.meta.url))
const source = readFileSync(join(here, '..', 'lib', 'client.js'), 'utf8')
	// 测试钩子：把组件暴露出来（真实运行时导出面不变）
	.replace('module.exports = {', 'module.exports = { __test: { AociPanel, CognitionView, AboutCard, IndexAssetsView, WorkspaceDashboard, BatchPreflightView },')
assert.ok(
	source.includes('__test: { AociPanel, CognitionView, AboutCard, IndexAssetsView, WorkspaceDashboard, BatchPreflightView }'),
	'client.js 导出结构已变化，请更新测试钩子',
)

const FIXTURE = {
	hasIndex: true,
	metrics: {
		sourceCount: 273,
		entryCount: 273,
		coveragePct: 100,
		blindSpots: 0,
		sEntries: 273,
		sPresent: 188,
		missingConstraints: 24,
		important: 152,
		budgetTokens: 49182,
		budgetTarget: 200000,
		budgetPct: 25,
		budgetStatus: 'healthy',
		aligned: true,
		driftCount: 0,
		pendingTransactions: 0,
		scopeIndex: 276,
		latest: { hash: '4338a14', date: '2026-10-20T17:53:00+08:00', subject: '录单页货品图片加载失败时兜底为内置默认图', changed: 2 },
	},
	constraints: [
		{ id: 'AGENTS.md', name: 'AGENTS.md', dir: '', tags: 'S69M', s: 'MCP MySQL 只读走只读库；发版必须先取得用户明确确认。' },
		{ id: 'Gys_backend/config.py', name: 'config.py', dir: 'Gys_backend', tags: 'C9M', s: '密钥一律取 env；OSS_ENDPOINT 生产为内网。' },
	],
	dirs: [
		{ dir: 'Gys_backend/sql', count: 53, sCount: 31, c9: 0 },
		{ dir: 'Gys_backend/models', count: 32, sCount: 27, c9: 5 },
	],
	commits: [
		{
			hash: '4338a14',
			date: '2026-10-20T17:53:00+08:00',
			subject: '录单页货品图片加载失败时兜底为内置默认图',
			changed: 2,
			ops: [
				{ kind: 'add', name: 'default-goods.svg', tags: 'ZU3T', dir: 'Gys_Frontend/src/assets', f: '货品默认占位图' },
				{ kind: 'update', name: 'StoreEntry.vue', tags: 'AB7L', dir: 'Gys_Frontend/src/views/group-buy', f: '门店端录单页' },
			],
		},
	],
	degraded: false,
	reason: null,
	recentCommits: [
		{
			hash: '4338a14',
			date: '2026-10-20T17:53:00+08:00',
			subject: '录单页货品图片加载失败时兜底为内置默认图',
			changed: 2,
			adds: 1,
			updates: 1,
			removes: 0,
			delta: 1,
			ops: [
				{ kind: 'add', name: 'default-goods.svg', tags: 'ZU3T', dir: 'Gys_Frontend/src/assets', f: '货品默认占位图' },
				{ kind: 'update', name: 'StoreEntry.vue', tags: 'AB7L', dir: 'Gys_Frontend/src/views/group-buy', f: '门店端录单页', before: '门店端录单页（旧）' },
			],
		},
	],
	evolution: {
		basis: 'git',
		points: [
			{ hash: 'a1b2c3d', date: '2026-10-19T10:00:00+08:00', subject: '建索引', count: 250, delta: 0, adds: 0, removes: 0, updates: 0, index: 1 },
			{ hash: '4338a14', date: '2026-10-20T17:53:00+08:00', subject: '录单页兜底图', count: 273, delta: 23, adds: 23, removes: 0, updates: 2, index: 2 },
		],
		growth: { from: 250, to: 273, delta: 23, points: 2, commitCount: 2, days: 1.3, dirs: 2 },
		dirDelta: [{ dir: 'Gys_backend/sql', from: 30, to: 53, delta: 23 }],
		dirDeltaFrom: { hash: 'a1b2c3d', date: '2026-10-19T10:00:00+08:00', subject: '建索引' },
	},
	agent: {
		available: true,
		events: 141,
		firstTs: '2026-10-01T00:00:00.000Z',
		lastTs: '2026-10-20T10:00:00.000Z',
		spanDays: 19.4,
		bySource: { agent: 88, human: 49, policy: 4 },
		operations: [
			{ op: 'update_entries_batch', label: '写入条目', count: 60 },
			{ op: 'overview', label: '读取全量索引', count: 12 },
		],
		reads: { overviews: 12, tokens: 384000, semanticFiles: 2100, toolCalls: 12, lookups: 6 },
		writes: { batches: 60, entries: 82, removes: 9, maintains: 31, finalizes: 24, recoveries: 2, scopeChanges: 1 },
		checks: { verify: 18, check: 22, lastTs: '2026-10-20T10:00:00.000Z', lastResult: 'ok' },
		attention: [],
		days: [{ day: '2026-10-20', total: 9, reads: 3, writes: 4, checks: 2 }],
		recent: [
			{ ts: '2026-10-20T10:00:00.000Z', op: 'update_entries_batch', label: '写入条目', source: 'agent', result: 'ok', detail: '写入 2 条条目（2 个对象）' },
		],
	},
	tagDict: {
		code: {
			A: { name: 'Layer', map: { A: '应用编排', S: '文档规范', F: '声明配置' } },
			B: { name: 'Module', map: { B: '核心业务', G: '跨域通用' } },
			C: { name: 'Importance', map: { 9: '最高', 7: '高', 5: '中等' } },
			E: { name: 'Scale', map: { L: '大', M: '中', T: '微' } },
		},
	},
	sampleEntry: {
		id: 'Gys_Frontend/src/views/group-buy/StoreEntry.vue',
		name: 'StoreEntry.vue',
		dir: 'Gys_Frontend/src/views/group-buy',
		tags: 'AB7L',
		f: '门店端录单页',
		r: 'code:StoreEntry.api.js',
		a: '按 storeId 取门店，提交后跳详情',
		s: '金额一律用分；图片加载失败兜底内置默认图',
		decoded: {
			valid: true,
			parts: [
				{ letter: 'A', name: 'Layer', code: 'A', label: '应用编排' },
				{ letter: 'B', name: 'Module', code: 'B', label: '核心业务' },
				{ letter: 'C', name: 'Importance', code: '7', label: '高' },
				{ letter: 'E', name: 'Scale', code: 'L', label: '大' },
			],
		},
	},
	rules: { 'Canonical-Tag-Authoring': 'compact A+B+C+[D]+E', 'FRAS-Discipline': '2' },
	verifies: [
		{ file: '20261020T095310Z.txt', time: 1760953990000, result: 'AOCI Verify：Volumes v1候选结构有效', composite: '2ff6535ab35cc97f718ef55e63c8760940d9237b3f7f743564fd7f8a0f2a87ea' },
	],
	assets: [
		{ path: 'aoci.txt', use: '项目根卷', exists: true, size: 292, mtime: 1760953990000 },
		{ path: '.aoci/verify_history', use: '校验历史', exists: true, size: null, mtime: 1760953990000 },
		{ path: 'aoci.code.txt', use: '代码卷', exists: true, size: 148000, mtime: 1760953990000 },
	],
}


/** /aoci-panel/assets 的响应样例：三个文件里的两个（根清单 + 代码卷）。 */
const ASSETS_FIXTURE = {
	repo: 'C:\\Users\\19289\\Desktop\\dsh-aoci-panel',
	generatedAt: 1761650000000,
	limit: 204800,
	files: [
		{
			name: 'aoci.txt',
			label: '根清单',
			kind: 'root',
			hint: '卷清单与全局不变量（cognition-volumes/v1）',
			exists: true,
			content: '#AOCI-ROOT-MANIFEST: 1\n#Format-Version: cognition-volumes/v1\n#Volume: id=code kind=code path=aoci.code.txt\n',
			sha256: 'a'.repeat(64),
			bytes: 4096,
			lines: 122,
			eol: 'lf',
			modifiedAt: '2026-10-28T13:00:00.000Z',
			backups: ['aoci.txt.20261028-130000.bak'],
			validation: { ok: true, errors: [], warnings: [], stats: { entries: 0, volumes: 2, dictionaries: 0, dirs: {}, tags: 0 } },
		},
		{
			name: 'aoci.code.txt',
			label: '代码卷',
			kind: 'code',
			hint: '对象认知条目 F/R/A/S（object-fras-v2）',
			exists: true,
			content: '#AOCI-CODE-VOLUME: 1\n\n===C:/repo/lib/===\nalpha.js[EU7T]: F:alpha | R:- | A:- | S:-\n',
			sha256: 'b'.repeat(64),
			bytes: 2048,
			lines: 45,
			eol: 'lf',
			modifiedAt: '2026-10-28T13:00:00.000Z',
			backups: [],
			validation: { ok: true, errors: [], warnings: [], stats: { entries: 1, volumes: 0, dictionaries: 0, dirs: { lib: 1 }, tags: 0 } },
		},
		{
			name: 'aoci.meta.txt',
			label: '元卷',
			kind: 'meta',
			hint: '标签字典与作者化合同（meta-v1）',
			exists: false,
			content: '',
			sha256: '',
			bytes: 0,
			lines: 0,
			eol: 'none',
			modifiedAt: '',
			backups: [],
			validation: { ok: false, errors: ['文件不存在'], warnings: [], stats: { entries: 0, volumes: 0, dictionaries: 0, dirs: {}, tags: 0 } },
		},
	],
}

const text = (node) => {
	if (node === null || node === undefined || node === false) return ''
	if (typeof node === 'string' || typeof node === 'number') return String(node)
	if (Array.isArray(node)) return node.map(text).join('')
	if (node.props) {
		const children = node.props.children
		return text(Array.isArray(children) ? children : [children])
	}
	return ''
}

/** 收集所有元素节点，用于模拟点击/查找。 */
const nodes = (node, out = []) => {
	if (!node || typeof node !== 'object') return out
	if (Array.isArray(node)) {
		for (const item of node) nodes(item, out)
		return out
	}
	out.push(node)
	const children = node.props ? node.props.children : null
	if (children) nodes(children, out)
	return out
}

/** /aoci-panel/dashboard 的响应样例：一个已对齐、一个未对齐、一个未建索引。 */
const DASHBOARD_FIXTURE = {
	bin: 'C:\\aoci\\bin\\aoci-rc19.exe',
	binDir: 'C:\\aoci\\bin',
	bins: [{ name: 'aoci-rc19.exe', path: 'C:\\aoci\\bin\\aoci-rc19.exe', rank: 19 }],
	cliVersion: 'aoci 19',
	dshHome: 'C:\\Users\\19289\\.dsh-harness-next',
	sessionRepo: 'C:\\Users\\19289\\Desktop\\dsh-aoci-panel',
	generatedAt: 1761650000000,
	deep: true,
	totals: {
		all: 3,
		indexed: 2,
		missing: 1,
		aligned: 1,
		attention: 1,
		entries: 318,
		sources: 350,
		coveragePct: 91,
		sPresent: 190,
		sEntries: 318,
		budgetTokens: 62000,
		budgetTarget: 400000,
		budgetPct: 16,
		bindings: 2,
		conflicts: 0,
	},
	stateBuckets: [
		{ key: 'aligned', label: '已对齐', tone: 'ok', count: 1 },
		{ key: 'attention', label: '需处理', tone: 'warn', count: 1 },
		{ key: 'missing', label: '未建索引', tone: 'muted', count: 1 },
	],
	bars: [
		{ id: 'gys', title: 'Gys', path: 'C:\\Users\\19289\\Desktop\\Gys', entries: 273, sPresent: 188, tone: 'ok', state: 'aligned' },
		{
			id: 'aoci',
			title: 'dsh-aoci-panel',
			path: 'C:\\Users\\19289\\Desktop\\dsh-aoci-panel',
			entries: 45,
			sPresent: 2,
			tone: 'warn',
			state: 'attention',
		},
	],
	barMax: 273,
	issues: [
		{
			id: 'aoci',
			title: 'dsh-aoci-panel',
			path: 'C:\\Users\\19289\\Desktop\\dsh-aoci-panel',
			state: 'attention',
			stateLabel: '未对齐',
			tone: 'warn',
			reason: '索引与源文件有 3 处漂移',
		},
	],
	rows: [
		{
			id: 'gys',
			title: 'Gys',
			path: 'C:\\Users\\19289\\Desktop\\Gys',
			isSession: false,
			hasIndex: true,
			project: 'Gys',
			entries: 273,
			sources: 273,
			coveragePct: 100,
			sEntries: 273,
			sPresent: 188,
			aligned: true,
			recovery: false,
			pendingTx: 0,
			findings: 0,
			driftCount: 0,
			budgetTokens: 49182,
			budgetTarget: 200000,
			budgetPct: 25,
			budgetStatus: 'healthy',
			bindings: 1,
			bindingConflict: false,
			serverNames: ['aoci-gys'],
			lastVerify: '2026-10-20T01:53:00.000Z',
			lastVerifyResult: 'ok',
			cliError: '',
			volumeStates: { code: 'ok' },
			cachedAt: 1761650000000,
			state: 'aligned',
			stateLabel: '已对齐',
			stateTone: 'ok',
			reason: '',
		},
		{
			id: 'aoci',
			title: 'dsh-aoci-panel',
			path: 'C:\\Users\\19289\\Desktop\\dsh-aoci-panel',
			isSession: true,
			hasIndex: true,
			project: 'dsh-aoci-panel',
			entries: 45,
			sources: 77,
			coveragePct: 58,
			sEntries: 45,
			sPresent: 2,
			aligned: false,
			recovery: false,
			pendingTx: 0,
			findings: 0,
			driftCount: 3,
			budgetTokens: 12818,
			budgetTarget: 200000,
			budgetPct: 6,
			budgetStatus: 'healthy',
			bindings: 1,
			bindingConflict: false,
			serverNames: ['aoci-dsh-aoci-panel'],
			lastVerify: '2026-10-28T05:00:00.000Z',
			lastVerifyResult: 'ok',
			cliError: '',
			volumeStates: { code: 'ok' },
			cachedAt: 1761650000000,
			state: 'attention',
			stateLabel: '未对齐',
			stateTone: 'warn',
			reason: '索引与源文件有 3 处漂移',
		},
		{
			id: 'new',
			title: '新项目',
			path: 'C:\\Users\\19289\\Desktop\\new-project',
			isSession: false,
			hasIndex: false,
			project: '',
			entries: null,
			sources: null,
			coveragePct: null,
			sEntries: null,
			sPresent: null,
			aligned: null,
			recovery: null,
			pendingTx: null,
			findings: null,
			driftCount: null,
			budgetTokens: null,
			budgetTarget: null,
			budgetPct: null,
			budgetStatus: '',
			bindings: 0,
			bindingConflict: false,
			serverNames: [],
			lastVerify: '',
			lastVerifyResult: '',
			cliError: '',
			volumeStates: {},
			cachedAt: 0,
			state: 'missing',
			stateLabel: '未建索引',
			stateTone: 'warn',
			reason: '该工作区还没有 aoci.txt',
		},
	],
}

function makeHarness() {
	const state = { values: [], cursor: 0, effects: [] }
	const react = {
		createElement: (type, props, ...children) => ({
			type,
			props: Object.assign({}, props || {}, { children: children.length <= 1 ? children[0] : children }),
		}),
		useState: (initial) => {
			const index = state.cursor++
			if (!(index in state.values)) state.values[index] = initial
			return [
				state.values[index],
				(value) => {
					state.values[index] = typeof value === 'function' ? value(state.values[index]) : value
				},
			]
		},
		useEffect: (fn) => {
			state.effects.push(fn)
		},
	}
	return { react, state }
}


/** /aoci-panel/preflight 的响应样例：一条通过、零 finding。 */
const PREFLIGHT_FIXTURE = {
	ok: true,
	repo: 'C:\\Users\\19289\\Desktop\\Gys',
	checked: 1,
	counts: { errors: 0, warnings: 0 },
	byField: {},
	findings: [],
	context: '字典与受管集合来自 C:\\\\Users\\\\19289\\\\Desktop\\\\Gys（受管对象 497 个）',
	nextActions: ['预检通过：可以原样提交该批次（MCP 的 aoci_update_entry，或 CLI 的 aoci update-entry）'],
	checkedAt: '2026-11-30T04:30:00.000Z',
}

/** /aoci-panel/state 的响应样例：一个已建索引的仓库。 */
const STATE_FIXTURE = {
	bins: [{ path: 'C:\\aoci\\bin\\aoci-rc19.exe', name: 'aoci-rc19.exe' }],
	binDir: 'C:\\aoci\\bin',
	repos: [{ path: 'C:\\Users\\19289\\Desktop\\Gys', title: 'Gys', hasIndex: true }],
	repo: 'C:\\Users\\19289\\Desktop\\Gys',
	snapshot: {
		hasIndex: true,
		project: 'Gys',
		formatVersion: 'cognition-volumes/v1',
		status: { index_entries: 1, layout_mode: 'volumes-v1', baseline_exists: true, baseline_files: 3, baseline_updated: '2026-11-30T12:00:00+08:00', last_verify: '2026-11-30T12:10:00+08:00', reports_pending: 0, recent_ops: [] },
		volumes: [{ id: 'code', present: true }, { id: 'meta', present: true }],
		entries: [{ id: 'AGENTS.md', name: 'AGENTS.md', dir: '', tags: 'S69M', f: '仓库合同', r: '-', a: '-', s: '只读', domain: 'code' }],
		dictionary: null,
		cli: { bin: 'C:\\aoci\\bin\\aoci-rc19.exe', transport: 'subprocess', attempts: [] },
		governance: null,
		ledger: [],
		check: null,
	},
}

/** 未初始化工作区的 /aoci-panel/state 响应。 */
const NOINDEX_FIXTURE = {
	bins: [],
	binDir: '',
	repos: [{ path: 'C:\\Users\\19289\\Desktop\\NewRepo', title: 'NewRepo', hasIndex: false }],
	repo: 'C:\\Users\\19289\\Desktop\\NewRepo',
	sessionOnly: true,
	snapshot: {
		hasIndex: false,
		project: 'NewRepo',
		formatVersion: null,
		status: null,
		volumes: [],
		entries: [],
		dictionary: null,
		cli: { bin: '', transport: '', attempts: [], detail: '' },
		governance: null,
		ledger: [],
		check: null,
	},
}

/** /aoci-panel/about 的响应样例。 */
const ABOUT_FIXTURE = {
	packageName: 'dsh-aoci-panel',
	version: '0.11.1',
	enabled: true,
	latest: '0.11.1',
	updateAvailable: false,
	error: null,
	profile: 'desktop',
	restartRequired: true,
	updateCommand: 'dsh plugin --profile desktop add dsh-aoci-panel@latest',
	registryUrl: 'https://registry.npmjs.org',
	homepage: 'https://github.com/donyue7/dsh-aoci-panel',
	config: { binDir: 'C:\\aoci\\bin' },
}

let stateFixture = STATE_FIXTURE
let loaded = null
const { react, state } = makeHarness()
const sandbox = {
	window: {
		__ModuleLoader__: {
			load: (def) => {
				loaded = def
			},
		},
		location: { origin: 'http://127.0.0.1:65535' },
	},
	document: {
		createElement: () => ({ setAttribute() {}, remove() {}, appendChild() {}, textContent: '' }),
		head: { appendChild() {} },
	},
	fetch: async (url, options) => {
		const target = String(url);
		if (target.indexOf('/aoci-panel/assets') >= 0) {
			const isPost = options && options.method === 'POST';
			return {
				json: async () =>
					isPost
						? { ok: true, name: 'aoci.txt', bytes: 4100, lines: 123, sha256: 'c'.repeat(64), hint: '索引已保存；建议再跑一次校验' }
						: ASSETS_FIXTURE,
			};
		}
		if (target.indexOf('/aoci-panel/dashboard') >= 0) {
			return { json: async () => DASHBOARD_FIXTURE };
		}
		if (target.indexOf('/aoci-panel/preflight') >= 0) {
			return { json: async () => PREFLIGHT_FIXTURE };
		}
		if (target.indexOf('/aoci-panel/state') >= 0) {
			return { json: async () => stateFixture };
		}
		if (target.indexOf('/aoci-panel/about') >= 0) {
			return { json: async () => ABOUT_FIXTURE };
		}
		return { json: async () => FIXTURE };
	},
	URL,
	console,
	setTimeout,
	Promise,
}
vm.createContext(sandbox)
vm.runInContext(source, sandbox)
assert.ok(loaded && typeof loaded.factory === 'function', '应通过 __ModuleLoader__.load 注册模块')

const mod = loaded.factory((name) => {
	if (name === 'react') return react
	throw new Error('未知依赖：' + name)
})
const CognitionView = mod.__test && mod.__test.CognitionView
assert.ok(typeof CognitionView === 'function', 'CognitionView 应可用')

const props = { repo: 'C:\\Users\\19289\\Desktop\\Gys', bin: 'C:\\aoci\\bin\\aoci-rc19.exe' }
const render = () => {
	state.cursor = 0
	state.effects = []
	const tree = CognitionView(props)
	const effects = state.effects.slice()
	for (const fn of effects) fn()
	return tree
}

// 首帧：载入中
const first = render()
assert.ok(text(first).includes('载入'), '首帧应显示载入中')

// 让 fetch 的微任务落地后重渲染
await new Promise((resolve) => setTimeout(resolve, 10))
let tree = render()
let body = text(tree)
assert.ok(body.includes('这个仓库的 AOCI 认知'), '应有视图标题')
assert.ok(body.includes('只读视图'), '应说明只读边界')
// —— 概览：先回答「记住了什么」，再给三个入口 ——
for (const expected of [
	'一句话',
	'AOCI 为这个仓库记住了 273 条认知',
	'记忆覆盖',
	'273 / 273',
	'24 条',
	'49.2K / 200K',
	'aligned',
	'4338a14',
	'最近一次索引更新',
	'需要注意',
]) {
	assert.ok(body.includes(expected), '概览应包含：' + expected)
}
assert.ok(body.includes('看演进') && body.includes('看 AI 做了什么') && body.includes('AOCI 是什么'), '概览应给出三个跳转按钮')
assert.ok(!body.includes('undefined'), '渲染结果不应出现 undefined')
assert.ok(!body.includes('[object Object]'), '渲染结果不应出现对象泄漏')

/** 点击子视图按钮并重渲染。 */
function switchTo(label) {
	const target = nodes(tree).filter((node) => node.type === 'button' && text(node).trim() === label)[0]
	assert.ok(target, '找不到按钮：' + label)
	target.props.onClick()
	tree = render()
	return text(tree)
}

// —— 演进：条目数怎么长起来的 ——
const evo = switchTo('演进')
for (const expected of ['认知规模', '250 → 273', '＋23', '目录结构变化', 'Gys_backend/sql', '逐次提交', '4338a14', '窗口内']) {
	assert.ok(evo.includes(expected), '演进视图应包含：' + expected)
}
assert.ok(evo.includes('不一定是退步'), '应说明条目减少不等于退步')
assert.ok(!evo.includes('undefined'), '演进视图不应出现 undefined')

// —— AI 行动：模型到底做了什么 ——
const agent = switchTo('AI 行动')
for (const expected of [
	'读过全量索引',
	'写入认知条目',
	'领取创作批次',
	'治理检查',
	'谁在动这个索引',
	'按动作统计',
	'最近 40 件事',
	'写入条目',
	'写入 2 条条目',
]) {
	assert.ok(agent.includes(expected), 'AI 行动视图应包含：' + expected)
}
assert.ok(agent.includes('agent') && agent.includes('human'), '应解释账本来源分类')
assert.ok(!agent.includes('undefined'), 'AI 行动视图不应出现 undefined')

// —— 读懂 AOCI：术语 + 一条真实条目（标签要解码） ——
const read = switchTo('读懂 AOCI')
for (const expected of [
	'AOCI 是什么',
	'三个卷各管什么',
	'Entry 的 F / R / A / S',
	'标签怎么读',
	'看一条真实条目',
	'StoreEntry.vue',
	'AB7L',
	'应用编排',
	'核心业务',
	'门店端录单页',
	'金额一律用分',
	'写作规则',
]) {
	assert.ok(read.includes(expected), '读懂视图应包含：' + expected)
}
assert.ok(!read.includes('undefined'), '读懂视图不应出现 undefined')

// —— 档案：原来 5 个子视图收进档案，内容不能丢 ——
const ledger = switchTo('档案')
assert.ok(ledger.includes('＋'), '变更账本应含新增标记')
assert.ok(ledger.includes('default-goods.svg'), '变更账本应含条目名')
assert.ok(ledger.includes('旧'), '更新条目应能看出改掉了什么（before → after）')

const rules = switchTo('开发须知')
assert.ok(rules.includes('MCP MySQL 只读走只读库'), '开发须知应显示约束正文')
assert.ok(rules.includes('2 / 2'), '开发须知应显示条目计数')

const map = switchTo('认知地图')
assert.ok(map.includes('Gys_backend/sql'), '认知地图应显示目录')
assert.ok(map.includes('53'), '认知地图应显示条目数')

const health = switchTo('健康时间线')
assert.ok(health.includes('Volumes v1候选结构有效'), '时间线应显示 verify 结论')

const assets = switchTo('资产清单')
assert.ok(assets.includes('.aoci/verify_history'), '资产清单应含历史目录')
assert.ok(assets.includes('145.0') === false, '不应把目录大小当字节展示')
assert.ok(assets.includes('—') || assets.includes('缺失'), '目录资产的尺寸应显示占位符')

// —— 降级：治理快照缺失时只显示横幅，不把未知写成 0/false ——
FIXTURE.degraded = true
FIXTURE.reason = '治理快照不可用（测试用）'
state.values = []
state.cursor = 0
render()
await new Promise((resolve) => setTimeout(resolve, 10))
const degradedBody = text(render())
assert.ok(degradedBody.includes('治理快照不可用（测试用）'), '应显示降级原因')
assert.ok(!degradedBody.includes('undefined'), '降级渲染不应出现 undefined')
FIXTURE.degraded = false
FIXTURE.reason = null
state.values = []
state.cursor = 0

// —— 版本错配：宿主半还是旧版（无 evolution/agent）时提示重启 DSH，而不是静默空表 ——
const savedEvolution = FIXTURE.evolution
const savedAgent = FIXTURE.agent
delete FIXTURE.evolution
delete FIXTURE.agent
state.values = []
state.cursor = 0
render()
await new Promise((resolve) => setTimeout(resolve, 10))
const skewBody = text(render())
assert.ok(skewBody.includes('宿主半还是旧版'), '缺演进/账本字段时应提示重启 DSH')
assert.ok(!skewBody.includes('undefined'), '版本错配渲染不应出现 undefined')
FIXTURE.evolution = savedEvolution
FIXTURE.agent = savedAgent
state.values = []
state.cursor = 0

const AboutCard = mod.__test && mod.__test.AboutCard
assert.ok(typeof AboutCard === 'function', 'AboutCard 应可用')

state.values = []
state.cursor = 0
const aboutBody = text(AboutCard({
	about: {
		version: '0.5.0',
		profile: 'desktop',
		enabled: true,
		checkedAt: 1760953990000,
		latest: '0.6.0',
		updateAvailable: true,
		updateCommand: 'dsh plugin --profile desktop add dsh-aoci-panel@latest',
		homepage: 'https://github.com/donyue7/dsh-aoci-panel',
		config: { binDir: 'C:\\aoci\\bin', cacheTtlMs: 0 },
	},
	busy: false,
	onCheck: () => {},
}))
for (const expected of ['插件版本与更新', 'v0.5.0', 'desktop', 'v0.6.0', '有新版本可用', '复制更新命令', 'dsh plugin --profile desktop add dsh-aoci-panel@latest']) {
	assert.ok(aboutBody.includes(expected), '版本卡片应包含：' + expected)
}
assert.ok(!aboutBody.includes('undefined'), '版本卡片不应出现 undefined')

state.values = []
state.cursor = 0
const aboutOff = text(AboutCard({ about: { version: '0.5.0', enabled: false, config: {} }, busy: false }))
assert.ok(aboutOff.includes('更新检查已关闭'), '关闭更新检查时应说明原因')

// ---------------------------------------------------------------------------
// 索引文件视图：读取三个受管资产 → 编辑 → 保存成功 → 切换文件
// ---------------------------------------------------------------------------
const IndexAssetsView = mod.__test && mod.__test.IndexAssetsView
assert.ok(typeof IndexAssetsView === 'function', 'IndexAssetsView 应可用')

state.values = []
state.cursor = 0
const renderAssets = () => {
	state.cursor = 0
	state.effects = []
	const tree = IndexAssetsView({ repo: 'C:\\Users\\19289\\Desktop\\dsh-aoci-panel' })
	const effects = state.effects.slice()
	for (const fn of effects) fn()
	return tree
}

let assetsTree = renderAssets()
assert.ok(text(assetsTree).includes('索引文件管控'), '首帧应显示索引文件卡片')

await new Promise((resolve) => setTimeout(resolve, 10))
assetsTree = renderAssets()
let assetsBody = text(assetsTree)
for (const expected of ['根清单', '元卷', '代码卷', '结构校验通过', '122 行', '4.0 KB', 'EOL=lf', '已与磁盘一致', 'aoci.txt.20261028-130000.bak']) {
	assert.ok(assetsBody.includes(expected), '索引文件视图应包含：' + expected)
}
assert.ok(!assetsBody.includes('undefined'), '索引文件视图不应出现 undefined')

const editor = nodes(assetsTree).filter((node) => node.type === 'textarea')[0]
assert.ok(editor, '应有编辑框')
editor.props.onChange({ target: { value: editor.props.value + '# 手工备注\\n' } })
assetsTree = renderAssets()
assetsBody = text(assetsTree)
assert.ok(assetsBody.includes('有未保存修改'), '编辑后应提示未保存')

const saveButton = nodes(assetsTree).filter((node) => node.type === 'button' && text(node).trim() === '保存')[0]
assert.ok(saveButton, '应有保存按钮')
assert.equal(saveButton.props.disabled, false, '有改动时保存按钮应可用')
saveButton.props.onClick()
await new Promise((resolve) => setTimeout(resolve, 10))
assetsBody = text(renderAssets())
assert.ok(assetsBody.includes('已保存'), '保存成功后应提示已保存')

// 切到代码卷：编辑器内容应换成该文件
const codeTab = nodes(renderAssets()).filter((node) => node.type === 'button' && text(node).indexOf('代码卷') >= 0)[0]
assert.ok(codeTab, '应有代码卷标签')
codeTab.props.onClick()
const codeEditor = nodes(renderAssets()).filter((node) => node.type === 'textarea')[0]
assert.ok(codeEditor && String(codeEditor.props.value).includes('#AOCI-CODE-VOLUME'), '切换后编辑器应载入代码卷内容')

// 切到缺失的元卷：应显示校验不通过与缺失原因，而不是崩掉
const metaTab = nodes(renderAssets()).filter((node) => node.type === 'button' && text(node).indexOf('元卷') >= 0)[0]
assert.ok(metaTab, '应有元卷标签')
metaTab.props.onClick()
assetsBody = text(renderAssets())
assert.ok(assetsBody.includes('结构校验未通过'), '缺失文件应显示校验不通过')
assert.ok(assetsBody.includes('文件不存在'), '应显示缺失原因')

// ---------------------------------------------------------------------------
// 工作区总览看板（settings.section）：聚合卡 → 状态/条目分布 → 明细表 → 点行看细节
// ---------------------------------------------------------------------------
const WorkspaceDashboard = mod.__test && mod.__test.WorkspaceDashboard
assert.ok(typeof WorkspaceDashboard === 'function', 'WorkspaceDashboard 应可用')

state.values = []
state.cursor = 0
state.effects = []
const renderDashboard = () => {
	state.cursor = 0
	state.effects = []
	const tree = WorkspaceDashboard({})
	const effects = state.effects.slice()
	for (const fn of effects) fn()
	return tree
}

let dashTree = renderDashboard()
assert.ok(text(dashTree).includes('正在读取工作区看板'), '首帧应显示载入提示')

await new Promise((resolve) => setTimeout(resolve, 10))
dashTree = renderDashboard()
let dashBody = text(dashTree)
for (const expected of [
	'AOCI 全工作区管理',
	'2 / 3',
	'1 个未建索引',
	'需处理 1 个',
	'318',
	'62.0K / 400K',
	'无冲突',
	'工作区健康',
	'认知条目分布',
	'覆盖率',
	'dsh-aoci-panel',
	'工作区明细',
	'最后校验',
]) {
	assert.ok(dashBody.includes(expected), '看板应包含：' + expected)
}
assert.ok(!dashBody.includes('undefined'), '看板不应出现 undefined')
assert.ok(!dashBody.includes('[object Object]'), '看板不应出现 [object Object]')

const dashRows = nodes(dashTree).filter(
	(node) =>
		node &&
		node.props &&
		typeof node.props.className === 'string' &&
		node.props.className.indexOf('aoci-tr2') === 0 &&
		node.props.className.indexOf('head') < 0,
)
assert.ok(dashRows.length >= 3, '明细表应有 3 行，实际 ' + dashRows.length)

// 点第一行（Gys）：应请求 cognition 并把细节卡渲染出来
dashRows[0].props.onClick()
await new Promise((resolve) => setTimeout(resolve, 10))
dashTree = renderDashboard()
dashBody = text(dashTree)
for (const expected of ['仓库细节', '带 S 约束', '目录分布', '最近校验', '数据由宿主半聚合']) {
	assert.ok(dashBody.includes(expected), '仓库细节应包含：' + expected)
}
assert.ok(!dashBody.includes('undefined'), '仓库细节不应出现 undefined')

// 搜索无匹配：应是空态而不是崩掉
const dashSearch = nodes(dashTree).filter((node) => node.type === 'input' && node.props && node.props.placeholder)[0]
assert.ok(dashSearch, '应有筛选框')
dashSearch.props.onChange({ target: { value: '不存在的仓库名' } })
dashBody = text(renderDashboard())
assert.ok(dashBody.includes('没有匹配的工作区'), '无匹配时应显示空态')

// 多工作区管理只放在设置页：看板 + 批量初始化入口；会话页签不再提供「总览/切换仓库」
assert.ok(source.includes('批量初始化'), '设置页看板应提供批量初始化入口')
assert.ok(!source.includes('["board", "◍", "总览"]'), '会话面板不应再提供多工作区「总览」页签')
assert.ok(!source.includes('切换 DSH 注册工作区'), '会话面板不应再提供仓库切换下拉')

// ---------------------------------------------------------------------------
// 批次校验（preflight）：粘贴条目 → 预检 → 计数/上下文/下一步，且不出现 undefined
// ---------------------------------------------------------------------------
const BatchPreflightView = mod.__test && mod.__test.BatchPreflightView
assert.ok(typeof BatchPreflightView === 'function', 'BatchPreflightView 应可用')

state.values = []
state.cursor = 0
state.effects = []
const renderPf = () => {
	state.cursor = 0
	state.effects = []
	const tree = BatchPreflightView({ repo: 'C:\\Users\\19289\\Desktop\\Gys', repos: [{ title: 'Gys', path: 'C:\\Users\\19289\\Desktop\\Gys' }] })
	const effects = state.effects.slice()
	for (const fn of effects) fn()
	return tree
}

let pfTree = renderPf()
let pfBody = text(pfTree)
for (const expected of ['批次校验（Preflight）', '候选条目', '校验基准', '预检', '清空']) {
	assert.ok(pfBody.includes(expected), '预检视图应包含：' + expected)
}

const pfArea = nodes(pfTree).filter((node) => node.type === 'textarea')[0]
assert.ok(pfArea, '应有候选条目输入框')
pfArea.props.onChange({ target: { value: 'lib/index.js[EE9L]: F:宿主入口 | R:code:lib/preflight.js | A:- | S:-' } })

pfTree = renderPf()
const pfRun = nodes(pfTree).filter((node) => node.type === 'button' && text(node) === '预检')[0]
assert.ok(pfRun, '应有预检按钮')
pfRun.props.onClick()
await new Promise((resolve) => setTimeout(resolve, 10))

pfTree = renderPf()
pfBody = text(pfTree)
for (const expected of ['预检通过', '错误 0', '警告 0', '候选 1', '受管对象 497 个', '预检通过：可以原样提交该批次', '校验时间']) {
	assert.ok(pfBody.includes(expected), '预检结果应包含：' + expected)
}
assert.ok(!pfBody.includes('undefined'), '预检结果不应出现 undefined')
assert.ok(!pfBody.includes('[object Object]'), '预检结果不应出现 [object Object]')

// 会话面板也必须提供「批次校验」页签与渲染分支
assert.ok(source.includes('["preflight", "✓", "批次校验"]'), 'AOCI 面板应提供「批次校验」导航项')
assert.ok(source.includes('tab === "preflight"'), 'AOCI 面板应有批次校验渲染分支')

// ---------------------------------------------------------------------------
// 会话面板根组件 AociPanel：真实入口，且必须渲染左侧导航与各页签内容。
const AociPanel = mod.__test && mod.__test.AociPanel
assert.ok(typeof AociPanel === 'function', 'AociPanel 应可用')

state.values = []
state.cursor = 0
state.effects = []
const renderPanel = () => {
	state.cursor = 0
	state.effects = []
	const tree = AociPanel({ sessionId: 'sess-test' })
	const effects = state.effects.slice()
	for (const fn of effects) fn()
	return tree
}

let panelTree = renderPanel()
assert.ok(text(panelTree).includes('正在读取 AOCI 状态'), '面板首帧应显示载入中')
await new Promise((resolve) => setTimeout(resolve, 10))

panelTree = renderPanel()
const panelBody = text(panelTree)
for (const expected of ['AOCI 认知', '本工作区', '索引文件', '批次校验', '认知', '绑定诊断']) {
	assert.ok(panelBody.includes(expected), '会话面板应包含：' + expected)
}
assert.ok(!panelBody.includes('undefined'), '会话面板不应出现 undefined')
assert.ok(!panelBody.includes('[object Object]'), '会话面板不应出现 [object Object]')

// 左侧导航必须由 NAV 渲染成按钮（0.11.0 曾丢失导航，靠该断言兜底）
const navButtons = () => nodes(renderPanel()).filter((node) => node.type === 'button' && String(node.props && node.props.className || '').indexOf('aoci-nav-item') >= 0)
assert.equal(navButtons().length, 5, '会话面板左侧导航应有 5 个页签')
assert.ok(!text(renderPanel()).includes('初始化'), '已初始化工作区不应再显示初始化页签')
const navByText = (label) => navButtons().filter((node) => text(node).includes(label))[0]
const clickNav = (label) => {
	const target = navByText(label)
	assert.ok(target, '应存在导航项：' + label)
	target.props.onClick()
}

clickNav('批次校验')
let tree2 = renderPanel()
assert.ok(nodes(tree2).some((node) => node.type === BatchPreflightView), '切到批次校验后应渲染预检视图')
assert.ok(text(tree2).includes('批次校验'), '批次校验导航应保持可见')

clickNav('本工作区')
tree2 = renderPanel()
const repoBody = text(tree2)
assert.ok(repoBody.includes('项目情况'), '切到本工作区后应渲染项目图表')
assert.ok(repoBody.includes('索引概览'), '本工作区应包含索引概览')

// 未建索引的工作区：会话面板只给初始化向导，不产生任何跨工作区导航
stateFixture = NOINDEX_FIXTURE
panelTree = renderPanel()
await new Promise((resolve) => setTimeout(resolve, 10))
panelTree = renderPanel()
const noIndexBody = text(panelTree)
assert.ok(noIndexBody.includes('为当前工作区初始化 AOCI'), '未初始化工作区应显示初始化入口')
assert.ok(!noIndexBody.includes('索引文件') && !noIndexBody.includes('批次校验'), '未初始化工作区不应出现页签导航')
assert.equal(navButtons().length, 0, '未初始化工作区不应有导航按钮')
stateFixture = STATE_FIXTURE

// 兜底：导航项必须由 NAV 渲染出来，而不是只定义未使用
assert.ok(source.includes('NAV.map('), 'AOCI 面板应将 NAV 渲染为导航按钮')

console.log('client cognition smoke: OK (session-scoped panel + settings dashboard + preflight + degraded banner + about card + index assets + batch preflight rendered)')

