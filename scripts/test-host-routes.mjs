/**
 * 宿主半端点测试（node --test）：用假 ctx 装载 apply()，直接调用
 * `/aoci-panel/assets` 与 `/aoci-panel/assets/restore` 的处理器。
 *
 * 覆盖：路由注册、三资产读取与校验、CAS 冲突、结构校验拒绝、备份落盘、
 * CRLF 归一、备份恢复、备份名穿越拒绝、未初始化仓库。
 *
 * 全程只在 os.tmpdir() 下操作临时仓库：不联网、不碰真实 DSH 运行时、
 * 不碰仓库自己的索引文件。
 */

import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync, existsSync, readdirSync, statSync, rmSync, utimesSync } from 'node:fs'
import { Readable } from 'node:stream'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { apply } from '../lib/index.js'

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const ASSET_NAMES = ['aoci.txt', 'aoci.meta.txt', 'aoci.code.txt']

/** 造一个只含三个索引资产的临时仓库（.aoci 预先建好，模拟 aoci init 之后的状态）。 */
function makeRepo() {
  const dir = mkdtempSync(path.join(os.tmpdir(), 'aoci-panel-assets-'))
  mkdirSync(path.join(dir, '.aoci'), { recursive: true })
  for (const name of ASSET_NAMES) {
    writeFileSync(path.join(dir, name), readFileSync(path.join(ROOT, name)))
  }
  return dir
}

/** 假 ctx：只提供插件装载与资产端点用到的服务。 */
function makeRig(options = {}) {
  const routes = new Map()
  const fsService = {
    async resolve(target) {
      return { path: typeof target === 'string' ? target : String(target && target.path) }
    },
    async stat(target) {
      const p = typeof target === 'string' ? target : String(target && target.path)
      try {
        const info = statSync(p)
        return { type: info.isDirectory() ? 'dir' : 'file', size: info.size, mtimeMs: info.mtimeMs }
      } catch (error) {
        return undefined
      }
    },
    async readText(target) {
      const p = typeof target === 'string' ? target : String(target && target.path)
      return readFileSync(p, 'utf8')
    },
    async writeText(target, text) {
      const p = typeof target === 'string' ? target : String(target && target.path)
      writeFileSync(p, String(text), 'utf8')
    },
    listDir(dir) {
      return fsService.readdir(dir)
    },
    async readdir(dir) {
      const p = typeof dir === 'string' ? dir : String(dir && dir.path)
      return readdirSync(p).map((name) => {
        const full = path.join(p, name)
        return { name, type: statSync(full).isDirectory() ? 'dir' : 'file', target: full }
      })
    },
    processPath(target) {
      return typeof target === 'string' ? target : String(target && target.path)
    },
  }
  const services = {
    fs: fsService,
    sessions: { get: () => options.sessionHeader },
    workspaceRegistry: { list: () => options.workspaces || [] },
    ...(options.services || {}),
  }
  const ctx = {
    get: (name) => services[name],
    effect: (fn) => {
      fn()
      return () => {}
    },
    inject: () => {},
    webServer: {
      register(descriptor) {
        routes.set(descriptor.path, descriptor.handler)
        return () => routes.delete(descriptor.path)
      },
    },
  }
  apply(ctx, { binDir: 'C:\\aoci\\bin', updateCheck: false, ...(options.config || {}) })
  return { routes }
}

/** 假 subprocess：每次 spawn 记录请求并回放固定 stdout（用于 runCli 走 subprocess 通道）。 */
function makeSubprocess(reply, requests = []) {
  return {
    spawn(request) {
      requests.push(request)
      const text = typeof reply === 'function' ? reply(request) : JSON.stringify(reply)
      return {
        done: Promise.resolve({ exitCode: 0 }),
        collected: {
          stdout: { readFrom: () => ({ text }) },
          stderr: { readFrom: () => ({ text: '' }) },
        },
        terminate() {},
      }
    },
  }
}

function parseJson(text) {
  try {
    return JSON.parse(text)
  } catch (error) {
    return null
  }
}

