# Third-party notices

This is an independent, unofficial Bloub desktop-pet plugin for DeepSeek Harness.
It is not part of the official AwAUI / AwA.Bloub repositories, the meowsora/bloub
project, or an official DeepSeek Harness package, and it is not endorsed by their
maintainers. Names are used only to identify the projects and designs involved.

## Official Bloub Web core (bundled at runtime)

`client.js` is built from `src/client.js` and bundles the npm package
`@meowsora/bloub-core@3.0.1`. This is the official WebGL 2 player and animation
engine for Bloub, from the meowsora/bloub repository. It supplies the silhouettes,
expressions, procedurally animated states and actions, material shaders, and
renderer used by this plugin.

- Repository: <https://github.com/meowsora/bloub>
- Upstream commit inspected for this integration: `362393c2cc26986df8d6af6cafdb7f5720393379` (2026-12-29)
- Package: `@meowsora/bloub-core@3.0.1`
- Playground and documentation: <https://bloub.meowsora.com>, <https://bloub.meowsora.com/docs/>
- Copyright: Copyright (c) 2026 Jérémy Perret; Copyright (c) 2026 MeowSora
- License: MIT. The full text is in [`licenses/meowsora-bloub.LICENSE`](licenses/meowsora-bloub.LICENSE).

The two fallback images copied into `src/assets/`, the plugin icon, and the README
banner in `docs/preview.png` are official assets from the same repository
(`site/public/bloub-light.png`, `site/public/bloub-dark.png`, and
`.github/bloub.png`). They are distributed under the same MIT license.

The official player keeps its own renderer, pointer-tracking, and scheduler code.
This plugin adds the DSH overlay shell, appearance persistence, state mapping, and
Host activity stream around it. The upstream core is bundled so the installed
plugin has no runtime npm dependency, CDN request, or network fetch.

## AwA.Bloub and the original DeepSeek Harness plugin

This work started from the third-party plugin
[`xia-shang/dsh-awa-bloub-pet`](https://github.com/xia-shang/dsh-awa-bloub-pet)
(MIT), which adapted Bloub design data and animation parameters from
[`AwAUI/AwA.Bloub`](https://github.com/AwAUI/AwA.Bloub). That original plugin's
overlay structure, pointer interaction, DSH locale/slot conventions, storage
migration approach, and MIT notice are retained in this fork. Its built-in
pomodoro timer and custom Canvas renderer were removed; the avatar is now rendered
by the official Web core above.

- AwA.Bloub repository: <https://github.com/AwAUI/AwA.Bloub>
- AwA.Bloub commit inspected: `a156a75b74455ccdfff7b13be5474a100a0e2439` (2026-12-29)
- AwA.Bloub live playground (C# / .NET WebAssembly): <https://awaui.com/bloub>
- AwA.Bloub Bloub documentation: <https://awaui.com/zh-CN/docs/bloub>
- AwA.Bloub / original Bloub design copyright: Copyright (c) 2026 AwA.Bloub Contributors; original Bloub design, shapes, animation choreography, and shader models Copyright (c) MeowSora.
- License: MIT. The full text is in [`licenses/AwA.Bloub.LICENSE`](licenses/AwA.Bloub.LICENSE).

AwA.Bloub is a pure C# implementation of Bloub for AwAUI. Its NetWasm playground
and documentation were used as visual and behavioral references. This plugin does
not bundle C# assemblies, WebAssembly binaries, or AwA.Bloub source code; it uses
the official JavaScript/WebGL implementation from meowsora/bloub. Preset names and
the exact list of Web core shapes can differ between the C# and Web implementations.

## Original plugin contributors

- [`dsh-awa-bloub-pet`](https://github.com/xia-shang/dsh-awa-bloub-pet), Copyright (c) 2026 dsh-awa-bloub-pet contributors, MIT.
- Its earlier custom Canvas material renderers and gesture timing were adapted from AwAUI/AwA.Bloub; those custom renderers are no longer part of this fork.

## License texts

The complete upstream licenses travel with the package under `licenses/` and the
project's own MIT license is in [`LICENSE`](LICENSE). All copied or adapted
material retains its required copyright and permission notice.
