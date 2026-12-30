# Changelog

All notable changes to this project are documented in this file. The project
follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and uses
[Semantic Versioning](https://semver.org/).

## [Unreleased]

## [0.2.1] - 2026-12-30

### Added

- Three localized click-bubble lines for each of the nine user-triggered
  gestures. Repeated clicks on the same gesture rotate through its lines.
- Eighteen localized drag-bubble lines grouped by short distance, long distance,
  left, right, up, and down. Repeated drags in the same group rotate through its
  lines.

### Changed

- Click and drag bubbles stay visible slightly longer, and their line rotation
  and drag grouping live in a small tested module.

## [0.2.0] - 2026-12-30

### Added

- Official Bloub WebGL 2 rendering through the bundled
  [`@meowsora/bloub-core`](https://github.com/meowsora/bloub) `3.0.1` package.
- Real Agent and Session event tracking with an authenticated, sanitized SSE
  stream over DSH `connection.fetch`.
- Mapping from live Agent activity to official Bloub loops, expressions, and
  gestures: listening, thinking, streaming text, tool use, waiting for a human,
  success, and error.
- Streaming text rhythm that drives the official `speak` level.
- Full Web-core appearance palette: 14 shapes, 11 colors, and 4 finishes (Flat,
  Plush, Holo sticker, and LED matrix).
- Interactive Plush brushing with `Alt`/`Option` + drag, kept separate from
  moving the pet.
- Migration of the previous plugin's saved appearance and position, and removal
  of its legacy timer state.
- Official fallback artwork when WebGL is unavailable, with the same pointer and
  keyboard interactions on the fallback.
- Repository documentation, community templates, CI, changelog, and npm
  provenance publishing workflow.

### Changed

- Click interactions now cycle deterministically through official Bloub gestures
  instead of randomly selecting gestures.
- The status pill replaces the old timer chip and reports the current real Agent
  state.
- The appearance palette opens from the pet's context menu and is placed above,
  below, or beside the pet using the measured panel size. The standalone
  top-right palette button was removed.

### Fixed

- The palette no longer covers the pet on mid-screen or short viewports.
- The WebGL fallback remains interactive instead of leaving only the palette
  button usable.
- Soft color swatches have a stronger neutral ring for contrast, and accessibility
  labels include the current status.
- The previous Canvas-only implementation and its approximate materials were
  removed in favor of the official renderer.

### Removed

- Pomodoro timer UI, timer persistence, timer speech, and timer reset logic.
- Standalone palette button and its icon.

## [0.1.0] - 2026-12-30

### Added

- Initial third-party DeepSeek Harness Bloub pet by the
  [dsh-awa-bloub-pet](https://github.com/xia-shang/dsh-awa-bloub-pet) contributors,
  with a custom Canvas renderer and a 25/5 pomodoro timer.

[Unreleased]: https://github.com/yuchengpersonal/dsh-awa-bloub-alive/compare/v0.2.1...HEAD
[0.2.1]: https://github.com/yuchengpersonal/dsh-awa-bloub-alive/releases/tag/v0.2.1
[0.2.0]: https://github.com/yuchengpersonal/dsh-awa-bloub-alive/releases/tag/v0.2.0
[0.1.0]: https://github.com/xia-shang/dsh-awa-bloub-pet/releases/tag/v0.1.0
