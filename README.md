English | [简体中文](README.zh-CN.md)

# Bloub Alive desktop pet

A Bloub desktop pet for DeepSeek Harness (DSH) whose expressions and motion follow **real Agent activity**, rendered by the **official Bloub WebGL 2 player**. It breathes while waiting, leans in when work starts, looks up while thinking, pulses while streaming an answer, scans while running a tool, pauses when it needs your confirmation, and celebrates or reacts when a turn finishes.

The default look is a purple **Cloud** with the **Holo sticker** finish. The full appearance catalog comes from the official Web core: 14 shapes, 11 colors, 4 finishes, and interactive plush brushing.

> This is an independent third-party DSH plugin, not an official AwAUI, meowsora/bloub, or DeepSeek Harness package. Bloub was created by MeowSora; the official Web implementation is by Jérémy Perret and MeowSora. See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## What changed from the original plugin

- **No pomodoro timer.** The timer controls, storage state, and timer speech are gone. The old timer key is removed during migration.
- **Official rendering instead of a hand-drawn approximation.** The bundled `@meowsora/bloub-core@3.0.1` WebGL player supplies the real shapes, procedural plush fibers, holographic sticker curl, LED matrix, eye projection, and animation blending. The same engine powers [bloub.meowsora.com](https://bloub.meowsora.com).
- **Real events drive the state.** No random status animation is scheduled. The Host derives one snapshot from live Agent and Session events and pushes it to the page over a same-origin authenticated event stream.
- **Streaming text drives `speak`.** Text deltas feed a normalized activity level that drives the official `speak` behavior while an answer is streaming.
- **More of the official catalog.** The palette exposes all 14 Web-core shapes, 11 colors, and 4 finishes; plush uses the official interactive brushing.

## How to use

- **Drag** the pet to move it. Position is saved relative to the viewport and survives resizing or fullscreen changes.
- **Click** the pet to cycle through official gestures (hop, laugh, wink, nod, tilt, glance, peek, startle, stretch) with a speech bubble.
- **Right-click the pet**, or use the palette button at its top-right, to open the appearance palette.
- **Keyboard:** focus the pet with `Tab`; `Enter` or `Space` plays the next gesture. `Esc` closes the palette.
- **Plush brushing:** with the Plush finish, hold `Alt` (macOS `Option`) and drag across the coat to comb it; press while holding it to leave a dent. A plain drag moves the pet and a plain click plays a gesture, so moving and brushing never fight.

The label below the pet is the Agent status, not a timer. When several Agents are active it shows a count.

## Real Agent event mapping

| DSH evidence | Pet state | Official Bloub behavior |
| --- | --- | --- |
| No active work / connection unavailable | idle | `idle` + `natural` |
| `agent/status: running`, `agent/inbox/claimed`, `turn/start` | listening | `listen`; one `nod` on transition |
| `step/start`, `reasoning-delta` | thinking | `think` + `natural` |
| `tool-call-delta` preparation | planning | `think` + `firm` |
| `text-delta` stream | writing | `speak` + streaming-rate `level` |
| `tool/call` (Session event) | working | `work` + `focus`; `glance` for read/search/web, `nod` for agent coordination |
| `agent/paused` (approval/user question) | needs you | `listen` + `curious`; one `tilt` and a short bubble on transition |
| `turn/end: completed`, then agent idle | success | `idle` + `smile`; one `laugh`, held briefly, then back to idle |
| `tool/result: isError`, `agent/error`, `turn/end: error` | error | `idle` + `concern`; one `startle`, held briefly, then recovery |

Multiple live Agents are folded into one view: a pending confirmation wins, followed by an active error, then the most recently active working Agent, then recent idle outcome. Subagent Sessions participate too and are counted.

The Host listens to `agent/status`, `agent/inbox/claimed`, `agent/assistant-stream`, `agent/paused`, `agent/resumed`, `agent/error`, `agent/created`, `agent/disposed`, `session/event`, and `session/disposed`. Durable Session events used are `turn/start`, `turn/end`, `step/start`, `tool/call`, and `tool/result`.

## Data & privacy

The Host keeps activity in memory only; reloading or disabling the plugin returns it to idle.

The SSE stream contains only: state, thinking kind, category and sanitized name of the current tool, sanitized error code and scope, live-agent count, and timing/sequence metadata. It **never sends** prompts, assistant text, tool arguments, tool results, or Session IDs. The endpoint is an exact `/api/awa-bloub-alive/events` route registered through DSH's authenticated `connection.fetch` surface, so only an authenticated owner page can subscribe. No external network request is made by the plugin.

The browser keeps appearance, pet position, and whether the welcome bubble was seen in `localStorage` under `dsh-awa-bloub-alive:v1`. On first run, a previous `dsh-awa-bloub-pet:v1` appearance and position are migrated; the old timer and welcome keys are then removed. Appearance and position never carry Agent activity, which stays in Host memory.

## Install, build, and remove

This local working copy intentionally has **no remote configured yet**. Install the directory through DSH **Plugins → Add plugin** and choose the package directory. After it is published, the CLI form will be:

```sh
dsh plugin --profile <profile> add dsh-awa-bloub-alive
```

The built `client.js` is committed and served by DSH; the Host half has no runtime dependencies. To rebuild or test from source:

```sh
npm install
npm run build:client
npm run check
npm test
```

`npm install` only installs the build-time tools (esbuild and the official core package); they are not loaded from `node_modules` at runtime.

If WebGL 2 is unavailable, the official fallback artwork is shown through the DOM and the status chip continues to report Agent activity. If a finish fails to load, the official player falls back to Flat and the plugin logs one diagnostic.

## Implementation notes

- `index.js` is the Host plugin: it folds events with a pure activity tracker, closes all timers on disposal, and registers one authenticated event-stream route through `connection.fetch.register`.
- `src/client.js` is the Web Client source. `scripts/build-client.mjs` bundles the official `@meowsora/bloub-core` core and appends the DSH `window.__ModuleLoader__` factory envelope. React comes from the DSH shared module table, not from a duplicate installation.
- The pet lives in the `shell.overlay` slot. The overlay is click-through except for the avatar canvas, palette button, and palette. Styling uses DSH theme tokens; the avatar artwork uses its own official palette.
- The Web core exposes 14 shapes, 11 colors, 4 finishes, 6 continuous states, 9 expressions, and 10 actions. See the official docs for the Web catalog and the [AwA.Bloub documentation](https://awaui.com/zh-CN/docs/bloub) for the C#/NetWasm port. AwA.Bloub is the source of the original plugin's design parameters; this fork renders through the official Web implementation.

## References

- [Bloub official repository](https://github.com/meowsora/bloub) · [Web playground](https://bloub.meowsora.com) · [Web docs](https://bloub.meowsora.com/docs/)
- [AwA.Bloub repository](https://github.com/AwAUI/AwA.Bloub) · [AwAUI online playground (NetWasm)](https://awaui.com/bloub) · [AwA.Bloub docs](https://awaui.com/zh-CN/docs/bloub)
- [Original DeepSeek Harness plugin](https://github.com/xia-shang/dsh-awa-bloub-pet)

## License

MIT for this fork's own code. The bundled official core, fallback assets, and adapted material are covered by the notices in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md), with full license texts under `licenses/`.