/** 调用一个路由处理器：GET 给空 body，POST 把对象序列化成 JSON 流。 */
function call(handler, { method = 'GET', url = '/aoci-panel/assets', body = null } = {}) {
  return new Promise((resolve, reject) => {
    const chunks = body === null ? [] : [Buffer.from(JSON.stringify(body), 'utf8')]
    const req = Readable.from(chunks)
    req.method = method
    req.url = url
    const res = {
      status: 0,
      headers: null,
      text: '',
      writeHead(status, headers) {
        this.status = status
        this.headers = headers
      },
      end(text) {
        this.text = text || ''
        resolve({ status: this.status, json: parseJson(this.text), raw: this.text })
      },
    }
    Promise.resolve()
      .then(() => handler(req, res))
      .catch(reject)
  })
}

function assetsUrl(repo) {
  return '/aoci-panel/assets?repo=' + encodeURIComponent(repo)
}

test('apply 注册索引文件与恢复端点', () => {
  const { routes } = makeRig()
  assert.ok(routes.has('/aoci-panel/assets'))
  assert.ok(routes.has('/aoci-panel/assets/restore'))
})

test('apply 注册工作区看板端点', () => {
  const { routes } = makeRig()
  assert.ok(routes.has('/aoci-panel/dashboard'), '应注册 /aoci-panel/dashboard')
})

test('GET dashboard：没有注册工作区时返回空看板，未知值用 null 而不是 0', async () => {
  const { routes } = makeRig()
  const binDir = mkdtempSync(path.join(os.tmpdir(), 'aoci-panel-bins-'))
  try {
    const res = await call(routes.get('/aoci-panel/dashboard'), {
      url: '/aoci-panel/dashboard?binDir=' + encodeURIComponent(binDir),
    })
    assert.equal(res.status, 200)
    assert.equal(res.json.totals.all, 0)
    assert.equal(res.json.totals.entries, null, '没有工作区时条目总数是未知，不是 0')
    assert.equal(res.json.totals.coveragePct, null)
    assert.equal(res.json.totals.budgetPct, null)
    assert.deepEqual(res.json.rows, [])
    assert.deepEqual(res.json.bars, [])
    assert.equal(res.json.stateBuckets.length, 3)
    assert.equal(typeof res.json.binDir, 'string')
    assert.equal(typeof res.json.generatedAt, 'number')
  } finally {
    rmSync(binDir, { recursive: true, force: true })
  }
})

test('GET state?session=1：只选会话所在工作区，不回退其他仓库', async () => {
  const dir = mkdtempSync(path.join(os.tmpdir(), 'aoci-panel-session-'))
  const { routes } = makeRig({
    workspaces: [{ id: 'w1', title: '会话工作区', path: dir }],
    sessionHeader: { header: { cwd: dir } },
  })
  const res = await call(routes.get('/aoci-panel/state'), { url: '/aoci-panel/state?session=1&sessionId=s1' })
  const json = res.json
  assert.equal(res.status, 200)
  assert.equal(json.sessionOnly, true)
  assert.equal(json.repo, dir)
  assert.equal(json.snapshot.hasIndex, false)
  assert.equal(json.repos.length, 1)
})

test('GET state?session=1：没有会话工作区时返回空，不换成别的仓库', async () => {
  const other = makeRepo()
  const { routes } = makeRig({ workspaces: [{ id: 'w2', title: '其他工作区', path: other }] })
  const res = await call(routes.get('/aoci-panel/state'), { url: '/aoci-panel/state?session=1' })
  const json = res.json
  assert.equal(json.repo, '')
  assert.equal(json.snapshot, null)
  assert.equal(json.repos.length, 1)
})

test('GET state：非会话请求仍可回退到已建索引的工作区', async () => {
  const empty = mkdtempSync(path.join(os.tmpdir(), 'aoci-panel-noidx-'))
  const indexed = makeRepo()
  const { routes } = makeRig({
    workspaces: [
      { id: 'a', title: '空仓库', path: empty },
      { id: 'b', title: '已建索引', path: indexed },
    ],
  })
  const res = await call(routes.get('/aoci-panel/state'), { url: '/aoci-panel/state' })
  const json = res.json
  assert.equal(json.sessionOnly, false)
  assert.equal(json.repo, indexed)
  assert.equal(json.snapshot.hasIndex, true)
})

