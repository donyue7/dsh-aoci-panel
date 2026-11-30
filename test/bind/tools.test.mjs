import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { apply } from '../../lib/bind/index.js';
import { boundPatch, fakeHost, makeRepo, makeTemp, readText, writeRegistry } from './helpers.mjs';

/** Mount the plugin on a fake Host and index its tools by name. */
async function mount() {
  const home = await makeTemp();
  const repos = path.join(home, 'repos');
  const gys = await makeRepo(repos, 'Gys');
  const store = await makeRepo(repos, 'StoreProject');
  await writeRegistry(home, [
    { id: 'w1', path: gys, title: 'Gys' },
    { id: 'w2', path: store, title: 'StoreProject' },
  ]);
  const patch = path.join(home, 'cordis.patch.yml');
  await fs.writeFile(patch, boundPatch({ repo: gys }), 'utf8');
  const host = fakeHost();
  apply(host.ctx, { home, profile: 'desktop', legacyHome: 'off', aociBinary: path.join(home, 'no-such-aoci.exe') });
  const tools = new Map(host.tools.map((tool) => [tool.name, tool]));
  return { home, gys, store, patch, tools };
}

const tool = (store, name) => {
  const found = store.tools.get(name);
  assert.ok(found, `tool ${name} must be registered`);
  return found;
};

test('aoci_bind_status reports the unbound workspace and its fix', async () => {
  const store = await mount();
  const status = tool(store, 'aoci_bind_status');
  const value = await status.execute({}, {});
  assert.equal(value.ok, false);
  assert.equal(value.summary.workspaces, 2);
  assert.equal(value.summary.bound, 1);
  const unbound = value.workspaces.find((workspace) => workspace.state === 'unbound');
  assert.equal(unbound.title, 'StoreProject');
  assert.match(unbound.fix, /aoci-storeproject/);
  const rendered = status.output.render({}, value);
  assert.equal(rendered[0].type, 'text');
  assert.match(rendered[0].text, /StoreProject/);
});

test('aoci_bind_status filters by workspace substring', async () => {
  const store = await mount();
  const value = await tool(store, 'aoci_bind_status').execute({ workspace: 'store' }, {});
  assert.equal(value.workspaces.length, 1);
  assert.equal(value.workspaces[0].title, 'StoreProject');
});

test('aoci_bind_repair dry-run writes nothing, the real run binds, and a repeat is a no-op', async () => {
  const store = await mount();
  const repair = tool(store, 'aoci_bind_repair');
  const before = await readText(store.patch);

  const dry = await repair.execute({ dry_run: true }, {});
  assert.equal(dry.ok, true);
  assert.equal(dry.dryRun, true);
  assert.equal(dry.changes.length, 1);
  assert.equal(await readText(store.patch), before, 'dry run must not write');

  const real = await repair.execute({}, {});
  assert.equal(real.ok, true);
  assert.equal(real.changes.length, 1);
  assert.ok(real.backups.length >= 1, 'a write must leave a backup');

  const repeat = await repair.execute({}, {});
  assert.equal(repeat.ok, true);
  assert.equal(repeat.changes.length, 0);

  const status = await tool(store, 'aoci_bind_status').execute({}, {});
  assert.equal(status.ok, true);
  assert.equal(status.summary.problems, 0);
});

test('aoci_doctor fails on a missing CLI and on the unbound index', async () => {
  const store = await mount();
  const value = await tool(store, 'aoci_doctor').execute({}, {});
  assert.equal(value.ok, false);
  const cli = value.checks.find((check) => check.name === 'aoci-cli');
  assert.equal(cli.severity, 'error');
  const unbound = value.checks.find((check) => check.name === 'unbound-indexes');
  assert.equal(unbound.severity, 'error');
  assert.match(value.summary, /error/);
});

test('aoci_project_init fails cleanly when the AOCI CLI is missing', async () => {
  const store = await mount();
  const value = await tool(store, 'aoci_project_init').execute({ workspace: 'StoreProject' }, {});
  assert.equal(value.ok, false);
  assert.match(value.error, /AOCI CLI/);
  assert.equal(value.steps[0].step, 'aoci-version');
  assert.equal(value.steps[0].ok, false);
});

test('output renders are always text blocks', async () => {
  const store = await mount();
  for (const name of ['aoci_bind_status', 'aoci_doctor']) {
    const definition = tool(store, name);
    const value = await definition.execute({}, {});
    const rendered = definition.output.render({}, value);
    assert.ok(Array.isArray(rendered) && rendered.length > 0);
    assert.equal(typeof rendered[0].text, 'string');
  }
});

