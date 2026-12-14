# Changelog

本文件记录用户可见的变更。版本号遵循 [SemVer](https://semver.org/lang/zh-CN/)。

## 0.13.0 — 2026-12-14

**自动对齐：项目未对齐时，点一下就让 AI 会话按 AOCI 治理流程去对齐**：

- 面板「治理状态」卡在 `governance_aligned !== true` 时多出 **「自动对齐（让 AI 执行）」** 按钮：宿主先只读跑
  `aoci check --json` 确认仍未对齐，再按治理事实选好提示词（recovery / repair / maintain / authoring），
  通过 DSH 宿主会话服务把提示词发进当前会话，或为该项目新建一个会话执行；页面只负责发起，
  真正的改写仍由 Agent 走 `aoci_maintain` / `verify` / `check` / Guide，完成后点「刷新」看结果。
- 新端点 `POST /aoci-panel/align`（body：`repo`、`bin`、`sessionId?`、`serverName?`）：已对齐直接返回
  `aligned:true`、不发会话；成功发起返回 `started:true`、`sessionId`、`created`、`kind`、`prompt` 与 `ack`；
  宿主没有会话服务（或发起失败）时退回 `needsManual:true` 并回传提示词，面板提供只读输入框 + 「复制提示词」。
- 宿主半不直接改索引：对齐永远由 Agent 按 AOCI 合同执行；全部改动只在内存与提示词层面，符合原有备份/只读边界。
- 测试：`scripts/test-host-routes.mjs` 新增 7 个用例（端点注册、已对齐不发起、沿用当前会话、按仓库新建会话、
  无会话服务退回提示词、CLI 无 JSON 报错、GET 拒绝）；`npm test` 134 项 130 pass / 4 skip / 0 fail。

## 0.12.0 — 2026-12-08

**会话面板只看当前工作区，跨工作区管理集中到设置页**：

- `AOCI` 会话页签不再提供工作区切换：自动使用**当前会话所在工作区**；该工作区没有 AOCI 时
  只显示初始化向导，不再回退到别的仓库（之前会挑一个「有索引的工作区」冒充当前项目）。
- 页签收敛为「本工作区 / 索引文件 / 批次校验 / 认知 / 绑定诊断」五项，初始化向导在未建索引时
  自动出现；宿主 `GET /aoci-panel/state` 新增 `session=1` 语义（响应带 `sessionOnly`），没有会话
  工作区时返回空快照。
- 设置页独立整页改名 **`AOCI 全工作区`**，成为唯一的多工作区入口：6 张 KPI、健康环形图、
  条目分布与覆盖率条形图、需处理清单、明细表与仓库细节，并新增**「批量初始化」**开关，可把
  未建索引的工作区一次批量装好。
- 测试：宿主新增 3 个会话语义用例（会话工作区优先 / 无会话工作区不回退 / 非会话请求仍可回退），
  客户端冒烟新增未初始化工作区断言；`npm test` 122 项 118 pass / 4 skip / 0 fail。

## 0.11.1 — 2026-12-01

修复 0.11.0 的会话面板回归：

- **整页空白**：`AociPanel` 的根节点引用了重构时已改名的 `head` 变量（未定义），
  渲染时抛 `ReferenceError`，导致「AOCI」页签内容完全空白。
- **左侧导航丢失**：`NAV` 定义存在但没有渲染，页签无法切换；现恢复
  `.aoci-shell` / `.aoci-side` / `.aoci-main` 布局与 7 个导航按钮。
- 客户端冒烟测试新增**面板根组件**用例：直接渲染 `AociPanel`，断言导航 7 项、
  切到「批次校验」「仓库详情」后内容正确，避免同类回归再次漏过。

## 0.11.0 — 2026-11-30

**页面重构**：把「八个页签挤在一行」的旧布局换成**左侧固定导航 + 顶部工具条 + 内容区**，
并用**零依赖 SVG 图表**回答「项目情况到底怎么样」。

- 新布局：`lib/client.js` 增加 `.aoci-shell / .aoci-side / .aoci-nav / .aoci-top / .aoci-content`；
  导航分组为 总览 / 仓库详情 / 索引文件 / 批次校验 / 认知 / 绑定诊断 / 初始化，仓库下拉、二进制、
  数据时间、刷新与校验固定到顶栏；会话面板与设置页看板共用同一套组件。
- 图表组件：`Donut`（工作区健康环）、`Ring`（覆盖率 / S 覆盖率环）、`Bars2`（条目分布 / 覆盖率 /
  目录分布 / 预算条）、`Sparkline`（条目增长趋势）；全部用 `--dsw-alias-*` 主题令牌，无新依赖。
- 总览页：6 张 KPI 卡 + 3 张图（工作区健康 / 认知条目分布 / 覆盖率）+ 需处理清单 + 可搜索明细表；
  点行/列展开仓库细节。
- 仓库详情页：新增「项目情况」图表行（S 覆盖率环、目录分布、预算与漂移），保留索引概览、治理状态、
  条目浏览与快捷动作。
- 测试：`scripts/test-client-cognition.mjs` 断言更新到新文案与 `.aoci-tr2` 行、导航注册与渲染分支；
  `npm test` 119 项（115 pass / 4 skip）+ 客户端冒烟通过；`node scripts/check.mjs` 通过。
- 边界：仍为只读视图；治理事实缺失时图表显示 `—` 而非 0；页面重构不改任何端点契约。

## 0.10.0 — 2026-11-30

新增 **批次预检（Preflight）**：在提交 `aoci_update_entry` 之前，把「机器知道答案、却只在提交后一次性报一条」的机械性错误提前到本地一次报全。这是 6 个工作区反馈里共同的 P0。

### 新增

- `lib/preflight.js`：确定性校验纯函数（不联网、不落盘）。覆盖 F ≤ 160 runes、R ≤ 360 runes / 8 项、
  A ≤ 400 runes / 6 项、S 双上限（按 C 档换算 rune 与 token：C1-4 40 tokens、C5-7 80、C8 140、C9 200）、
  R token 上限（C1-4 50 / C5-7 90 / C8 140 / C9 180）、compact Tag `A+B+C(数字)+[D]+E` 形态与字典字母、
  A 的 ASCII 逗号 / 分号 / 顿号切分项数、R 的 `code:` 规范身份与目标存在性 / 同名 basename 歧义、
  以及 candidate_id / source_sha256 形态与批内重复路径。
- 新 MCP 工具 **`aoci_validate_batch`**（合并进 `lib/bind/tools.js`）：传 `repo` 时读该仓库的
  `aoci.meta.txt` 与 `aoci.code.txt` 作为标签字典与受管文件集，逐条返回 finding（错误码与 CLI 同口径：
  `fras_s_too_long` / `entry_field_budget_exceeded` / `fras_tag_invalid` / `fras_relation_target_missing` …），
  并按 F/R/A/S 归并计数；只读，不会触发 maintain 或任何写操作。
- 宿主端点 `POST /aoci-panel/preflight`：同一套规则给面板用，返回 `ok / checked / counts / byField /
  findings / context / nextActions / checkedAt`。
- `AOCI` 会话面板新增**「批次校验」页签**：粘贴完整条目（每行一条）→ 选择基准仓库（可不选，只查限额）
  → 预检；结果按 级别 / 路径 / 字段 / 规则 / 说明 表格展示，顶部按字段计数，底部给下一步。
- 测试：`scripts/test-preflight.mjs` 11 个用例（限额口径、Tag、项数、R 悬空/歧义、身份形态）；
  `test/bind/tools.test.mjs` 增加 4 个工具用例（合法通过、非法 Tag 与超预算、带仓库解析 R、重复路径与哈希形态）；
  `scripts/test-host-routes.mjs` 增加端点注册、通过、带仓库失败与非法请求体 4 个用例；
  客户端冒烟增加「渲染 → 粘贴 → 预检 → 计数/上下文/下一步」与页签 / 分支断言。
- 文档：README 增加「批次校验（Preflight）」章节、功能表行、端点与架构 / 测试说明；描述与 locale 同步。

### 边界

- 预检**只读**：不写索引、不碰 Baseline、不调用 aoci 维护命令；它不能替代 `aoci_update_entry` 的服务端校验，
  只是把「能本地算出来的确定性错误」提前报全。
- Tag 字典与受管集合来自所选仓库当前磁盘内容；仓库刚被其他会话改动时，请先刷新再预检。

## 0.9.0 — 2026-11-08

新增设置页的 **`AOCI 看板`**（`settings.section`）：把「所有工作区的索引健康度」做成一整页可视化看板。

### 新增

- 注册 `settings.section`（`id: aoci-viz`, `order: 41`），在「设置」里得到独立一页，与 `AOCI` 会话标签并存：
  会话标签服务当前项目，看板服务跨工作区。
- `AOCI` 会话面板新增「看板」页签（列表首位），复用同一个 `WorkspaceDashboard` 组件，
  数据与交互和设置页 `AOCI 看板` 完全一致；客户端冒烟测试同时校验页签注册与渲染分支。
- 看板内容：5 个 KPI（已建索引 / 已对齐 / 认知条目 / 索引预算 / MCP 绑定）、状态分布条（已对齐 / 需处理 /
  未建索引）、条目分布 Top 10、需处理清单（点击跳仓库）、可搜索明细表（状态 / 条目 / 覆盖 / S / 最后校验），
  点行在右下展开仓库细节（覆盖、带 S 约束、约束缺口、预算、治理结论、增长曲线、目录分布前 6、最近校验）。
- 新端点 `GET /aoci-panel/dashboard`：复用多工作区取数与缓存，返回看板模型。
- `lib/viz.js`：看板聚合纯函数（状态判定优先级、覆盖率 / 预算 / S 汇总、排序、Top 10、需处理清单），
  可单独单测；`null` 语义与其它视图一致——没有治理快照时显示 `—`，不写成 `0`/`false`。
- 测试：`scripts/test-viz.mjs` 8 个用例；`test-host-routes.mjs` 增加看板端点与空态断言；
  客户端冒烟增加「载入 → KPI/分布/明细 → 点行看细节 → 搜索空态」。
- 文档：README 增加「工作区总览看板（设置页）」章节与架构 / 测试 / 限制说明；locale 描述同步。

### 边界

- 看板**只读**：不写索引、不触发 verify / maintain，也不改变缓存策略；点「刷新」只是重算一次。
- 设置页由宿主半注册，升级后必须**重启 DSH** 才会出现；会话内的 `AOCI` 标签仍保存即热更。

## 0.8.0 — 2026-11-02

认知视图重做：从「罗列索引事实」改成回答三个问题——项目怎么演进的、AI 做了什么、AOCI 到底是什么。

### 新增

- 「认知」标签改为 5 个子标签：**概览 / 演进 / AI 行动 / 读懂 AOCI / 档案**，首屏一句话结论 + 5 张价值卡 + 最近一次索引更新。
- 演进：条目数柱状图（`git log -p -- aoci.code.txt` 最近 60 次提交，由增删差额反推每次提交后的条目数）、
  目录结构变化表（之前 / 现在 / 变化）、逐次提交明细；无索引提交历史时自动退化为账本 `verify` 的 `entry_count` 序列。
- AI 行动：解析 `.aoci/ledger.jsonl`，统计读全量索引次数与 tokens、写入/移除条目、创作批次、治理检查与最近结果、
  来源占比（agent / human / policy）、按动作统计、最近 40 件事（中文动作名 + 详情）。
- 读懂 AOCI：术语卡（AOCI 是什么 / 三个卷 / F·R·A·S / 标签怎么读 / aligned·漂移·基线）+ 一条真实条目的标签解码 +
  仓库自己的标签字典（`aoci.meta.txt` 分组 chips）+ 写作规则（根卷 Header/Meta）。
- 档案：原「变更账本 / 开发须知 / 认知地图 / 健康时间线 / 资产清单」整体收进档案，行为保留。
- `lib/cognition.js` 新增 `parseLedger` / `summarizeLedger` / `parseTagDictionary` / `decodeTag` /
  `buildSeries` / `ledgerSeries` / `diffDirs`；`parseCommitLog` 同文件先删后加合并为 `update` 并保留旧 `F`（`before`）。
- 测试：`scripts/test-cognition.mjs` 增至 15 个用例（账本聚合、标签解码、演进曲线、目录差异、真实仓库断言），
  客户端冒烟覆盖 5 个子标签 + 降级横幅。

### 修复

- **FRAS 切分吞首字符**：`' | R:'` / `' | A:'` / `' | S:'` 是 5 个字符，旧代码用 `+6`，导致 R/A/S 各少首字符
  （例如 `r` 显示成 `ode:.gitignore`、S 丢失开头一字）。`lib/cognition.js` 与 `lib/index.js` 两处同步改为 `+5`。
- 变更账本对「更新」条目补上旧 `F`，能看出这次改掉了什么；`op.after` 缺失时回退到 `op.f`。
- 宿主半与浏览器半版本错配（宿主半还是旧版、返回数据没有演进/账本字段）时给出「重启 DSH」提示，不再静默显示空表。

### 边界

- 仍然是只读视图：只解析 `aoci.*.txt`、`git log -p`、`.aoci/ledger.jsonl`、`.aoci/verify_history`，不写任何 AOCI 资产。
- `repair_required` 属于正常中间态（随后会被 `update_entry` 消化），不计入「需要注意」。

## 0.7.0 — 2026-10-28

新增「索引文件」标签页：把 `aoci.txt` / `aoci.meta.txt` / `aoci.code.txt` 纳入面板直接管控。

### 新增

- 新标签「索引文件」：三个受管资产可直接编辑、保存、从备份恢复；展示行数 / 字节 / EOL / sha256 /
  修改时间 / 历史备份与结构校验结果。
- 宿主半新增 `GET|POST /aoci-panel/assets` 与 `POST /aoci-panel/assets/restore`：名称白名单、sha256 CAS、
  LF 归一、写入前结构校验、`.aoci/<文件名>.<YYYYMMDD-HHmmss>.bak` 时间戳备份；失败不落盘。
- 新模块 `lib/assets.js`：资产规格、EOL / 行数 / SHA-256 / 备份命名与三类资产校验（口径与 `aoci verify`
  同源），纯函数、可单测。
- 测试：`scripts/test-assets.mjs` 14 个用例（合法 / 非法样例、保存前规范化、上限、真实仓库自校验）；
  客户端冒烟新增索引文件视图的读取 → 编辑 → 保存 → 切换文件 → 缺失文件路径。
- README 增补「索引文件管控」章节、端点与限制说明；`package.json` 版本与摘要同步。

### 边界

- 只覆盖三个受管文件：不改 `.aoci/baseline.json` / `ledger.jsonl` / `verify_history`；
  保存后需自行跑「校验」（`aoci verify`）或按 AOCI Guide 收尾，面板不会代改治理状态。

## 0.6.0 — 2026-10-28

把 `dsh-aoci-bind` 并入本插件：面板与 Agent 接入工具合成一个包。

### 合并

- 新增 `lib/bind/`（11 个模块，零第三方依赖，源自 dsh-aoci-bind 0.1.0）：workspace 发现、绑定诊断与修复计划、
  行级 YAML 补丁模型、备份与原子写入、aoci CLI seam、工具 schema 与摘要渲染。
- 宿主半在 `tools` 服务可用时注册 4 个工具：`aoci_bind_status` / `aoci_bind_repair` /
  `aoci_project_init` / `aoci_doctor`；工具服务缺失时只跳过注册，面板不受影响。
- 配置新增嵌套字段 `bind`（字段与 dsh-aoci-bind 一致），装载期同样严格校验；
  `bind.aociBinary` 留空时自动复用面板探测到的 aoci。
- 测试新增 58 个用例（`test/bind/*.test.mjs`），覆盖 YAML 行模型、workspace 发现、
  绑定诊断与修复计划、4 个工具与插件挂载；`npm test` 与 `npm run check` 全绿。
- README 增补「AOCI 接入工具」章节、`bind` 配置与排障条目；`package.json` 摘要与关键词同步。

### 升级

- 已单独安装 `dsh-aoci-bind` 的 profile 请先卸载再升级本插件，避免重复注册同名工具。
- 接入工具修复 / 新增的 MCP 绑定行仍需重启 DSH 才在会话工具表生效。

## 0.5.0 — 2026-10-25

安装、更新、配置与维护全面转向 DSH 官方机制；面板功能保持不变。

### 安装 / 更新

- **改用官方安装链路**：`dsh plugin --profile <p> add dsh-aoci-panel`。不再手工拷贝到
  `node_modules` 或改写 profile 的 `package.json`，因此不会与 `pnpm install`、插件市场装卸互相覆盖。
- `scripts/install.ps1` 改为薄封装：`-Mode local | registry | uninstall`，自动定位桌面版自带的
  `dsh.cmd` 与 DSH home，安装后校验 `dependencies` 与 `dsh.profile.bundles`。
- 新增 `engines.dsh >= 0.2.0-rc.1`，安装期即做 DSH 兼容性检查。
- 新增 `CHANGELOG.md`。

### 版本与更新提示

- 新增 `GET /aoci-panel/about` 与面板顶栏版本按钮：显示当前版本、安装 profile、最新版本、
  检查时间与一条可复制的更新命令。registry 查询带超时、内存缓存与静默降级；**不自动执行更新**。
- 新增 `lib/about.js`：SemVer 比较、`latest` 查询、更新命令生成、profile 解析。

### 配置

- 新增 `lib/config.js`：`binDir` / `binPath` / `cliTimeoutMs` / `cacheTtlMs` / `batchLimit` /
  `locale` / `updateCheck` / `registryUrl` / `updateCheckTimeoutMs` / `updateCheckTtlMs` / `profile`。
- 配置在装载期校验：类型、范围、URL、未知字段都会响亮失败，不再静默使用默认值。
- 去掉 `C:\aoci\bin`、120s 超时、批量上限等硬编码（改为可覆盖的默认值）。

### 插件市场

- 新增 `market/index.json` 与 `scripts/market-index.mjs`：从 npm registry 生成版本、发布时间与
  `engines.dsh`；`--check` 可校验已提交的索引。
- 新增 `Market Index` 工作流：`main` 变更、每日定时与手动触发时重新生成并发布到 GitHub Pages。
  索引地址：`https://donyue7.github.io/dsh-aoci-panel/index.json`。
- 新增显示元数据 `locale/en.json`、`locale/zh.json` 与 `icon.svg`，导出 `./locale/*.json` 与 `./icon`，
  供 DSH 插件管理器在未激活时展示标题、描述与图标。

### 维护 / CI

- 自检门改为跨平台 `scripts/check.mjs`（`scripts/check.ps1` 为薄封装），新增显示资源、图标、
  市场索引一致性检查。
- 新增 `CI` 工作流：push / PR 在 Windows 与 Ubuntu 上跑自检门、单元测试与市场校验；
  Windows 额外验证 pwsh 入口。
- `Publish Package` 工作流新增：tag 必须等于 `v<package.json version>`，发布前必须通过自检门、
  单元测试与市场索引校验。
- 新增 `scripts/test-host.mjs`：配置校验、版本比较、更新检查（缓存/并发/降级）、市场索引校验。
- `scripts/test-cognition.mjs` 默认以本仓库为真实样本（`TEST_REPO` 可覆盖），CI 无需外部 checkout。

### 文档

- README 重写「快速开始 / 安装 / 配置 / 更新 / 插件市场 / 开发 / 自检门 / 已知限制 / 故障排查」，
  删除手工拷贝与 `-Mode copy` 的过时说明。

## 0.4.2 — 2026-10-20

- 修复：`bin` 未选择时回退到最新 aoci 二进制，避免治理指标整体降级。

## 0.4.1 — 2026-10-20

- 修复：缺少治理快照时显式降级，不再把未知写成 `0` / `false`。

## 0.4.0 — 2026-10-20

- 新增认知视图：价值卡、变更账本、开发须知、认知地图、健康时间线与资产清单。
- 发布清单改为目录形式（`lib/`），避免新增模块漏发布。

## 0.3.0 — 2026-10-18

- 新增多工作区总览、MCP 绑定诊断、快捷动作与提示词、批量 AOCI 初始化。

## 0.2.0 — 2026-09-23

- 新增安装向导与引导卡片：在面板内为未初始化仓库构建 AOCI 并接入 DSH。

## 0.1.1 — 2026-09-23

- 验证 npm 受信发布（OIDC）流水线。

## 0.1.0 — 2026-09-21

- 首个版本：会话视图中的 AOCI 认知面板（单仓库索引、治理状态、条目浏览）。