test('GET assets：三资产可读且通过结构校验', async () => {
  const repo = makeRepo()
  try {
    const { routes } = makeRig()
    const res = await call(routes.get('/aoci-panel/assets'), { url: assetsUrl(repo) })
    assert.equal(res.status, 200)
    assert.equal(res.json.files.length, 3)
    const byName = Object.fromEntries(res.json.files.map((file) => [file.name, file]))
    for (const name of ASSET_NAMES) {
      assert.equal(byName[name].exists, true, name + ' 应存在')
      assert.equal(byName[name].validation.ok, true, name + ' 应通过校验：' + JSON.stringify(byName[name].validation.errors))
      assert.match(byName[name].sha256, /^[0-9a-f]{64}$/, name + ' 应有 sha256')
      assert.ok(byName[name].bytes > 0)
      assert.ok(byName[name].lines > 0)
      assert.equal(byName[name].eol, 'lf')
    }
    assert.ok(byName['aoci.code.txt'].validation.stats.entries >= 40, '代码卷应解析出 40+ 条目')
    assert.equal(typeof res.json.limit, 'number')
  } finally {
    rmSync(repo, { recursive: true, force: true })
  }
})

test('GET assets：未初始化仓库给出明确错误', async () => {
  const dir = mkdtempSync(path.join(os.tmpdir(), 'aoci-panel-empty-'))
  try {
    const { routes } = makeRig()
    const res = await call(routes.get('/aoci-panel/assets'), { url: assetsUrl(dir) })
    assert.equal(res.status, 200)
    assert.match(res.json.error, /没有 aoci\.txt/)
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
})

test('POST save：合法修改落盘、生成备份、sha 更新', async () => {
  const repo = makeRepo()
  try {
    const { routes } = makeRig()
    const read = await call(routes.get('/aoci-panel/assets'), { url: assetsUrl(repo) })
    const before = read.json.files.find((file) => file.name === 'aoci.txt')
    const next = before.content + '\n# editor smoke test\n'

    const saved = await call(routes.get('/aoci-panel/assets'), {
      method: 'POST',
      body: { repo, name: 'aoci.txt', content: next, expectedSha256: before.sha256 },
    })
    assert.equal(saved.json.ok, true, JSON.stringify(saved.json))
    assert.notEqual(saved.json.sha256, before.sha256)
    assert.ok(saved.json.backupPath, '应返回备份路径')
    assert.ok(existsSync(saved.json.backupPath), '备份文件应存在')
    assert.equal(readFileSync(saved.json.backupPath, 'utf8'), before.content, '备份应保存旧内容')
    assert.equal(readFileSync(path.join(repo, 'aoci.txt'), 'utf8'), next, '文件应写入新内容')
    assert.equal(saved.json.validation.ok, true)
  } finally {
    rmSync(repo, { recursive: true, force: true })
  }
})

test('POST save：expectedSha256 不符时拒绝且不写盘', async () => {
  const repo = makeRepo()
  try {
    const { routes } = makeRig()
    const read = await call(routes.get('/aoci-panel/assets'), { url: assetsUrl(repo) })
    const before = read.json.files.find((file) => file.name === 'aoci.txt')
    const original = readFileSync(path.join(repo, 'aoci.txt'), 'utf8')

    const stale = await call(routes.get('/aoci-panel/assets'), {
      method: 'POST',
      body: { repo, name: 'aoci.txt', content: before.content + '\n# changed\n', expectedSha256: 'f'.repeat(64) },
    })
    assert.equal(stale.json.ok, false)
    assert.equal(stale.json.code, 'ASSET_CHANGED')
    assert.equal(stale.json.currentSha256, before.sha256)
    assert.equal(readFileSync(path.join(repo, 'aoci.txt'), 'utf8'), original, '冲突时不得写盘')
  } finally {
    rmSync(repo, { recursive: true, force: true })
  }
})

test('POST save：结构校验不通过时拒绝且不写盘', async () => {
  const repo = makeRepo()
  try {
    const { routes } = makeRig()
    const original = readFileSync(path.join(repo, 'aoci.txt'), 'utf8')

    const bad = await call(routes.get('/aoci-panel/assets'), {
      method: 'POST',
      body: { repo, name: 'aoci.txt', content: '# not a manifest\n' },
    })
    assert.equal(bad.json.ok, false)
    assert.equal(bad.json.code, 'VALIDATION_FAILED')
    assert.ok(bad.json.validation.errors.some((error) => /首行/.test(error)))
    assert.equal(readFileSync(path.join(repo, 'aoci.txt'), 'utf8'), original, '校验失败不得写盘')
  } finally {
    rmSync(repo, { recursive: true, force: true })
  }
})

test('POST save：CRLF 内容归一为 LF 后落盘', async () => {
  const repo = makeRepo()
  try {
    const { routes } = makeRig()
    const original = readFileSync(path.join(repo, 'aoci.txt'), 'utf8')
    const crlf = original.replace(/\n/g, '\r\n')

    const saved = await call(routes.get('/aoci-panel/assets'), {
      method: 'POST',
      body: { repo, name: 'aoci.txt', content: crlf },
    })
    assert.equal(saved.json.ok, true, JSON.stringify(saved.json))
    const written = readFileSync(path.join(repo, 'aoci.txt'), 'utf8')
    assert.equal(written.includes('\r'), false, '落盘内容必须是 LF')
    assert.equal(written, original)
  } finally {
    rmSync(repo, { recursive: true, force: true })
  }
})

test('POST save：非受管文件名被拒绝', async () => {
  const repo = makeRepo()
  try {
    const { routes } = makeRig()
    const res = await call(routes.get('/aoci-panel/assets'), {
      method: 'POST',
      body: { repo, name: 'package.json', content: '{}' },
    })
    assert.equal(res.json.ok, false)
    assert.match(res.json.error, /只允许编辑/)
  } finally {
    rmSync(repo, { recursive: true, force: true })
  }
})

test('POST restore：从备份恢复原内容并再备份当前内容', async () => {
  const repo = makeRepo()
  try {
    const { routes } = makeRig()
    const read = await call(routes.get('/aoci-panel/assets'), { url: assetsUrl(repo) })
    const before = read.json.files.find((file) => file.name === 'aoci.meta.txt')
    const next = before.content + '\n# meta editor smoke\n'
    const saved = await call(routes.get('/aoci-panel/assets'), {
      method: 'POST',
      body: { repo, name: 'aoci.meta.txt', content: next, expectedSha256: before.sha256 },
    })
    assert.equal(saved.json.ok, true, JSON.stringify(saved.json))
    const backupName = path.basename(saved.json.backupPath)

    const restored = await call(routes.get('/aoci-panel/assets/restore'), {
      method: 'POST',
      body: { repo, name: 'aoci.meta.txt', backup: backupName },
    })
    assert.equal(restored.json.ok, true, JSON.stringify(restored.json))
    assert.equal(restored.json.restoredFrom, backupName)
    assert.equal(readFileSync(path.join(repo, 'aoci.meta.txt'), 'utf8'), before.content, '应恢复旧内容')
    assert.ok(restored.json.backupPath && existsSync(restored.json.backupPath), '恢复前应备份当前内容')
  } finally {
    rmSync(repo, { recursive: true, force: true })
  }
})

test('POST restore：备份名穿越与非 .bak 后缀被拒绝', async () => {
  const repo = makeRepo()
  try {
    const { routes } = makeRig()
    for (const backup of ['../evil.bak', 'aoci.txt.notbak', 'other.txt.20260101-000000.bak']) {
      const res = await call(routes.get('/aoci-panel/assets/restore'), {
        method: 'POST',
        body: { repo, name: 'aoci.txt', backup },
      })
      assert.equal(res.json.ok, false, '应拒绝：' + backup)
    }
  } finally {
    rmSync(repo, { recursive: true, force: true })
  }
})

test('apply 注册批次预检端点', () => {
  const { routes } = makeRig()
  assert.ok(routes.has('/aoci-panel/preflight'), '应注册 /aoci-panel/preflight')
})

test('POST preflight：合法条目通过，且不回传未声明的字段', async () => {
  const { routes } = makeRig()
  const res = await call(routes.get('/aoci-panel/preflight'), {
    method: 'POST',
    body: { entries: [{ path: 'lib/index.js', entry: 'lib/index.js[EE9L]: F:宿主入口 | R:- | A:- | S:-' }] },
  })
  assert.equal(res.status, 200)
  assert.equal(res.json.ok, true)
  assert.equal(res.json.checked, 1)
  assert.deepEqual(res.json.counts, { errors: 0, warnings: 0 })
  assert.match(res.json.context, /未提供仓库/)
  assert.equal(res.json.findings.length, 0)
})

test('POST preflight：带仓库时用真实字典与受管集合校验', async () => {
  const repo = makeRepo()
  try {
    const { routes } = makeRig()
    const longS = '中'.repeat(150)
    const res = await call(routes.get('/aoci-panel/preflight'), {
      method: 'POST',
      body: {
        repo,
        entries: [
          { path: 'lib/index.js', entry: 'lib/index.js[FQT3]: F:入口 | R:code:lib/index.js | A:- | S:-' },
          { path: 'lib/index.js', entry: `lib/index.js[EE7L]: F:入口 | R:code:missing.js | A:- | S:${longS}` },
        ],
      },
    })
    assert.equal(res.status, 200)
    assert.equal(res.json.ok, false)
    assert.match(res.json.context, /受管对象 \d+ 个/)
    const codes = res.json.findings.map((item) => item.rule_code)
    assert.ok(codes.includes('fras_tag_invalid'), '非法 Tag 应被点名')
    assert.ok(codes.includes('fras_relation_target_missing'), '悬空 R 应被点名')
    assert.ok(codes.includes('entry_field_budget_exceeded'), 'S 超 token 预算应被点名')
    assert.ok(codes.includes('fras_duplicate_in_batch'), '重复路径应被点名')
    assert.ok(Array.isArray(res.json.nextActions) && res.json.nextActions.length > 0)
    assert.equal(typeof res.json.checkedAt, 'string')
  } finally {
    rmSync(repo, { recursive: true, force: true })
  }
})

test('POST preflight：非法请求体给出可读错误', async () => {
  const { routes } = makeRig()
  const empty = await call(routes.get('/aoci-panel/preflight'), { method: 'POST', body: { entries: [] } })
  assert.equal(empty.json.ok, false)
  assert.match(empty.json.error, /entries 为空/)
  const missing = await call(routes.get('/aoci-panel/preflight'), { method: 'POST', body: {} })
  assert.match(missing.json.error, /entries/)
})

/* ------------------------------------------------------------------------- *
 * 新旧 DSH home：bind.legacyHome 决定旧 home 是否参与探测，面板按“最近写入”
 * 分级解释并存（活跃=warn，静默=info），不再无条件告警。
 * ------------------------------------------------------------------------- */

/** 造一个假用户目录：`.dsh-harness-next` 必有，`.dsh` 按 legacy 参数出现。 */
function makeUserHomes({ legacy = 'idle', ageDays = 9 } = {}) {
  const root = mkdtempSync(path.join(os.tmpdir(), 'aoci-panel-homes-'))
  const profile = path.join(root, 'user')
  const next = path.join(profile, '.dsh-harness-next')
  mkdirSync(path.join(next, 'profiles', 'desktop'), { recursive: true })
  writeFileSync(path.join(next, 'cordis.patch.yml'), '- id: a\n  name: b\n')
  let legacyPath = ''
  if (legacy !== 'absent') {
    legacyPath = path.join(profile, '.dsh')
    const room = path.join(legacyPath, 'collab-room')
    mkdirSync(room, { recursive: true })
    writeFileSync(path.join(legacyPath, 'cordis.patch.yml'), '- id: c\n  name: d\n')
    const stamp = path.join(room, 'state.json')
    writeFileSync(stamp, '{}')
    if (legacy === 'idle') {
      const old = new Date(Date.now() - ageDays * 86400000)
      utimesSync(stamp, old, old)
      utimesSync(room, old, old)
      utimesSync(path.join(legacyPath, 'cordis.patch.yml'), old, old)
      utimesSync(legacyPath, old, old)
    }
  }
  return { root, profile, next, legacy: legacyPath }
}

/** 临时改 USERPROFILE / 清掉 DSH_HOME，跑完恢复。 */
async function withProfile(profile, fn) {
  const env = process.env
  const saved = { USERPROFILE: env.USERPROFILE, DSH_HOME: env.DSH_HOME }
  env.USERPROFILE = profile
  delete env.DSH_HOME
  try {
    return await fn()
  } finally {
    if (saved.USERPROFILE === undefined) delete env.USERPROFILE
    else env.USERPROFILE = saved.USERPROFILE
    if (saved.DSH_HOME === undefined) delete env.DSH_HOME
    else env.DSH_HOME = saved.DSH_HOME
  }
}

async function planWithHomes(homes, config) {
  const binDir = mkdtempSync(path.join(os.tmpdir(), 'aoci-panel-bins-'))
  const { routes } = makeRig({ config: { binDir, ...(config || {}) } })
  try {
    return await withProfile(homes.profile, () =>
      call(routes.get('/aoci-panel/install'), { url: '/aoci-panel/install?repo=' + encodeURIComponent(homes.root) }))
  } finally {
    rmSync(binDir, { recursive: true, force: true })
  }
}

test('legacyHome=auto：旧 home 静默多日时标记为历史残留（active=false）', async () => {
  const homes = makeUserHomes({ legacy: 'idle', ageDays: 9 })
  try {
    const res = await planWithHomes(homes)
    const dsh = res.json.dsh
    assert.equal(dsh.legacyHome, 'auto')
    assert.equal(dsh.homes.length, 2)
    assert.equal(dsh.homeFacts.length, 1)
    assert.equal(dsh.homeFacts[0].path, homes.legacy)
    assert.equal(dsh.homeFacts[0].active, false)
    assert.ok(dsh.homeFacts[0].idleDays >= 8)
    assert.equal(dsh.homeFacts[0].patchExists, true)
  } finally {
    rmSync(homes.root, { recursive: true, force: true })
  }
})

test('legacyHome=auto：旧 home 近 3 天有写入时标记为活跃（面板应按 warn 提示）', async () => {
  const homes = makeUserHomes({ legacy: 'active' })
  try {
    const res = await planWithHomes(homes)
    const dsh = res.json.dsh
    assert.equal(dsh.homeFacts.length, 1)
    assert.equal(dsh.homeFacts[0].active, true)
    assert.ok(dsh.homeFacts[0].idleDays <= 0)
    assert.ok(dsh.legacyActiveDays >= 1)
  } finally {
    rmSync(homes.root, { recursive: true, force: true })
  }
})

test('legacyHome=off：完全不探测旧 home', async () => {
  const homes = makeUserHomes({ legacy: 'active' })
  try {
    const res = await planWithHomes(homes, { bind: { legacyHome: 'off' } })
    const dsh = res.json.dsh
    assert.equal(dsh.legacyHome, 'off')
    assert.equal(dsh.homes.length, 1)
    assert.equal(dsh.homes[0], homes.next)
    assert.deepEqual(dsh.homeFacts, [])
  } finally {
    rmSync(homes.root, { recursive: true, force: true })
  }
})

test('legacyHome=on：旧 home 目录已不存在也按配置列出，且事实为“无写入”', async () => {
  const homes = makeUserHomes({ legacy: 'absent' })
  try {
    const res = await planWithHomes(homes, { bind: { legacyHome: 'on' } })
    const dsh = res.json.dsh
    assert.equal(dsh.legacyHome, 'on')
    assert.equal(dsh.homes.length, 2)
    assert.equal(dsh.homeFacts[0].lastWriteMs, 0)
    assert.equal(dsh.homeFacts[0].active, false)
    assert.equal(dsh.homeFacts[0].patchExists, false)
  } finally {
    rmSync(homes.root, { recursive: true, force: true })
  }
})

test('legacyHome=auto：旧 home 目录不存在时不列出（不制造假告警）', async () => {
  const homes = makeUserHomes({ legacy: 'absent' })
  try {
    const res = await planWithHomes(homes)
    const dsh = res.json.dsh
    assert.equal(dsh.homes.length, 1)
    assert.equal(dsh.homes[0], homes.next)
  } finally {
    rmSync(homes.root, { recursive: true, force: true })
  }
})

test('apply 注册自动对齐端点', () => {
  const { routes } = makeRig()
  assert.equal(typeof routes.get('/aoci-panel/align'), 'function')
})

test('POST align：项目已对齐时直接返回对齐结果，不发起任何 AI 会话', async () => {
  const repo = makeRepo()
  let touched = false
  const controller = {
    async createSession() {
      touched = true
      return { agent: { id: 'should-not-create' } }
    },
    async prompt() {
      touched = true
      return { accepted: true }
    },
  }
  const { routes } = makeRig({
    services: {
      subprocess: makeSubprocess({ governance_aligned: true, governance: { governance_aligned: true } }),
      sessionController: controller,
    },
  })
  try {
    const res = await call(routes.get('/aoci-panel/align'), { method: 'POST', body: { repo, bin: 'aoci.exe' } })
    assert.equal(res.status, 200)
    const out = res.json
    assert.equal(out.ok, true)
    assert.equal(out.aligned, true)
    assert.equal(out.started, false)
    assert.equal(touched, false)
  } finally {
    rmSync(repo, { recursive: true, force: true })
  }
})

test('POST align：未对齐且当前会话存在时只向当前会话发提示词，不新建会话', async () => {
  const repo = makeRepo()
  let created = 0
  const prompts = []
  const controller = {
    async createSession() {
      created += 1
      return { agent: { id: 'new-session' } }
    },
    async prompt(request) {
      prompts.push(request)
      return { accepted: true }
    },
  }
  const { routes } = makeRig({
    services: {
      subprocess: makeSubprocess({
        governance_aligned: false,
        governance: { governance_aligned: false, pending_transactions: 0, recovery_pending: false },
      }),
      sessionController: controller,
      sessions: { get: () => ({ header: { cwd: repo } }) },
    },
  })
  try {
    const res = await call(routes.get('/aoci-panel/align'), {
      method: 'POST',
      body: { repo, bin: 'aoci.exe', sessionId: 'sess-1' },
    })
    assert.equal(res.status, 200)
    const out = res.json
    assert.equal(out.started, true)
    assert.equal(out.created, false)
    assert.equal(out.sessionId, 'sess-1')
    assert.equal(created, 0)
    assert.equal(prompts.length, 1)
    assert.equal(prompts[0].sessionId, 'sess-1')
    assert.match(prompts[0].requestId, /^aoci-align-/)
    assert.equal(prompts[0].content[0].type, 'text')
    assert.ok(prompts[0].content[0].text.length > 20)
  } finally {
    rmSync(repo, { recursive: true, force: true })
  }
})

test('POST align：没有当前会话时在仓库目录新建会话并发送提示词', async () => {
  const repo = makeRepo()
  const createdWith = []
  const prompts = []
  const controller = {
    async createSession(request) {
      createdWith.push(request)
      return { agent: { id: 'new-session-2' } }
    },
    async prompt(request) {
      prompts.push(request)
      return { accepted: true }
    },
  }
  const { routes } = makeRig({
    services: {
      subprocess: makeSubprocess({ governance_aligned: false }),
      sessionController: controller,
      sessions: { get: () => undefined },
    },
  })
  try {
    const res = await call(routes.get('/aoci-panel/align'), { method: 'POST', body: { repo, bin: 'aoci.exe' } })
    assert.equal(res.status, 200)
    const out = res.json
    assert.equal(out.started, true)
    assert.equal(out.created, true)
    assert.equal(out.sessionId, 'new-session-2')
    assert.equal(createdWith.length, 1)
    assert.equal(createdWith[0].cwd, repo.replace(/\\/g, '/'))
    assert.equal(prompts.length, 1)
    assert.equal(prompts[0].sessionId, 'new-session-2')
  } finally {
    rmSync(repo, { recursive: true, force: true })
  }
})

test('POST align：宿主没有会话服务时退回可复制的提示词（needsManual）', async () => {
  const repo = makeRepo()
  const { routes } = makeRig({
    services: { subprocess: makeSubprocess({ governance_aligned: false }) },
  })
  try {
    const res = await call(routes.get('/aoci-panel/align'), { method: 'POST', body: { repo, bin: 'aoci.exe' } })
    assert.equal(res.status, 200)
    const out = res.json
    assert.equal(out.ok, false)
    assert.equal(out.started, false)
    assert.equal(out.needsManual, true)
    assert.ok(typeof out.prompt === 'string' && out.prompt.length > 20)
    assert.ok(typeof out.reason === 'string' && out.reason.length > 0)
  } finally {
    rmSync(repo, { recursive: true, force: true })
  }
})

test('POST align：CLI 未返回 JSON 时给出错误，不发起 AI 会话', async () => {
  const repo = makeRepo()
  let called = 0
  const controller = {
    async createSession() {
      called += 1
      return {}
    },
    async prompt() {
      called += 1
      return {}
    },
  }
  const { routes } = makeRig({
    services: {
      subprocess: makeSubprocess('not-json'),
      sessionController: controller,
    },
  })
  try {
    const res = await call(routes.get('/aoci-panel/align'), { method: 'POST', body: { repo, bin: 'aoci.exe' } })
    assert.equal(res.status, 200)
    const out = res.json
    assert.equal(out.ok, false)
    assert.equal(out.started, false)
    assert.ok(out.error)
    assert.equal(called, 0)
  } finally {
    rmSync(repo, { recursive: true, force: true })
  }
})

test('GET align：只接受 POST', async () => {
  const { routes } = makeRig()
  const res = await call(routes.get('/aoci-panel/align'), { method: 'GET' })
  assert.equal(res.status, 405)
})