/** Minimal meta volume with a valid compact tag dictionary. */
const META_VOLUME = [
  '#AOCI-META-VOLUME: 1',
  '#FRAS-Discipline: 2',
  '#[Tag dictionary: code]',
  '#A Layer: C-共享基础 E-入口边界 A-应用编排 D-领域逻辑 K-算法计算 M-中间件 P-持久化 I-集成适配 R-运行基础 L-库与SDK F-声明配置 O-运维交付 T-测试验证 S-文档规范 X-开发工具 Z-其他',
  '#B Module: G-跨域通用 U-用户交互 B-核心业务 D-数据状态 I-身份权限 N-网络协议 M-消息事件 S-安全隐私 C-配置策略 O-可观测性 R-可靠性恢复 P-资源性能 W-流程调度 A-分析智能 H-硬件设备 L-本地化 V-发布构建 Q-质量保障 E-扩展插件 Z-其他',
  '#C Importance: 9-最高 8-很高 7-高 6-较高 5-中等 4-较低 3-低 2-很低 1-最低',
  '#E Scale: L-大>400 M-中200-400 S-小100-200 T-微<100',
  '',
].join('\n');

/** Write meta + code volumes so a batch can be checked against real context. */
async function writeVolumes(repo) {
  const base = repo.replaceAll('\\', '/').replace(/\/+$/, '');
  await fs.writeFile(path.join(repo, 'aoci.meta.txt'), META_VOLUME, 'utf8');
  await fs.writeFile(
    path.join(repo, 'aoci.code.txt'),
    [
      '#AOCI-CODE-VOLUME: 1',
      '',
      `===${base}===`,
      'README.md[SG5T]: F:说明 | R:- | A:- | S:-',
      `===${base}/lib===`,
      'index.js[EE8L]: F:宿主插件入口 | R:- | A:- | S:-',
      'tools.js[EE8L]: F:工具定义 | R:- | A:- | S:-',
      `===${base}/api===`,
      'index.js[EE8M]: F:接口路由 | R:- | A:- | S:-',
      '',
    ].join('\n'),
    'utf8',
  );
}

test('aoci_validate_batch passes a legal entry without a repo context', async () => {
  const store = await mount();
  const value = await tool(store, 'aoci_validate_batch').execute(
    { entries: [{ path: 'lib/index.js', entry: 'lib/index.js[EE8L]: F:宿主插件入口 | R:- | A:- | S:-' }] },
    {},
  );
  assert.equal(value.ok, true);
  assert.equal(value.checked, 1);
  assert.deepEqual(value.counts, { errors: 0, warnings: 0 });
  assert.match(value.context, /未提供 repo/);
  const rendered = tool(store, 'aoci_validate_batch').output.render({}, value);
  assert.match(rendered[0].text, /预检通过/);
});

test('aoci_validate_batch rejects a malformed tag and an over-budget S', async () => {
  const store = await mount();
  const definition = tool(store, 'aoci_validate_batch');
  const tag = await definition.execute(
    { entries: [{ path: 'lib/index.js', entry: 'lib/index.js[FQT3]: F:入口 | R:- | A:- | S:-' }] },
    {},
  );
  assert.equal(tag.ok, false);
  assert.ok(tag.findings.some((item) => item.rule_code === 'fras_tag_invalid'));

  const longS = '中'.repeat(150);
  const budget = await definition.execute(
    { entries: [{ path: 'lib/index.js', entry: `lib/index.js[EE7L]: F:入口 | R:- | A:- | S:${longS}` }] },
    {},
  );
  assert.equal(budget.ok, false);
  assert.ok(budget.findings.some((item) => item.rule_code === 'entry_field_budget_exceeded' && item.field === 'S'));
  const rendered = definition.output.render({}, budget);
  assert.match(rendered[0].text, /预检未通过/);
});

test('aoci_validate_batch resolves R targets against the repo code volume', async () => {
  const store = await mount();
  await writeVolumes(store.gys);
  const value = await tool(store, 'aoci_validate_batch').execute(
    {
      repo: store.gys,
      entries: [
        {
          path: 'lib/tools.js',
          entry: 'lib/tools.js[EE8L]: F:工具定义 | R:code:lib/index.js;code:missing.js;code:index.js | A:- | S:-',
        },
      ],
    },
    {},
  );
  assert.match(value.context, /受管对象 4 个/);
  assert.equal(value.ok, false);
  assert.ok(value.findings.some((item) => item.rule_code === 'fras_relation_target_missing'));
  assert.ok(value.findings.some((item) => item.rule_code === 'fras_relation_target_ambiguous'));
  assert.ok(!value.findings.some((item) => item.rule_code === 'fras_path_not_managed'));
});

test('aoci_validate_batch flags duplicate paths and invalid hashes', async () => {
  const store = await mount();
  const value = await tool(store, 'aoci_validate_batch').execute(
    {
      entries: [
        { path: 'lib/index.js', entry: 'lib/index.js[EE8L]: F:入口 | R:- | A:- | S:-', candidate_id: 'abc' },
        { path: 'lib/index.js', entry: 'lib/index.js[EE8L]: F:入口 | R:- | A:- | S:-', source_sha256: 'zz' },
      ],
    },
    {},
  );
  assert.equal(value.ok, false);
  assert.ok(value.findings.some((item) => item.rule_code === 'fras_duplicate_in_batch'));
  assert.ok(value.findings.some((item) => item.rule_code === 'candidate_id_invalid'));
  assert.ok(value.findings.some((item) => item.rule_code === 'source_sha256_invalid'));
  assert.equal(value.next_actions.length > 0, true);
});
