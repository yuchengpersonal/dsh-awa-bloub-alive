[English](README.md) | 简体中文

# Bloub Alive 动态桌宠

[![CI](https://github.com/yuchengpersonal/dsh-awa-bloub-alive/actions/workflows/ci.yml/badge.svg)](https://github.com/yuchengpersonal/dsh-awa-bloub-alive/actions/workflows/ci.yml)
[![npm](https://img.shields.io/npm/v/dsh-awa-bloub-alive.svg)](https://www.npmjs.com/package/dsh-awa-bloub-alive)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

一只住在 DeepSeek Harness（DSH）界面里的 Bloub 桌宠。它的神态和动作由 **真实的 Agent 事件**驱动，并由 **Bloub 官方 WebGL 2 播放器**渲染：待机时呼吸，接到任务时凑近倾听，思考时抬头，回答流式输出时跟着节奏起伏，调用工具时认真扫读，需要确认时停下来等你，完成或出错时做出对应反应。

![Flat、Plush、全息贴纸与 LED 点阵四种 Bloub 形象](docs/preview.png)

*Bloub 官方形象素材，作者 MeowSora 与贡献者（MIT）；详见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。*

默认形象是紫色**云朵**，搭配**全息贴纸**材质。完整 Web 外观目录可用：14 种造型、11 种配色、4 种材质，以及毛绒材质的互动梳毛。

> 这是一个独立的第三方插件，不是 AwAUI、meowsora/bloub 或 DeepSeek Harness 的官方包。Bloub 原始设计来自 MeowSora；官方 Web 实现由 Jérémy Perret 与 MeowSora 维护。

## 相比原插件的变化

- **彻底移除番茄钟**：计时控件、持久化、气泡与重置逻辑全部删除；迁移时清掉旧的计时存储键。
- **改用官方渲染，不再手绘近似效果**：运行时打包了 `@meowsora/bloub-core@3.0.1` 播放器，使用官方轮廓、程序化毛绒纤维、全息贴纸卷边、LED 点阵、眼部投影与动画混合，与 [bloub.meowsora.com](https://bloub.meowsora.com) 同款。
- **真实事件驱动**：不再为工作状态随机挑选动作。Host 从实时 Agent / Session 事件折叠出一份快照，再推送到页面。
- **流式文字驱动 `speak`**：回答的 `text-delta` 输入会折算成一个节奏级别，直接驱动官方 `speak` 状态。
- **更干净的交互面**：右上角独立的调色盘按钮已移除，改为**右键桌宠**打开外观面板；对话气泡贴近宠物头部。

## 怎么玩

- **拖动**：按住桌宠拖到界面内任意位置；位置按视口相对比例保存，窗口缩放或切换全屏后仍保持相对位置。
- **点击**：依次轮换官方动作（蹦跳、大笑、眨眼、点头、歪头、瞥一眼、偷看、惊讶、伸懒腰），并显示对话气泡。
- **右键桌宠**打开 Bloub 小衣橱。键盘可先 `Tab` 聚焦桌宠，再按 `Shift+F10` 或 `ContextMenu` 键；`Esc` 关闭面板并把焦点还给桌宠。
- **自动配色**：在**配色**区点选色球会进入手动配色，并在切换造型时保留这个颜色。点配色区第一个“自动配色”彩色小方块可清除手动选择、立即恢复当前造型的默认颜色，之后切换造型也会继续跟随各自默认色。
- **键盘动作**：桌宠获得焦点时，`Enter` 或空格播放下一个动作。
- **毛绒梳毛**：切到毛绒后，按住 `Alt`（macOS 为 `Option`）在表面拖动可以梳毛，按住可以压出凹陷。普通拖动移动桌宠，普通点击播放下一个动作，两者不会互相打架。

桌宠下方的胶囊是 **Agent 状态**，不是计时器；有多个 Agent 同时工作时会显示数量。

## 真实 Agent 事件到宠物状态的映射

| DSH 中的真实依据 | 宠物状态 | 官方 Bloub 表现 |
| --- | --- | --- |
| 没有活动任务 / 连接不可用 | 待命中 | `idle` + `natural` |
| `agent/status: running`、`agent/inbox/claimed`、`turn/start` | 在听 | `listen`；进入该状态时点头一次 |
| `step/start`、`reasoning-delta` | 思考中 | `think` + `natural` |
| `tool-call-delta` 构思工具调用 | 构思行动 | `think` + `firm` |
| `text-delta` 流式回答 | 输出回答 | `speak` + 由流式节奏驱动的 `level` |
| `tool/call`（Session 事件） | 使用工具 | `work` + `focus`；读文件/检索/网页时瞥一眼，协作时点头 |
| `agent/paused`（审批/用户提问） | 等你确认 | `listen` + `curious`；进入时歪头并显示短气泡 |
| `turn/end: completed` 且 Agent 回到空闲 | 完成啦 | `idle` + `smile`；大笑一次并短暂停留后回待机 |
| `tool/result: isError`、`agent/error`、`turn/end: error` | 遇到问题 | `idle` + `concern`；惊讶一次并短暂停留后恢复 |

多个活跃 Agent 会折叠成一个视图：优先展示等待用户确认的任务，其次展示正在运行中的错误，再其次展示最近有动作的 Agent，最后展示短暂停留的完成/错误结果。子 Agent 会话也会参与并被计数。

Host 监听 `agent/status`、`agent/inbox/claimed`、`agent/assistant-stream`、`agent/paused`、`agent/resumed`、`agent/error`、`agent/created`、`agent/disposed`、`session/event`、`session/disposed`。使用的持久 Session 事件包括 `turn/start`、`turn/end`、`step/start`、`tool/call`、`tool/result`。

## 安装

需要 DeepSeek Harness `^0.4.0-rc.1`。体验官方动态形象需要 WebGL 2；WebGL 不可用时仍会显示可交互的官方静态备用图。

从 npm 安装：

```sh
dsh plugin --profile <profile> add dsh-awa-bloub-alive
```

已发布包页面：[npmjs.com/package/dsh-awa-bloub-alive](https://www.npmjs.com/package/dsh-awa-bloub-alive)（`0.2.2`）。

或直接从 GitHub 安装：

```sh
dsh plugin --profile <profile> add github:yuchengpersonal/dsh-awa-bloub-alive
```

也可以在 DSH 的 **插件（Plugins）→ 添加插件（Add plugin）** 中选择本地包目录安装。把 `<profile>` 换成你的 DSH profile（桌面端通常是 `desktop`）。停用插件行或移除 bundle 即可删除桌宠。首次运行时，会把旧插件 `dsh-awa-bloub-pet:v1` 的外观与位置迁移过来，然后删除旧计时键和旧欢迎键。

## 开发

需要 Node.js 22 或更新版本和 npm。Host 半没有运行时依赖。`client.js` 是供 DSH 加载的生成产物，已提交到仓库；请修改 `src/client.js` 或 `src/menu-placement.js`，不要手改 `client.js`。

```sh
npm ci
npm run build:client
npm run check
npm test
```

构建工具（`esbuild` 与 `@meowsora/bloub-core`）是锁定在 `package-lock.json` 中的开发依赖。CI 会重新构建，如果提交的 `client.js` 与构建结果不同则失败，然后执行语法检查、测试和 `npm pack --dry-run`。首个版本从干净本地检出发布；后续版本通过 GitHub Actions 工作流并附带 npm provenance 发布。细节见 [CONTRIBUTING.md](CONTRIBUTING.md) 与 [CHANGELOG.md](CHANGELOG.md)。

## 数据与隐私

活动状态只保留在 Host 内存中。SSE 事件流只包含：状态、思考子类型、当前工具的安全名称与分类、已清洗的错误码与范围、活跃 Agent 数量，以及时序/序号字段。它**不会发送**提示词、回答文本、工具参数、工具结果或 Session ID。事件端点 `/api/awa-bloub-alive/events` 通过 DSH 已鉴权的 `connection.fetch` 注册为精确路由，只有已登录的所有者页面可以订阅。插件不发起任何外部网络请求。

浏览器只在 `localStorage` 的 `dsh-awa-bloub-alive:v1` 命名空间保存外观、位置和是否看过欢迎气泡。首次运行时，会把旧插件 `dsh-awa-bloub-pet:v1` 的外观与位置迁移过来，然后删除旧计时键和旧欢迎键。外观和位置不携带 Agent 活动状态。

## 实现说明

- `index.js` 是 Host 插件：使用纯活动追踪器折叠事件，在卸载时关闭计时器与事件流，并通过 `connection.fetch.register` 注册一个已鉴权的 SSE 路由。
- `src/client.js` 是 Web Client 源码。`scripts/build-client.mjs` 打包官方内核，并在外层包上 DSH 的 `window.__ModuleLoader__` 工厂封装。React 来自 DSH 共享模块表，不重复安装。
- 桌宠位于 `shell.overlay` 槽位。除宠物与小衣橱面板外悬浮层点击穿透；宠物本身同时是拖动表面。界面样式只使用 DSH 主题 token；宠物画面使用官方自己的配色。
- 如果 WebGL 2 不可用或上下文丢失，官方备用图会接管可交互表面（拖动、点击、键盘和右键菜单都保留）。如果某个材质加载失败，官方播放器会自动回退到 Flat，插件只打印一次诊断日志。
- 官方 Web 内核提供 14 种造型、11 种配色、4 种材质、6 种持续状态、9 种表情和 10 种动作。C#/NetWasm 的 [AwA.Bloub](https://github.com/AwAUI/AwA.Bloub) 实现作为视觉与行为参考；本插件使用官方 Web 实现渲染，两个目录中少量预设名称可能不同。

## 参考资料

- [Bloub 官方仓库](https://github.com/meowsora/bloub) · [Web 在线体验](https://bloub.meowsora.com) · [Web 官方文档](https://bloub.meowsora.com/docs/)
- [AwA.Bloub 仓库](https://github.com/AwAUI/AwA.Bloub) · [AwAUI 在线体验（NetWasm）](https://awaui.com/bloub) · [AwA.Bloub 官方文档](https://awaui.com/zh-CN/docs/bloub)
- [原 DeepSeek Harness 插件](https://github.com/xia-shang/dsh-awa-bloub-pet)

## 参与贡献、安全与许可

欢迎参与贡献；请先阅读 [CONTRIBUTING.md](CONTRIBUTING.md) 与 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。安全问题请按 [SECURITY.md](SECURITY.md) 私下报告。

本仓库自有代码采用 MIT License。打包的官方内核、备用图与预览素材及改编素材的署名见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)，完整许可证文本位于 `licenses/`。
