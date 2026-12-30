[English](README.md) | 简体中文

# Bloub Alive 动态桌宠

一只住在 DeepSeek Harness（DSH）界面里的 Bloub 桌宠。它的神态和动作由 **真实的 Agent 事件**驱动，并由 **Bloub 官方 WebGL 2 播放器**渲染：待机时呼吸，接到任务时凑近倾听，思考时抬头，回答流式输出时跟着节奏起伏，调用工具时认真扫读，需要确认时停下来等你，完成或出错时做出对应反应。

默认形象是紫色**云朵**，搭配**全息贴纸**材质。外观使用官方 Web 内核的完整目录：14 种造型、11 种配色、4 种材质，并支持毛绒材质的官方梳毛互动。

> 这是一个独立的第三方 DSH 插件，不是 AwAUI、meowsora/bloub 或 DeepSeek Harness 的官方包。Bloub 原始设计来自 MeowSora；官方 Web 实现由 Jérémy Perret 与 MeowSora 维护。详见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。

## 相比原插件的变化

- **彻底移除番茄钟**：计时控件、计时状态、计时气泡全部删除；迁移时清掉旧的计时存储键。
- **改用官方渲染，不再手绘近似效果**：运行时打包了 `@meowsora/bloub-core@3.0.1` 的 WebGL 播放器，使用官方轮廓、程序化毛绒纤维、全息贴纸卷边、LED 点阵、眼部投影和动画混合。它就是 [bloub.meowsora.com](https://bloub.meowsora.com) 所使用的官方 Web 引擎。
- **真实事件驱动**：不再为工作状态随机挑选动作。Host 从实时 Agent / Session 事件折叠出一份快照，再通过同源且已鉴权的事件流推给页面。
- **流式文字驱动 `speak`**：回答的 `text-delta` 输入会折算成一个节奏级别，直接驱动官方 `speak` 状态在流式输出时起伏。
- **更完整的外观目录**：提供官方 Web 内核的全部 14 种造型、11 种配色、4 种材质；毛绒材质支持官方梳毛互动。

## 怎么玩

- **拖动**：按住桌宠拖到界面内任意位置；位置按视口相对比例保存，窗口缩放或切换全屏后仍保持相对位置。
- **点击**：依次轮换官方动作（蹦跳、大笑、眨眼、点头、歪头、瞥一眼、偷看、惊讶、伸懒腰），并显示对话气泡。
- **右键桌宠**，或点右上角的小衣橱按钮，打开外观面板。
- **键盘**：`Tab` 聚焦桌宠后，`Enter` 或空格播放下一个动作；`Esc` 关闭外观面板。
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

## 数据与隐私

Host 只在内存中保留活动状态；重新加载或停用插件后回到待机。

SSE 事件流只包含：状态、思考的子类型、当前工具的安全名称和分类、已清洗的错误码与错误范围、活跃 Agent 数量，以及时序/序号字段。它**不会发送**提示词、回答文本、工具参数、工具结果或 Session ID。事件端点 `/api/awa-bloub-alive/events` 通过 DSH 已鉴权的 `connection.fetch` 注册为精确路由，只有已登录的所有者页面可以订阅。插件不发起任何外部网络请求。

浏览器只在 `localStorage` 的 `dsh-awa-bloub-alive:v1` 命名空间保存外观、位置和是否看过欢迎气泡。首次运行时，会把旧插件 `dsh-awa-bloub-pet:v1` 的外观与位置迁移过来，然后删除旧计时键和旧欢迎键。外观和位置不携带 Agent 活动状态；活动状态只保留在 Host 内存中。

## 安装、构建与移除

当前本地工作副本**尚未配置远程仓库**。请在 DSH 的 **插件（Plugins）→ 添加插件（Add plugin）** 中选择本地包目录安装。发布到 npm 后，可使用：

```sh
dsh plugin --profile <profile> add dsh-awa-bloub-alive
```

仓库已提交构建好的 `client.js`，供 DSH 直接标识并加载；Host 半没有运行时依赖。从源码重新构建或测试：

```sh
npm install
npm run build:client
npm run check
npm test
```

`npm install` 只安装构建期工具（esbuild 与官方内核包）；它们不会在运行时从 `node_modules` 加载。

如果 WebGL 2 不可用，会通过 DOM 显示官方备用图，状态胶囊仍继续汇报 Agent 活动；如果某个材质加载失败，官方播放器会自动回退到 Flat，插件只打印一次诊断日志。

## 实现说明

- `index.js` 是 Host 插件：使用纯活动追踪器折叠事件、在卸载时清理全部计时器，并通过 `connection.fetch.register` 注册一个已鉴权的 SSE 路由。
- `src/client.js` 是 Web Client 源码。`scripts/build-client.mjs` 打包官方 `@meowsora/bloub-core` 内核，并在外层包上 DSH 的 `window.__ModuleLoader__` 工厂封装。React 来自 DSH 共享模块表，不重复安装。
- 桌宠位于 `shell.overlay` 槽位。除宠物画布、小衣橱按钮和小衣橱面板外，悬浮层全部点击穿透。界面样式只使用 DSH 主题 token；宠物画面使用官方自己的配色。
- 官方 Web 内核提供 14 种造型、11 种配色、4 种材质、6 种持续状态、9 种表情和 10 种动作。Web 目录见官方文档；C#/NetWasm 移植版的文档见 [AwA.Bloub 文档](https://awaui.com/zh-CN/docs/bloub)。旧 DSH 插件的设计参数来自 AwA.Bloub；本仓库改用官方 Web 实现进行渲染。

## 参考资料

- [Bloub 官方仓库](https://github.com/meowsora/bloub) · [Web 在线体验](https://bloub.meowsora.com) · [Web 官方文档](https://bloub.meowsora.com/docs/)
- [AwA.Bloub 仓库](https://github.com/AwAUI/AwA.Bloub) · [AwAUI 在线体验（NetWasm）](https://awaui.com/bloub) · [AwA.Bloub 官方文档](https://awaui.com/zh-CN/docs/bloub)
- [原 DeepSeek Harness 插件](https://github.com/xia-shang/dsh-awa-bloub-pet)

## 许可

本仓库自有代码采用 MIT License。打包的官方内核、备用图片与改编素材的署名见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)，完整许可证文本位于 `licenses/`。
