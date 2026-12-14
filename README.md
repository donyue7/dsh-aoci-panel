<div align="center">

<img src="icon.svg" width="96" height="96" alt="AOCI" />

# dsh-aoci-panel

**Bring AOCI cognition into DeepSeek Harness: see the workspace index, governance status, cognition views and batch preflight right inside a session — and auto-align an unaligned project with one click.**

**给 DeepSeek Harness 加上 AOCI 认知面板：在会话里看工作区索引、治理状态、认知视图与批次校验；项目未对齐时，一键让 AI 自动对齐。**

[![npm version](https://img.shields.io/npm/v/dsh-aoci-panel)](https://www.npmjs.com/package/dsh-aoci-panel)
[![npm downloads](https://img.shields.io/npm/dm/dsh-aoci-panel)](https://www.npmjs.com/package/dsh-aoci-panel)
[![node](https://img.shields.io/badge/node-%3E%3D20-339933)](package.json)
[![dsh](https://img.shields.io/badge/dsh-%3E%3D0.2.0--rc.1-4c7dff)](package.json)
[![license](https://img.shields.io/badge/license-MIT-green)](LICENSE)
[![issues](https://img.shields.io/github/issues/donyue7/dsh-aoci-panel)](https://github.com/donyue7/dsh-aoci-panel/issues)

[English](#english) | [简体中文](#快速开始)

</div>

## Features 特色

- 🧭 **Workspace-scoped panel** — the `AOCI` tab in the conversation view follows the current session's workspace: index overview, governance status, entry browser and binding diagnostics; no workspace switcher, and an unindexed workspace only shows the guided install wizard.  
  🧭 **工作区面板** — 会话视图顶部的 `AOCI` 标签只服务当前会话所在工作区：索引概览、治理状态、条目浏览与绑定诊断；未建索引时只显示引导式初始化，不会切到别的仓库。
- 🩺 **Governance at a glance** — alignment verdict, Code drift details, budget level (`used / limit`), Scope rules, Findings and CLI channel (`subprocess → shell → shell-full`) on one card; degrades to offline read-only when no AOCI CLI is usable.  
  🩺 **治理状态** — 对齐结论、Code 漂移明细、预算水位（`used / limit`）、Scope 规则、Findings 与 CLI 通道（subprocess → shell → shell-full）一屏可见；CLI 不可用时自动降级为离线只读。
- ✨ **One-click auto-align (new in 0.13.0)** — when a project is not aligned, the governance card shows an 「自动对齐（让 AI 执行）」 button: the host runs a read-only `aoci check` first, picks the right prompt (recovery / repair / maintain / authoring), and hands it to the current session or a new AI session for that repo via DSH's session service to run the AOCI workflow (`aoci_maintain` → `aoci_update_entry` → `verify` / `check` / Guide). Falls back to a copyable prompt when no session service is available.  
  ✨ **一键自动对齐（v0.13.0 新增）** — 项目未对齐时，治理状态卡出现「自动对齐（让 AI 执行）」按钮：宿主先只读确认仍未对齐，选好提示词（recovery / repair / maintain / authoring），经 DSH 会话服务交给当前会话或为该项目新开的 AI 会话，按 AOCI 治理流程执行；没有会话服务时退回提示词 + 一键复制。
- 🧠 **Cognition view** — 5 value cards + 5 subviews (overview, evolution, AI actions, read AOCI, archive) answering what AOCI knows about this repository and how it changed; all derived from existing repo artifacts, read-only.  
  🧠 **认知视图** — 5 张价值卡 + 5 个子视图（概览 / 演进 / AI 行动 / 读懂 AOCI / 档案），回答「AOCI 对这个仓库做了什么、对开发者有什么用」，全部来自仓库既有产物，只读。
- ✅ **Batch preflight** — paste candidate entries to pre-check FRAS dual limits (runes + token), tag shape, A / R item counts, dangling or ambiguous R targets and identity formats before submitting; the same rules are exposed to agents as the `aoci_validate_batch` tool.  
  ✅ **批次校验（Preflight）** — 粘贴候选条目即可本地预检 FRAS 双上限（runes + token）、Tag 形态、A / R 项数、R 目标悬空 / 同名歧义与身份形态；同一套规则也以 `aoci_validate_batch` 工具暴露给 Agent。
- 🗂️ **Index asset control** — edit `aoci.txt` / `aoci.meta.txt` / `aoci.code.txt` visually with structural validation on read, sha256 CAS on save and timestamped `.aoci/` backups, one-click restore; only these three managed assets are writable.  
  🗂️ **索引文件管控** — 可视化编辑 `aoci.txt` / `aoci.meta.txt` / `aoci.code.txt`，读取即校验，保存走 sha256 CAS + `.aoci/` 时间戳备份，可一键从备份恢复；只允许这三个受管资产。
- 📊 **All-workspaces management** — a dedicated page `AOCI 全工作区` in Settings: 6 KPIs, workspace health donut, entry distribution and coverage bars, searchable table and batch initialization; zero-dependency SVG charts, empty values shown as `—` rather than 0.  
  📊 **全工作区管理** — 设置页独立一页 `AOCI 全工作区`：6 张 KPI、工作区健康环形图、条目分布与覆盖率条形图、可搜索明细表与批量初始化；零依赖 SVG 图表，空值显示 `—` 不写 0。
- 🔌 **Binding diagnostics & agent tools** — inspect and repair a repo's MCP `serverName` / `mcp__<serverName>__` namespace (with backup before writing), plus 4 agent tools: `aoci_bind_status`, `aoci_bind_repair`, `aoci_project_init`, `aoci_doctor`.  
  🔌 **绑定诊断与接入工具** — 查看 / 修复仓库绑定的 MCP `serverName` 与 `mcp__<serverName>__` 命名空间（写前备份），并提供 `aoci_bind_status` / `aoci_bind_repair` / `aoci_project_init` / `aoci_doctor` 四个 Agent 工具。
- 🚀 **Guided setup** — detects environment and AOCI CLI, initializes and scans the index, patches the profile's `cordis.patch.yml` (timestamped backup, collision-safe line id and serverName); single-repo wizard and batch initialization.  
  🚀 **引导式安装** — 探测环境与 aoci CLI，初始化并扫描索引、写入 / 修补 profile 的 `cordis.patch.yml`（时间戳备份，防行 id / serverName 冲突）；支持单仓库向导与批量初始化。
- 🎨 **Native DSH integration** — host half is a plain Cordis plugin, browser half is a dependency-free React factory; `client.js` hot-reloads on save, `index.js` takes effect after a DSH restart; the toolbar shows the plugin version with a copyable update command.  
  🎨 **DSH 原生集成** — 宿主半是普通 Cordis 插件，浏览器半是零依赖 React 工厂；`client.js` 保存即热更，`index.js` 修改后重启 DSH 生效；顶栏显示版本与可复制的更新命令。

## English

dsh-aoci-panel is a plugin for [DeepSeek Harness](https://github.com/deepseek-ai) (DSH). It adds an **`AOCI`** tab to the conversation view (scoped to the current session's workspace) and an **AOCI All Workspaces** page to Settings. Everything is derived from the repository's existing AOCI artifacts — `aoci.txt`, `aoci.meta.txt`, `aoci.code.txt`, `.aoci/` and the AOCI CLI (`status` / `check` / `verify` / `guide`) — and stays read-only unless you explicitly trigger a write action.

**New in 0.13.0:** when a project's governance is not aligned, the governance card shows **Auto-align (let AI run it)**. The host confirms the state with a read-only `aoci check`, picks the right prompt for the status (recovery / repair / maintain / authoring), and posts it into the current session or a newly created session for that repo through DSH's session service, so the AI runs the AOCI governance workflow (`aoci_maintain` → `aoci_update_entry` → `verify` / `check` / Guide). If no session service is available, the panel offers a copyable prompt instead.

### Install

```powershell
dsh plugin --profile desktop add dsh-aoci-panel
```

Restart DSH, then open the `AOCI` tab in any conversation. Requirements: Windows desktop DSH ≥ 0.2.0-rc.1, Node ≥ 20; the AOCI CLI is required for governance facts and write flows and the panel degrades to offline read-only without it.

Chinese documentation continues below with the full feature reference, configuration, architecture and troubleshooting.

## 快速开始

```powershell
# 从 npm 安装到默认 desktop profile（推荐）
dsh plugin --profile desktop add dsh-aoci-panel

# 开发本仓库：把当前目录链接进 profile（改完保存即生效，宿主半仍需重启）
dsh plugin --profile desktop add C:\Users\me\Desktop\dsh-aoci-panel
```

装完**重启 DSH**，打开任意会话顶部的 `AOCI` 标签。卸载：

```powershell
dsh plugin --profile desktop remove dsh-aoci-panel
```

> 桌面版默认不把 `dsh` 加进 PATH。可在桌面版「设置 → 通用 → Manage dsh Command…」安装命令行，
> 或直接用 `scripts/install.ps1`（它会自动找到桌面版自带的 CLI）。

## 功能

| 标签 | 内容 |
| --- | --- |
| 本工作区 | 只服务当前会话所在工作区：索引概览（项目、布局、条目数、各卷、composite_identity、基线、最近 verify、待处理报告、最近操作）、治理状态（对齐结论、漂移明细、预算水位、Scope 规则、Findings、CLI 通道）、条目浏览（按路径 / 标签 / F 搜索，展开完整 `F / R / A / S`，标签按元卷词典解义）；该工作区没有 AOCI 时只显示初始化向导，**不提供工作区切换** |
| 绑定诊断 | 该仓库绑定的 MCP `serverName` 与工具命名空间（`mcp__<serverName>__`）；检测 serverName 冲突、未绑定、绑错仓库（`--repo` 不一致）、旧二进制（rc 版本落后）；一键「修复绑定」归一 command / `--repo`（写前备份，保留行 id 与 serverName）；给出可直接粘贴的 Agent 提示词（bootstrap / 绑定自检） |
| 索引文件 | `aoci.txt` / `aoci.meta.txt` / `aoci.code.txt` 的可视化编辑：读取即做结构校验（首行、Format-Version、code 卷 / 字典、条目解析与重复 id、单文件 200 KiB 上限），保存前用 sha256 做 CAS（文件被别处改过就拒绝）+ 自动备份到 `.aoci/<文件名>.<时间戳>.bak`，可一键从备份恢复；只允许这三个受管资产，其余 AOCI 资产仍由 CLI / MCP 维护 |
| 接入工具 | 合并自 `dsh-aoci-bind` 的 4 个 Agent 工具：`aoci_bind_status` / `aoci_bind_repair` / `aoci_project_init` / `aoci_doctor` —— 让 Agent 自己发现未绑定工作区、诊断与修复 MCP 绑定、初始化并体检（见「AOCI 接入工具」） |
| 批次校验 | 提交候选批次前的本地预检（Preflight）：粘贴 `aoci_maintain` 给的完整条目，一次看清 FRAS 双上限（runes + token，按 C 档换算）、Tag 形态、A / R 项数、R 目标是否悬空或 basename 歧义、candidate_id / source_sha256 形态；可选基准仓库以使用真实字典与受管文件集。只读，不写索引（同一套规则也以 MCP 工具 `aoci_validate_batch` 暴露给 Agent） |
| 自动对齐 | 项目未对齐时，治理状态卡出现 **「自动对齐（让 AI 执行）」** 按钮：宿主只读确认仍未对齐 → 选好对齐提示词（recovery / repair / maintain / authoring）→ 交给当前会话或为该项目新开会话里的 AI 按 AOCI 治理流程执行（`aoci_maintain` / `verify` / `check` / Guide）；完成后点「刷新」查看结果。宿主没有会话服务时退回只读提示词 + 一键复制 |
| 初始化 | 当前工作区未建索引时自动出现的安装向导（单仓库）；**批量初始化**在设置页 `AOCI 全工作区` |
| 认知 | 回答「AOCI 对这个仓库做了什么、对开发者有什么用」：5 张价值卡（记忆覆盖 / 约束缺口 / 索引预算 / 治理状态 / 最近认知更新）+ 5 个子视图（变更账本 / 开发须知 / 认知地图 / 健康时间线 / 资产清单），全部来自仓库内既有产物，只读 |
| 引导 | 顶部「引导」按钮：AOCI 概念、生命周期、面板区块说明、常用 CLI 命令速查 |
| 全工作区管理 | 设置里的独立页 `AOCI 全工作区`（`settings.section`，order 41）：**唯一的多工作区入口** —— 6 张 KPI、工作区健康环形图、条目分布与覆盖率条形图、需处理清单、可搜索明细表、仓库细节图；顶部「批量初始化」可把未建索引的工作区一次批量装好。整页只读（批量初始化除外） |

顶部工具条提供：**当前工作区标题与路径**、**aoci 二进制切换**（自动探测目录下所有 `aoci*.exe` 并按
rc 版本降序）、**数据时间**、**刷新**、**校验**（真实执行一次 `aoci verify`）。
会话面板**没有工作区切换**：它只跟随当前会话所在工作区；跨工作区总览、明细与批量初始化都在设置页的
`AOCI 全工作区`（设置 → 插件/扩展 → `AOCI 全工作区`）。

## 认知视图（AOCI 对项目做了什么）

「认知」标签面向**接手项目的开发者**，把 AOCI 从「一堆条目」变成三个能直接回答的问题：
**这个仓库被记住了什么、它是怎么长成现在这样的、AI 到底对它做了什么。**

首屏是一句话结论 + 5 张价值卡 + 最近一次索引更新；上层再用 5 个子标签分场景展开。

| 子标签 | 数据来源 | 回答什么 |
| --- | --- | --- |
| 概览 | 治理快照 + `aoci.code.txt` + 账本摘要 | 一句话结论、5 张价值卡（记忆覆盖 / 约束缺口 / 索引预算 / 治理状态 / 最近认知更新）、最近一次索引更新（含每条 `before → after`）、需要注意的事件 |
| 演进 | `git log -p -- aoci.code.txt`（最近 60 次索引提交） | 条目数柱状图（每次索引提交后是多少条）、目录结构变化（哪个目录在长、哪个在缩）、逐次提交明细；条目减少会说明「可能是合并重复」，不武断当退步 |
| AI 行动 | `.aoci/ledger.jsonl` | 读过几次全量索引、花掉多少 tokens、写入/移除多少条目、领取多少次创作批次、治理检查次数与最近结果、谁在动这个索引（agent / human / policy）、按动作统计与最近 40 件事 |
| 读懂 AOCI | 术语 + 仓库自己的 `aoci.meta.txt` 字典 | AOCI 是什么、三个卷各管什么、F/R/A/S 各是什么、标签 `A+B+C+[D]+E` 怎么读、aligned / 漂移 / 基线是什么；最后拿一条真实条目做标签解码 |
| 档案 | 原来的 5 个子视图 | 变更账本 / 开发须知 / 认知地图 / 健康时间线 / 资产清单，内容与行为原样保留 |

**为什么这样分层**：`git log` 只能说明「索引文件被改了几次」，`.aoci/ledger.jsonl` 才是「AI 真做了哪些读写」的机器记录；两者结合才能同时回答「项目的认知演进」与「AI 的实际行动」。仓库没有索引提交历史时，演进曲线自动退化为账本里 `verify` 事件的 `entry_count` 序列，而不是显示空白。

**标签解码口径**：真实仓库里绝大多数标签是 4 位（`A+B+C+E`），第 4 位是规模档（L/M/S/T），不是重要度；只有 5 位标签才带 `D`。面板按长度分派位次，绝不把规模读成重要度。标签含义一律取自被查看仓库自己的 `aoci.meta.txt`，面板不内置词表，避免与仓库契约漂移。

对应只读端点 `GET /aoci-panel/cognition?repo=<路径>&bin=<aoci 可执行文件>`；解析与聚合在
`lib/cognition.js`（纯 Node，不调用 aoci CLI、不写文件）。它与其他端点保持同样的只读边界：
不修改 `aoci.txt` / `.aoci` 正式资产，`git log`、`ledger.jsonl` 与 `verify_history` 都只是读取。

**降级语义**：`bin` 是可选参数。不传 `bin`、或本机 aoci 二进制不可用时，端点会返回
`degraded: true` + `reason`，且 `metrics.governanceAvailable = false`——凡是只能由治理快照得出的
指标（`sourceCount` / `coveragePct` / `budget*` / `aligned` / `driftCount` / `scope*`）一律为 `null`，
**不会写成 0 或 false**，避免消费者把「没查到」误读成「0 源、未对齐」。由索引文本本身可得的数字
（`entryCount` / `sEntries` / `sPresent` / `sPct`）与账本、约束、地图、资产视图照常可用。

**版本错配**：宿主半（`lib/index.js` + `lib/cognition.js`，需重启 DSH 才换新）与浏览器半（`lib/client.js`，刷新即换新）
可能短暂不同版本。若返回数据里缺少 `evolution` / `agent`，面板会明确提示「宿主半还是旧版，请重启 DSH」，
而不是把演进与账本画成空表。

## 索引文件管控

「索引文件」标签把 AOCI 的三个受管资产当成可直接编辑的文档来管：

- **读取**：`GET /aoci-panel/assets?repo=` 返回正文、行数、字节、EOL、sha256、修改时间、历史备份与结构校验结果；  
  校验失败不会隐藏文件，只标出原因。
- **保存**：`POST /aoci-panel/assets` 要求 `{ repo, name, content, expectedSha256 }`。宿主先做名称白名单与  
  sha256 CAS（不一致返回 `ASSET_CHANGED`，提示重新载入），再把内容归一为 LF、补齐末尾换行、跑结构校验
  （`lib/assets.js`，口径与 `aoci verify` 同源），通过后才把旧内容备份到
  `.aoci/<文件名>.<YYYYMMDD-HHmmss>.bak` 并写盘；任何一步失败都不落盘。
- **恢复**：`POST /aoci-panel/assets/restore` 只接受 `.aoci/` 下同名前缀的 `.bak`，恢复前同样做结构校验，  
  并把当前内容另存一份备份。
- **范围与边界**：只管 `aoci.txt`、`aoci.meta.txt`、`aoci.code.txt`；不改 `.aoci/baseline.json`、  
  `ledger.jsonl`、`verify_history`。保存成功后建议点顶栏「校验」（真实跑一次 `aoci verify`）让基线与内容
  重新对齐，或按 AOCI Guide 让 Agent 走 maintain 收尾——面板不会替你改治理状态。
- **校验口径**：根清单首行 / `Format-Version` / 至少一个 `kind=code` 卷；元卷首行 / `#[Tag dictionary: code]`  
  / 必需字典行；代码卷复用 `parseVolume` 逐行切 `F / R / A / S`，空卷报错、可疑标签与重复 id 给警告、
  超过 200 KiB 直接拒绝。

## 批次校验（Preflight）

`AOCI` 面板的**「批次校验」页签**，以及 MCP 工具 **`aoci_validate_batch`**，解决同一个问题：
`aoci_update_entry` 只在提交后报错，而且一次只报一类，整批被拒后又要重抄 `candidate_id` / `source_sha256`。
预检把这些**能本地算出来的确定性错误**提前一次报全。

- **输入**：每行一条完整条目 `<path>[<tag>]: F:… | R:… | A:… | S:…`（行首 `#` 当注释）。
- **可选基准仓库**：选中后读该仓库的 `aoci.meta.txt`（标签字典）与 `aoci.code.txt`（受管对象集），  
  从而校验 Tag 字母、`R` 的 `code:` 目标是否存在、以及 basename 重名歧义；不选则只校验限额与 Tag 语法。
- **校验项**：F ≤ 160 runes；R ≤ 360 runes / 8 项；A ≤ 400 runes / 6 项；S 的 rune 与 token 双上限按 C 档  
  （C1-4 40 tokens / C5-7 80 / C8 140 / C9 200）；R 的 token 上限（C1-4 50 / C5-7 90 / C8 140 / C9 180）；
  Tag 必须是 compact `A+B+C(数字)+[D]+E`；A 按 ASCII 逗号 / 分号 / 顿号切分；批内重复路径；
  `candidate_id` / `source_sha256` 必须是 64 位十六进制。
- **输出**：`ok / checked / counts{errors,warnings} / byField / findings[] / context / nextActions / checkedAt`；  
  面板按 级别 / 路径 / 字段 / 规则 / 说明 列表展示，并在底部给出「修正后重新预检」「原样提交该批次」的下一步。
- **只读**：不写索引、不碰 Baseline、不调用 `aoci_maintain` / `verify`；服务端 `aoci_update_entry` 仍是最终裁决。

## 自动对齐（未对齐时让 AI 执行）

治理状态卡在项目 **未对齐** 时提供 **「自动对齐（让 AI 执行）」** 按钮，流程：

1. 宿主 `POST /aoci-panel/align` 先只读执行 `aoci check --json --repo <仓库>`；若已对齐直接返回，不发起任何会话。
2. 未对齐时按治理事实选择提示词类型（`recovery` / `repair` / `maintain` / `authoring`），并在补丁里找到该仓库
   AOCI 的 `serverName` 作为工具前缀（`mcp__<serverName>__`）。
3. 通过 DSH 宿主会话服务 `sessionController.prompt` 把提示词发进**当前会话**（`sessionId` 有效时），
   否则 `createSession({ cwd: 仓库 })` 新建会话再发送；返回 `started / created / sessionId / kind / prompt / ack`。
4. 对齐本身由 Agent 按 AOCI 治理合同完成（`aoci_maintain` → 逐批 `aoci_update_entry` → `verify` / `check` / Guide）；
   宿主与面板**不直接改索引或 Baseline**。完成后点右上角「刷新」看对齐结果。
5. 宿主没有会话服务（如脱离会话的纯 HTTP 环境）或发起失败时，返回 `needsManual: true` 与提示词，
   面板给出只读输入框 + 「复制提示词」，可粘贴到任意会话里让 AI 执行。

- 端点：`POST /aoci-panel/align`，body `{ repo, bin?, sessionId?, serverName? }`。
- 边界：`GET` 返回 405；未指定仓库 / 二进制、CLI 未返回 JSON 时给出可读错误，不发起会话；已对齐时不新建/不发送。
- 测试：`node --test scripts/test-host-routes.mjs`（7 个自动对齐用例）。

## 全工作区管理页（设置页 `AOCI 全工作区`）

会话里的 `AOCI` 标签只服务「当前会话所在工作区」；设置里的 **`AOCI 全工作区`** 是**唯一**的多工作区入口。
它注册在 DSH 的 `settings.section` 座位上（`id: aoci-viz`, `order: 41`），是一整页，而不是塞进某个已有面板。

会话面板（v0.12.0 起）是**左侧固定导航 + 顶部工具条 + 内容区**：导航只有「本工作区 / 索引文件 /
批次校验 / 认知 / 绑定诊断」五项，初始化向导在未建索引时自动出现；二进制选择、数据时间、刷新与校验
固定在顶栏，不再把页签和按钮挤成一行，也不会显示别的工作区的数据。

`AOCI 全工作区` 页支持**批量初始化**：顶部「批量初始化」按钮把未建索引的工作区列出来，多选后
逐仓执行 `aoci init` / `aoci scan` / 写 MCP 绑定行，失败逐个报告。

看板使用**零依赖 SVG 图表**（`lib/client.js` 内的 Donut / Ring / Bars2 / Sparkline，不引第三方库）：

- **我的索引总体健康吗**：6 张 KPI 卡 —— 工作区（已建 / 全部）、已对齐、认知条目、带 S 约束、索引预算、  
  MCP 绑定；配一张「工作区健康」环形图（已对齐 / 需处理 / 未建索引）。
- **哪些仓库拖后腿**：`认知条目分布` 条形图（Top 10）与 `覆盖率` 条形图（条目 / 受管源文件），以及  
  `需处理清单`（无治理事实 / Recovery / 待处理事务 / 漂移 / Findings，点击跳到该仓库）。
- **具体某个仓库怎么样**：明细表按「本会话 → 需处理 → 已对齐 → 未建索引」排序，支持按名称 / 路径 / 项目  
  过滤；点行展开 `仓库细节`（覆盖率环、S 覆盖率环、索引预算条、目录分布 Top 8、条目增长 Sparkline、
  最近校验），数据来自 `GET /aoci-panel/cognition`。
- **数据从哪来、新不新**：端点 `GET /aoci-panel/dashboard` 由宿主半聚合（逐工作区 `status --json` +  
  `check --json`，走多工作区同一套缓存），顶栏显示 `数据 HH:MM:SS`，`刷新` 强制重算。

**降级语义与总览一致**：没有治理快照时对齐 / 覆盖率 / 预算 / S 覆盖一律显示 `—`，绝不写成 `0` 或
`false`；聚合函数在 `lib/viz.js`（纯函数、可单测），端点异常时整页显示错误横幅而不是半张假表。

## 快捷动作与提示词

多工作区详情与单仓库页都内置快捷动作：`verify` / `check` / `status` / `doctor` / `index agent guide`
一键执行，结果给**人话摘要**（错误码解释 + 下一步），原始 JSON 可折叠查看。

按治理状态生成可复制的 Agent 提示词（均带本仓库的 `mcp__<serverName>__` 前缀与绑定自检句）：

| 状态 | 提示词要点 |
| --- | --- |
| aligned | `maintain`：收尾时 aoci_maintain 领批次 → 创作完整 F/R/A/S → aoci_update_entry 完整批次提交，remaining 非零继续，最后 verify + check |
| 索引未对齐 / 待作者化 | `authoring`：aoci_rules → aoci_overview → 按 Guide 执行 Fresh Bootstrap 直到 aligned |
| repair_required | `repair`：只修 findings 命中的 retry_scope，其余字节不变，重提同一完整批次 |
| Recovery / 待处理事务 | `recovery`：按 Guide 的 stopped 处置规则（closure / Resume / Rollback），证据不足才停下请人工裁决 |

## AOCI 接入工具（合并自 dsh-aoci-bind）

面板负责给人看，四条工具负责让 Agent 自己发现、诊断、修复并初始化绑定。v0.6.0 起内置，
不再需要单独安装 `dsh-aoci-bind`。

| 工具 | 作用 |
| --- | --- |
| `aoci_bind_status` | 逐工作区诊断绑定：`bound` / `unbound` / `wrong_repo` / `name_conflict` / `duplicate_binding` / `no_index`；只读 |
| `aoci_bind_repair` | 应用最小修复（补行 / 改 `--repo` / 改 serverName / 可选删孤儿行）：幂等、写前时间戳备份、YAML 校验失败拒绝写入 |
| `aoci_project_init` | 对无索引仓库执行 `aoci init` + `aoci scan`、注册绑定，并返回带 `mcp__<serverName>__` 前缀与 root 自检的 bootstrap 提示词 |
| `aoci_doctor` | 环境体检：CLI 可达性与版本、补丁是否合法、serverName 唯一、未绑定索引、孤儿行、workspace registry 可读性 |

- 工具与面板共用同一套配置与补丁目标；`bind.enabled=false` 整体关闭，`bind.tools=false` 只关工具（面板仍可用）。
- 每个工具返回结构化 JSON + 可读摘要；所有写入都限于 `cordis.patch.yml` 里的 MCP 绑定行，绝不改索引内容。
- 工具修复 / 新增的绑定行需要**重启 DSH** 才会出现在会话工具表里（工具不会自行重启）。
- 迁移：原来单独安装的 `dsh-aoci-bind` 可以卸载；两者同时安装会重复注册同名工具，建议只保留本插件。

## 安装 AOCI（初始化闭环）

被观察的仓库没有 AOCI 时，面板不再只是一句「未初始化」，而是一个完整的安装向导（`初始化` 标签）：

1. **环境预检**：确认仓库尚未初始化、探测 aoci 可执行文件（目录可改后重新检测；rc19+ 优先，旧 rc14 探测降级）、
   探测 DSH home（**优先 `~\.dsh-harness-next`，兼容旧 `~\.dsh`**）并列出可选补丁目标
   （home 全局补丁 / 各 profile 的 `cordis.patch.yml`），按仓库路径幂等识别既有接入。
2. **安装选项**：Locale（`zh-CN` / `en-US`）、Managed Scope（`production` / `full`）、
   其他 Agent 接入（`--agent claude/codex/cursor/opencode/qoder/all`）、生命周期 hook、
   是否执行 `aoci scan` 建基线、是否接入 DSH、补丁目标。
3. **执行**：面板原样展示将执行的命令与将追加的 YAML 后才动手 ——
   `aoci init` 生成索引骨架与 AGENTS.md 契约区块；`aoci scan` 建基线指纹；
   接入 DSH 则向选定补丁目标追加一条 `dsh-mcp-client` 行
   （行 id 与 `serverName` 自动防碰撞，跨 home/profile 补丁检测；写前做时间戳备份，
   追加前校验文件仍是合法条目列表，否则拒绝改写并把 YAML 原文交给用户手动处理）。
4. **后续引导**：重启 DSH 生效 → 在该仓库打开会话、粘贴面板给出的提示词让 Agent
   按 Guide 构建完整索引 → 回到面板查看治理状态。

**批量初始化**（`初始化` 标签下半）：勾选多个未初始化工作区 → 统一选项 → 顺序执行
init（+scan）+ DSH 接入，每个仓库独立行 id / serverName（防碰撞），单个失败不影响后续。

安装只写入目标仓库的 AOCI 资产（`aoci.txt` / `aoci.code.txt` / `aoci.meta.txt` /
`.aoci/` / `AGENTS.md` / `.gitattributes`，均由 aoci CLI 生成）与可选的 DSH 组合补丁行，
不触碰业务代码。CLI 本体从 [aoci-spec/aoci-code](https://github.com/aoci-spec/aoci-code) 获取。

## 环境要求

- **Windows 桌面版 DSH `>= 0.2.0-rc.1`**（`package.json` 的 `engines.dsh` 会在安装时校验）
- 已由 AOCI 建立认知索引的仓库（没有的话直接用面板里的安装向导）
- aoci CLI：面板的功能分两档 ——  
- **展示索引内容**：不需要 CLI（直接解析 `aoci.txt` 与各卷文件，离线可用）；
  - **治理事实 / 校验 / 安装向导**：需要本机 aoci CLI（默认探测 `C:\aoci\bin`，可在面板里改，
    也可用配置项 `binDir` / `binPath` 覆盖）。

## 安装

### 方式一：官方插件命令（推荐）

```powershell
dsh plugin --profile desktop add dsh-aoci-panel        # 从 npm 安装最新版
dsh plugin --profile desktop add dsh-aoci-panel@0.5.0  # 固定版本
dsh plugin --profile desktop add C:\path\to\repo       # 本地链接（开发用）
```

这条命令由 DSH 转发给 pnpm，在 profile 目录里完成三件事，**不需要手工拷贝或改 JSON**：

1. 写入 profile 的 `dependencies`；
2. 安装到 `profiles/<profile>/node_modules`；
3. 把 `dsh-aoci-panel` 追加进 `dsh.profile.bundles`。

`desktop` profile 由桌面应用独占管理，但 `dsh plugin --profile desktop ...` 是官方允许的入口。

### 方式二：Windows 脚本（薄封装）

`scripts/install.ps1` 只是上面命令的包装：自动定位桌面版自带的 `dsh.cmd`、探测 DSH home，
并在安装后校验 profile 清单确实登记了依赖与 bundle。

```powershell
pwsh -File scripts/install.ps1                     # 本地链接（开发）
pwsh -File scripts/install.ps1 -Mode registry      # 从 npm 安装/更新
pwsh -File scripts/install.ps1 -Mode registry -Version 0.4.2  # 回滚到指定版本
pwsh -File scripts/install.ps1 -Profile web        # 指定 profile
pwsh -File scripts/install.ps1 -Mode uninstall     # 卸载
pwsh -File scripts/install.ps1 -WhatIfOnly         # 只打印将执行的命令
```

旧参数 `-Mode link` / `-Mode copy` 都按 `local` 处理，`-Uninstall` 等价于 `-Mode uninstall`。

### 方式三：插件市场「发现」

本仓库维护一个市场索引（见「插件市场」一节）。在 DSH 中：

1. 打开 **插件** → **实验性插件** 旁的 **更多**，启用 **自定义插件市场**；
2. 进入 **发现** → **添加索引源**，填入
   `https://donyue7.github.io/dsh-aoci-panel/index.json`；
3. 找到 **AOCI 认知面板** → **安装**，确认后走的就是官方安装流程。

### 卸载

```powershell
dsh plugin --profile desktop remove dsh-aoci-panel
# 或
pwsh -File scripts/install.ps1 -Mode uninstall
```

## 配置

宿主半支持 profile 级配置。在 `$DSH_HOME/profiles/<profile>/cordis.patch.yml` 里按行 id 覆盖
（`dsh` 的组合层会把它应用在本 bundle 之后）：

```yaml
- id: dsh-aoci-panel  
  name: dsh-aoci-panel
  config:
    binDir: 'D:\aoci\bin'
    cacheTtlMs: 60000
    updateCheck: false
```

| 字段 | 默认值 | 说明 |
| --- | --- | --- |
| `binDir` | `C:\aoci\bin` | aoci 可执行文件所在目录；面板内仍可临时切换 |
| `binPath` | `''` | 直接指定可执行文件；非空时优先于 `binDir` |
| `cliTimeoutMs` | `120000` | 单次 aoci CLI 调用超时（1000–3600000） |
| `cacheTtlMs` | `0` | 快照缓存有效期；`0` = 进程内一直有效，直到显式刷新（0–86400000） |
| `batchLimit` | `20` | 批量初始化允许的仓库数上限（1–100） |
| `locale` | `zh-CN` | 安装向导默认 locale（`zh-CN` / `en-US`） |
| `updateCheck` | `true` | 是否查询 npm registry 检查插件自身新版本 |
| `registryUrl` | `https://registry.npmjs.org` | registry 地址，可指向私有镜像 |
| `updateCheckTimeoutMs` | `5000` | 更新检查超时（500–60000） |
| `updateCheckTtlMs` | `21600000` | 更新检查结果的内存缓存（0–604800000） |
| `profile` | `''` | 更新命令里的 profile；留空读 `DSH_PROFILE`，再回退 `desktop` |
| `bind` | `{}` | 合并自 dsh-aoci-bind 的接入工具配置（字段见下） |

`bind` 是唯一嵌套对象，字段沿用 `dsh-aoci-bind` 的设计：`enabled`（默认 `true`，整体开关）、
`tools`（`true`，只关工具注册）、`promptSection`（`false`，是否在系统提示词加接入段）、
`aociBinary`（留空 = 复用面板探测到的 aoci）、`home` / `profile` / `profileDir`、`legacyHome`（`auto`）、
`syncProfilePatch`（`true`）、`serverNamePrefix`（`aoci`）、`scanRoots`（默认取已注册工作区的父目录）、
`backupDir`（`<home>/aoci-bind/backups`）、`initTimeoutMs`（`180000`）、`probeTimeoutMs`（`20000`）。

配置在装载时校验：类型错误、越界、非法 URL、拼错的字段都会让本行装载失败并在日志里报错，
不会带着错误默认值继续运行。`/aoci-panel/about` 会回显实际生效的关键配置。

## 更新

面板顶栏的 **`v0.6.0`** 按钮打开「插件版本与更新」卡片：当前版本、安装 profile、
最新版本、检查时间与一条可复制的命令：

```powershell
dsh plugin --profile desktop add dsh-aoci-panel@latest
```

更新检查只读 npm registry 的 `latest` 标签，带超时与内存缓存；网络不可用时静默降级
（卡片显示原因，面板其余功能不受影响）。**面板不会自动执行更新**：改 profile 必须重启 DSH 才会装载新的宿主半。

回滚：

```powershell
dsh plugin --profile desktop add dsh-aoci-panel@0.4.2
```

## 插件市场

`market/index.json` 是 DSH 插件市场索引，由 `scripts/market-index.mjs` 从 npm registry 生成
（版本、发布时间、`engines.dsh` 都取自 registry，不手工维护）：

```powershell
npm run market                 # 重新生成 market/index.json 与 market/icons/aoci.svg
node scripts/market-index.mjs --check   # 只校验
```

GitHub Actions 的 `Market Index` 工作流会在这些时机重新生成并发布到 GitHub Pages
（`https://donyue7.github.io/dsh-aoci-panel/index.json`）：

- `main` 上 `market/`、`icon.svg` 或生成脚本变更；
- `Publish Package` 工作流成功之后（新版本刚发布时索引自动跟上）；
- 每天定时（`17 3 * * *`）与手动触发。

因此发布新版本后通常**不需要**手工改索引；本地 `npm run market` 只是让仓库里的快照与线上一致。
首次启用需在仓库 **Settings → Pages** 把 Source 设为 **GitHub Actions**。

## 数据来源与缓存语义

- **索引内容**：宿主半直接解析仓库里的 `aoci.txt` 根清单与各卷文件。**不依赖 CLI**，因此离线也能用。
- **治理事实**：调用本机 aoci CLI 的 `status --json` 与 `check --json`；快捷动作按需执行  
  `verify / check / status / doctor / index agent guide`（`--json`）。
- **会话隔离**：会话面板用 `GET /aoci-panel/state?session=1&sessionId=…`，宿主只解析该会话所在工作区  
  （响应带 `sessionOnly: true`）；没有会话工作区时返回空快照，**绝不回退到别的仓库**。
- **多工作区总览**：`GET /aoci-panel/workspaces` 逐工作区做轻量取数（manifest + `status --json`），  
  点行展开时才走单仓库深快照；CLI 不可用时自动降级为**离线只读**（`.aoci/` 基线更新时间 + ledger 尾部的
  最近 verify / check 结论），面板标注离线事实来源。
- **工作区看板**：`GET /aoci-panel/dashboard` 复用同一套多工作区取数（含同一份内存缓存），再由  
  `lib/viz.js` 把每个工作区压成一行并算 KPI / 状态分布 / Top 10 / 需处理清单；纯只读，没有新增写路径。
- **绑定诊断**：`GET /aoci-panel/binding` 行级扫描 home + 各 profile 补丁的 `dsh-mcp-client` 行；  
  `POST /aoci-panel/fix-binding` 归一 command / `--repo`（写前时间戳备份，保留行 id 与 serverName）。
- **安装向导**：`GET /aoci-panel/install` 做只读预检；`POST /aoci-panel/install` 执行安装  
  （body 带 `repos: [...]` 即批量模式；`aoci init` / `aoci scan` 走与治理事实相同的 CLI 通道；
  DSH 补丁行由宿主半经 `fs` 服务写入，home 与 profile 补丁目标都支持）。
- **接入工具**：`aoci_bind_status` / `aoci_bind_repair` / `aoci_project_init` / `aoci_doctor`  
  走 `lib/bind/`，每次调用都重新读补丁文件与 workspace registry（无缓存，手工改完补丁立即反映）；
  写入统一经过 `lib/bind/patchfiles.js`（时间戳备份 + 原子替换 + 写前写后 YAML 校验）。
- **CLI 通道**：按最小权限优先逐级回退 —— `subprocess` 直接 argv → `shell` 默认策略 → `shell` 显式放行。  
  命中的通道会被记住并显示在面板底部（`通道=…`），不会静默降级。
- **缓存**：宿主按仓库在内存里缓存快照（单仓库深快照与工作区轻量状态分开缓存）。  
  **切换标签、重开面板、重新挂载都不会重新取数**；只有「刷新」「校验」与快捷动作 verify/check
  才触发重算（安装成功也会令该仓库缓存失效）。顶部 `数据 HH:MM:SS` 标明这份快照的时间。
  默认缓存活在本进程内、DSH 重启后首次打开会重新计算；把 `cacheTtlMs` 设为正数可让它按时间自动过期。
- **体验**：搜索 / 排序、区块折叠、最近操作时间线、错误码人话解释、数据时间与 aoci 版本标注；  
  全部配色走 `--dsw-alias-*` 主题令牌，深色主题自动适配；窄屏下工具条与网格自动换行。

## 架构

```
dsh-aoci-panel
├── package.json         # main=宿主半，exports["./client"]=浏览器 bundle，dsh.client 声明
│                        # exports["./locale/*.json"] / "./icon" 供插件管理器读取显示元数据
├── cordis.patch.yml     # bundle patch 层：向宿主组合插入 dsh-aoci-panel 行
├── locale/{en,zh}.json  # meta.title / meta.description（插件管理器不激活插件也能读）
├── icon.svg             # 插件图标（≤256 KiB）
├── market/              # DSH 插件市场索引与图标（GitHub Pages 托管）
└── lib
    ├── index.js         # 宿主半：/aoci-panel/{state,cognition,entry,verify,workspaces,dashboard,binding,about,assets} 只读精确路由
    │                    #         + /aoci-panel/{install,action,fix-binding}（GET 预检 / POST 执行）
    │                    #         + /aoci-panel/assets/restore（POST 备份恢复）
    ├── config.js        # 配置默认值、规格化与校验（装载期响亮失败）
    ├── about.js         # 版本比较、registry 更新检查、更新命令生成
    ├── cognition.js     # 认知数据层：条目/约束/目录聚合、git 变更账本、verify 时间线、资产清单（纯 Node，只读）
    ├── assets.js        # 索引文件管控纯函数：名称白名单、EOL/行数/SHA-256、备份命名、三资产结构校验（可单测）
    ├── viz.js           # 设置页看板聚合纯函数：状态判定、覆盖率/预算/S 汇总、排序、Top 10、需处理清单（可单测）
    ├── preflight.js     # 批次预检纯函数：FRAS 双上限（runes/token 按 C 档）、Tag 形态、A/R 项数、R 目标存在性与 basename 歧义（可单测）
    ├── bind/            # 合并自 dsh-aoci-bind 的 AOCI 接入工具（零第三方依赖）
    │   ├── index.js     # 工具挂载入口：tools 服务可用时注册 4 个工具
    │   ├── config.js    # 工具配置默认值与规格化
    │   ├── tools.js     # 4 个工具的 schema、校验与摘要渲染
    │   ├── binding.js   # 绑定诊断与修复计划（纯函数）
    │   ├── discovery.js # workspace registry 与扫描根发现
    │   ├── patchfiles.js# 补丁读取、时间戳备份、原子写入
    │   ├── yamlpatch.js # 行级 YAML 补丁模型（只拼不重排）
    │   ├── state.js     # 每次调用重建的只读快照
    │   ├── aoci.js      # aoci CLI 子进程 seam（init / scan / version）
    │   ├── toolkit.js   # 无依赖 ToolDefinition 构造与参数校验
    │   └── prompt.js    # bootstrap 提示词
    └── client.js        # 浏览器半：window.__ModuleLoader__.load 注册 conversation.view 标签页
                         #         含本工作区页、认知视图、索引文件编辑、批次校验、绑定诊断、安装向导、
                         #         批量初始化、版本/更新与引导卡片；并注册 settings.section 的 AOCI 全工作区
```

- 宿主半是普通 Cordis 插件（`export { name, inject, apply }`），依赖 `webServer`；它只提供 JSON 端点，  
  浏览器半用同源 `fetch` 取数。
- `apply(ctx, config)` 先做配置校验，再注册路由；路由注册异常不会阻断 profile 启动。
- 浏览器半注册进 `conversation.view`（`id: aoci`, `order: 30`），所以它与「对话 / 轨迹 / 上下文」同级并列，  
  不替换任何既有 UI。
- 装载失败被 `apply` 内的 try/catch 包住：一个可选只读面板不会阻断 profile 启动。

## 开发

```powershell
pwsh -File scripts/install.ps1                 # 本地链接进 desktop profile（改完保存即生效）
node scripts/check.mjs                         # 自检门（跨平台，零依赖）
npm test                                       # 全部单元测试 + 浏览器半冒烟
pwsh -File scripts/install.ps1 -Mode registry  # 发布前用 registry 版本做一次真实安装验证
npm run market                                 # 发布后刷新市场索引
```

`npm test` 覆盖七层，全部离线、不启动 DSH：

```powershell
node --test scripts/test-cognition.mjs     # 数据层：解析器 + 指标换算 + 本仓库只读采集（TEST_REPO 可覆盖）
node --test scripts/test-host.mjs          # 宿主半：配置校验 / 版本比较 / 更新检查 / 市场索引
node --test scripts/test-assets.mjs        # 索引资产层：校验规则 / LF 归一 / 备份命名 / 本仓库三资产自校验
node --test scripts/test-viz.mjs           # 看板聚合层：状态优先级 / 空值不冒充 0 / 汇总口径 / 排序与 Top 10
node --test scripts/test-preflight.mjs     # 批次预检：FRAS 限额口径（runes + token）/ Tag / 项数 / R 悬空与歧义 / 身份形态
node --test scripts/test-host-routes.mjs   # 宿主半端点：假 ctx 装载 apply()，资产读写 / CAS / 校验拒绝 / 备份恢复 / 看板空态
node --test test/bind/*.test.mjs           # 接入工具层：绑定补丁行模型 / 发现 / 工具注册（合并自 dsh-aoci-bind）
node scripts/test-client-cognition.mjs     # 浏览器半：用微型 React 替身真实渲染 5 个子视图 + 索引文件视图 + 看板 + 批次校验
```

### 改动如何生效

这两条不是经验之谈，是在本机 DSH Desktop 0.2.1-rc.3 上对着实现核对过的：

| 改哪里 | 生效方式 | 依据 |
| --- | --- | --- |
| `lib/client.js`（浏览器半） | **保存即生效**。`client-hmr` 行恒常挂载，其 node 半侧按 `pollIntervalMs = 500` 轮询每个已组装 bundle 的产物文件；文件一变即 `rebuilt()` → `/plugins/events` SSE → 页面**原地替换**该插件（React 状态丢失，会话与连接保留），不需要刷新页面、不需要重启 DSH | `dsh-web-app/cordis.patch.yml` 的 `client-hmr` 行；`dsh-client-hmr` README 与实现 |
| `lib/index.js`（宿主半） | **必须重启 DSH**。桌面宿主是 `utilityProcess.fork(host-process-entry.js, [], …)`，未传 `execArgv`，因此没有 `--expose-internals`；而 `cordis-plugin-hmr` 的服务构造要求它（`requireInternal` 里直接检查 `process.execArgv`），`dsh-base` 也把 `hmr` 行默认写成 `disabled: true`。宿主一旦退出，应用只提示“restart the application to reconnect”，不会自动拉起 | `resources/app/lib/main.js`、`dsh-base/cordis.patch.yml`、`cordis-plugin-hmr/src/index.ts` |

由此推出一条开发约定：**展示与解析逻辑尽量留在 `lib/client.js` 里迭代**（零重启），宿主半的改动攒起来、过一次自检门再重启。

### 自检门查什么

`node scripts/check.mjs` 只用 Node 内置模块，不需要 aoci CLI；`scripts/check.ps1` 只是它的 pwsh 薄封装。
CI（`.github/workflows/ci.yml`）在 Windows 与 Ubuntu 上都会跑。

1. `package.json` 的宿主半 / 浏览器半 / 补丁层 / 显示资源 / `engines.dsh` 声明齐全
2. `files` 清单列出的路径都真实存在（支持目录与 `*` / `**`）
3. `main`、`exports`、`dsh.bundle.patch` 都落在交付内容里
4. JS 里的相对 import 都落在交付内容里
5. `cordis.patch.yml` 的 id/name 等于包名
6. `locale/*.json` 都有非空 `meta.title` / `meta.description`，且必须有 `en.json`
7. 图标存在、格式可识别、不超过 256 KiB
8. 交付文件是 LF 行尾（`.gitattributes` 强制 LF；CRLF 会让 AOCI 基线整树 Stale）
9. `node --check` 语法
10. `market/index.json` 与当前版本一致（缺失或落后时 WARN）
11. 受管文件相对 `.aoci/baseline.json` 的漂移（默认 WARN，`--require-aoci-aligned` 时 FAIL，适合提交前跑）

第 3、4 项是这份脚本存在的理由：`files` 与安装脚本曾经各写一份清单，而漏项的后果是**发布出去的包缺文件**。
第 6、7 项对应 DSH 插件管理器：它不激活插件也要读标题、描述与图标。

## 已知限制

- **Windows 桌面版专属**：路径探测、安装脚本与文档都按 Windows 桌面版设计；未验证 macOS / Linux。
- **写路径只有三类**：安装向导（aoci init/scan 产物与可选 DSH 补丁行）、修复绑定（补丁行归一）、  
  索引文件保存/恢复（三个受管索引 + `.aoci/` 时间戳备份，见「索引文件管控」）。除此之外面板只读：
  不写业务文件、不改 `.aoci/baseline.json`；「校验 / 快捷动作 verify」会让 aoci 自己追加
  `.aoci/verify_history` 审计记录（该目录已被 `.aoci/.gitignore` 忽略）。
- DSH 补丁行追加/归一后需**重启 DSH** 才生效（组合在启动时装配）；面板各处会提醒。**面板绝不自行重启 DSH。**  
  设置页的 `AOCI 全工作区` 由宿主半注册（`settings.section`），装新版本后同样要重启才会出现在设置里；
  会话内的 `AOCI` 标签属于浏览器半，保存即热更。
- 「修复绑定」只归一同一补丁文件里 `--repo` 指向该仓库的行的 command / `--repo`；  
  serverName 冲突的**改名**不自动做（会改变会话里的工具命名空间），需人工裁决。
- 多工作区总览按工作区逐个调 CLI（轻量 `status --json`），工作区很多时首屏会慢一些；  
  面板端有防抖（切换仓库不重复取数）与失败重试（「刷新」按钮），CLI 不可用时自动降级离线只读。
- 面板是宿主进程内的会话期缓存；重启后首屏需要重新取数（可用 `cacheTtlMs` 让它按时间过期）。
- **桌面版宿主半没有模块热重载**：`lib/index.js` 的改动必须重启 DSH（原因见「开发」一节）。
- 本地链接安装（`dsh plugin add <目录>`）是开发便利：`pnpm install`、插件市场装卸等操作可能把它换回  
  真实目录，重跑一次 `dsh plugin add <目录>` 即可。正式使用请安装 registry 版本。
- 更新检查依赖 npm registry 可达；企业镜像或离线环境可用 `registryUrl` / `updateCheck` 调整。
- **接入工具依赖宿主 `tools` 服务**：Web 宿主默认具备；没有该服务时四条工具不注册，面板其余部分照常工作。  
  工具修复 / 新增的 MCP 绑定行仍需重启 DSH 才在会话工具表出现。

## 故障排查

| 现象 | 排查 |
| --- | --- |
| 标签栏没有 `AOCI` | 先 `dsh plugin --profile desktop list` 确认已安装；profile 的 `dsh.profile.bundles` 是否含 `dsh-aoci-panel`；是否重启过 DSH；DSH 日志中搜 `dsh-aoci-panel` |
| 顶栏版本按钮显示「检查更新失败」 | registry 不可达或代理未配置；用 `registryUrl` 指向镜像，或 `updateCheck: false` 关闭检查（不影响面板使用） |
| 执行更新命令后版本没变 | 更新改的是 profile 依赖，必须重启 DSH；确认命令里的 `--profile` 与当前运行的一致（版本卡片会显示） |
| 卡片显示「未取得治理事实」 | 看卡片底部 `CLI:` 行的 `通道=` 与 `尝试=` 列表，以及下方的错误详情；CLI 全不可用时面板自动降级为离线只读（基线 + ledger） |
| 治理数字可疑（业务源文件 = 0） | 典型沙箱拦截迹象：CLI 被围栏后无法枚举业务源清单，请以终端里手跑的 `aoci verify` 为准 |
| 会话里拿不到某仓库的 aoci 工具 | 打开「绑定诊断」标签：看是否未绑定 / serverName 冲突 / 绑错仓库，按卡片给的修复动作处理；重启 DSH 后生效 |
| 会话拿到了**别的仓库**的 aoci 工具 | 用绑定诊断里的「绑定自检」提示词核对 `runtime_repository_root`；多仓库并存时认准各自行的 `mcp__<serverName>__` 前缀，别用通用 `mcp__aoci__*` |
| 保存索引文件被拒绝（`ASSET_CHANGED`） | 文件已被 aoci 或编辑器改过：点「重新载入」拿最新 sha 再保存；也可到 `.aoci/` 下用时间戳备份手工比对 |
| 索引文件保存后治理仍报 drift | 面板只写文件、不改基线：点顶栏「校验」跑一次 `aoci verify`，或按 AOCI Guide 让 Agent 走 maintain 收尾 |
| 顶部仓库下拉是空的 | 该 DSH 实例还没有注册过工作区 |
| 安装向导提示未探测到 aoci CLI | 确认本机有 aoci 可执行文件（官方仓库 [aoci-spec/aoci-code](https://github.com/aoci-spec/aoci-code)），或在向导里改「aoci 可执行目录」后重新检测 |
| DSH 接入后工具没出现 | 确认重启过 DSH；用绑定诊断查行 id / `serverName` 是否与其他行重复；DSH 日志中搜 `dsh-mcp-client` |
| 批量初始化某个仓库失败 | 看批量结果里该行的错误信息（单个失败不影响后续）；常见原因是目标仓库已有 aoci.txt 或 aoci init 退出码非 0 |
| 会话里没有 `aoci_bind_status` 等接入工具 | 确认 DSH 版本带 `tools` 服务并已重启；`绑定诊断` 标签能出数据说明补丁本身可读；再用 `aoci_doctor` 查 CLI 与 YAML 合法性 |
| 接入工具写补丁失败 | 看返回的 `errors`（多为 YAML 不合法或目标目录不可写）；备份在 `bind.backupDir`；YAML 校验失败时工具不会写入 |

## 许可证

[MIT](LICENSE)
