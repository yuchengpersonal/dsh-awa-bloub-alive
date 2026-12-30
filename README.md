[English](README.md) | [简体中文](README.zh-CN.md)

# Bloub Alive desktop pet

[![CI](https://github.com/yuchengpersonal/dsh-awa-bloub-alive/actions/workflows/ci.yml/badge.svg)](https://github.com/yuchengpersonal/dsh-awa-bloub-alive/actions/workflows/ci.yml)
[![npm](https://img.shields.io/npm/v/dsh-awa-bloub-alive.svg)](https://www.npmjs.com/package/dsh-awa-bloub-alive)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

A Bloub desktop pet for DeepSeek Harness (DSH) whose expressions and motion follow **real Agent activity**. The pet is rendered by the **official Bloub WebGL 2 player**, so it breathes while waiting, leans in when work starts, looks up while thinking, pulses while streaming an answer, scans while running a tool, pauses when it needs your confirmation, and celebrates or reacts when a turn finishes.

![Flat, Plush, Holo sticker, and LED matrix Bloub avatars](docs/preview.png)

*Official Bloub artwork by MeowSora and contributors (MIT); see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).*

The default look is a purple **Cloud** with the **Holo sticker** finish. The full Web appearance catalog is available: 14 shapes, 11 colors, 4 finishes, and interactive Plush brushing.

> This is an independent third-party plugin, not an official AwAUI, meowsora/bloub, or DeepSeek Harness package. Bloub was created by MeowSora; the official Web implementation is by Jérémy Perret and MeowSora.

## What changed from the original plugin

- **No pomodoro timer.** Timer controls, persistence, speech, and reset logic are removed. The legacy timer key is cleared during migration.
- **Official rendering instead of a hand-drawn approximation.** The bundled `@meowsora/bloub-core@3.0.1` player supplies the real shapes, procedural plush fibers, holographic sticker curl, LED matrix, eye projection, and animation blending used by [bloub.meowsora.com](https://bloub.meowsora.com).
- **Real events drive every work state.** No random status animation is scheduled. The Host derives one snapshot from live Agent and Session events and pushes it to the page.
- **Streaming text drives `speak`.** Text deltas feed a normalized activity level that drives the official `speak` behavior while an answer is streaming.
- **A simpler pet surface.** The standalone top-right palette button is gone: right-click the pet to open its palette. Speech bubbles sit close to the pet's head.

## How to use

- **Drag** the pet to move it. Position is saved relative to the viewport and survives resizing or fullscreen changes.
- **Click** the pet to cycle through official gestures (hop, laugh, wink, nod, tilt, glance, peek, startle, stretch) with a speech bubble.
- **Right-click the pet** to open the Bloub palette. On a keyboard, focus the pet with `Tab`, then press `Shift+F10` or the `ContextMenu` key; `Esc` closes the palette and returns focus to the pet.
- **Auto color:** choose a swatch in the **Color** row for a manual color that stays across shape changes. Select the first, multicolor **Auto color** swatch to clear that override, restore the current shape's default, and let later shape changes follow their defaults again.
- **Keyboard gestures:** with the pet focused, `Enter` or `Space` plays the next gesture.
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

## Install

Requirements: DeepSeek Harness `^0.4.0-rc.1`. WebGL 2 is recommended for the live avatar; a static official fallback remains available and interactive when WebGL is missing.

From npm:

```sh
dsh plugin --profile <profile> add dsh-awa-bloub-alive
```

Published package page: [npmjs.com/package/dsh-awa-bloub-alive](https://www.npmjs.com/package/dsh-awa-bloub-alive) (`0.2.2`).

Or install directly from GitHub:

```sh
dsh plugin --profile <profile> add github:yuchengpersonal/dsh-awa-bloub-alive
```

You can also install a local checkout through DSH **Plugins → Add plugin**. Replace `<profile>` with your DSH profile (`desktop` is typical on Desktop). Disable the plugin row or remove the bundle to remove the pet. On first run, a previous `dsh-awa-bloub-pet:v1` appearance and position are migrated; the old timer and welcome keys are then removed.

## Development

Requires Node.js 22 or newer and npm. The Host half has no runtime dependencies. `client.js` is a generated bundle committed for DSH to serve; edit `src/client.js` or `src/menu-placement.js`, never the bundle.

```sh
npm ci
npm run build:client
npm run check
npm test
```

Build tooling (`esbuild` and `@meowsora/bloub-core`) is a dev dependency, pinned in `package-lock.json`. CI rebuilds the bundle and fails if the committed `client.js` differs, then runs syntax checks, tests, and `npm pack --dry-run`. The first release is published from a clean local checkout; later releases use the GitHub Actions workflow with npm provenance. See [CONTRIBUTING.md](CONTRIBUTING.md) and [CHANGELOG.md](CHANGELOG.md).

## Data & privacy

Activity is kept in Host memory only. The SSE stream contains only state, thinking kind, category and sanitized name of the current tool, sanitized error code and scope, live-agent count, and timing/sequence metadata. It **never sends** prompts, assistant text, tool arguments, tool results, or Session IDs. The endpoint `/api/awa-bloub-alive/events` is an exact route registered through DSH's authenticated `connection.fetch` surface, so only an authenticated owner page can subscribe. The plugin makes no external network requests.

The browser stores appearance, pet position, and whether the welcome bubble was seen in `localStorage` under `dsh-awa-bloub-alive:v1`. On first run, the previous plugin's `dsh-awa-bloub-pet:v1` appearance and position are migrated; its timer and welcome keys are removed. Appearance and position never carry Agent activity.

## Implementation notes

- `index.js` is the Host plugin: a pure activity tracker folds events, closes timers and streams on disposal, and registers one authenticated SSE route through `connection.fetch.register`.
- `src/client.js` is the Web Client source. `scripts/build-client.mjs` bundles the official core and wraps it in the DSH `window.__ModuleLoader__` factory envelope. React comes from the DSH shared module table, not from a duplicate installation.
- The pet lives in the `shell.overlay` slot. The overlay is click-through except for the avatar and the palette; the avatar is also the drag surface. Styling uses DSH theme tokens; the artwork uses its own official palette.
- If WebGL 2 is unavailable or loses its context, the official fallback artwork becomes the interactive pet surface (drag, click, keyboard, and palette still work). If a finish fails to load, the official player falls back to Flat and the plugin logs one diagnostic.
- The Web core exposes 14 shapes, 11 colors, 4 finishes, 6 continuous states, 9 expressions, and 10 actions. The C#/NetWasm [AwA.Bloub](https://github.com/AwAUI/AwA.Bloub) implementation was used as a visual and behavioral reference; this plugin renders through the official Web implementation, so a few preset names can differ between the two catalogs.

## References

- [Bloub official repository](https://github.com/meowsora/bloub) · [Web playground](https://bloub.meowsora.com) · [Web documentation](https://bloub.meowsora.com/docs/)
- [AwA.Bloub repository](https://github.com/AwAUI/AwA.Bloub) · [AwAUI online playground (NetWasm)](https://awaui.com/bloub) · [AwA.Bloub documentation](https://awaui.com/zh-CN/docs/bloub)
- [Original DeepSeek Harness plugin](https://github.com/xia-shang/dsh-awa-bloub-pet)

## Contributing, security, and license

Contributions are welcome; read [CONTRIBUTING.md](CONTRIBUTING.md) and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md). Report security problems privately as described in [SECURITY.md](SECURITY.md).

This fork's own code is MIT-licensed. The bundled official core, fallback and preview artwork, and adapted material are covered by [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) and the full license texts under `licenses/`.
