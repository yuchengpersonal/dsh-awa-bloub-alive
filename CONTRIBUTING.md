# Contributing to Bloub Alive

Thanks for improving Bloub Alive. This is an independent DeepSeek Harness plugin
that shows a Bloub desktop pet driven by real Agent activity. The current scope is
intentional:

- no pomodoro or other productivity timer;
- no random scheduling of "working" animations;
- no prompts, assistant text, tool arguments/results, or session IDs sent to the
  browser;
- the avatar is rendered by the official
  [`@meowsora/bloub-core`](https://github.com/meowsora/bloub) WebGL runtime.

For larger changes, open an issue first so the approach and state mapping can be
agreed before implementation.

## Development setup

Requirements: Node.js 22 or newer, npm, and a DeepSeek Harness 0.4.0-rc or newer
profile for live checks.

```sh
npm ci
npm run build:client
npm run check
npm test
```

`client.js` is the built DSH Client module committed to the repository. Never edit
it by hand. Change `src/client.js` or `src/menu-placement.js`, run
`npm run build:client`, and commit both the source change and the regenerated
bundle. The build embeds `@meowsora/bloub-core@3.0.1`, so the installed plugin has
no runtime npm dependency and makes no CDN request.

## Project layout

| Path | Purpose |
| --- | --- |
| `index.js` | Host plugin: folds real Agent/Session events into a snapshot and serves the authenticated SSE route. |
| `src/client.js` | Web Client source: DSH overlay, appearance persistence, and mapping of snapshots to official Bloub states and gestures. |
| `src/menu-placement.js` | Pure palette-placement geometry, unit-tested without a browser. |
| `scripts/build-client.mjs` | Bundles the Client source and official core into the DSH module-loader envelope. |
| `tests/` | Node test suite for Host activity and menu geometry. |
| `locale/` | Plugin Manager title and description for English and Chinese. |

## Design invariants

- **Real events only.** Read state from the DSH event vocabulary already used in
  `index.js`. Do not add polling of Agent status, reads of Session content, or
  random timers that imitate work.
- **Content-free wire data.** The browser receives presentation metadata only.
  Sanitize tool names and error codes; never send message text, tool arguments,
  or results.
- **Use official vocabulary.** Map states to `idle`, `listen`, `think`, `speak`,
  `work`, `sleep`, and gestures to the official action IDs. Prefer changing the
  mapping over adding a custom imitation of Bloub artwork.
- **Keep browser state small.** Appearance, position, and the welcome marker are
  the only local data. Activity stays in Host memory.
- **Stay inside the plugin surface.** Use DSH slots, locale services, theme
  tokens, and existing Host extension points. Do not replace the app root, inspect
  another plugin's DOM, or import DSH Client packages as runtime modules.
- **Respect the pointer.** A plain click plays a gesture, a plain drag moves the
  pet, and only `Alt`/`Option` + drag brushes the official Plush coat. The palette
  opens from the pet's context menu and must not cover the pet.
- **Keep resources disposable.** Timers, stream subscriptions, and the WebGL
  player must be cleaned up when the plugin or stream is disposed.

## Changing behavior

When visible text changes, update both `locale/en.json` and `locale/zh.json` and
the dictionaries in `src/client.js`. When state mapping, installation, brushing,
or privacy behavior changes, update `README.md`, `README.zh-CN.md`, and the tests
in the same pull request.

Add a test for new Host or palette-placement logic. Visual changes should be
checked in a running DSH profile, and the pull request should state which real
Agent state or interaction was exercised. Report limitations honestly, including
when a state could only be verified by tests or source inspection.

## Live checks

1. Install the local directory through DSH **Plugins → Add plugin**, or add it to
   a development profile.
2. Start work in a session and compare the status pill and official animation
   with the real event flow (thinking, streaming text, tool use, waiting, success,
   and error where practical).
3. Check the appearance palette with right-click, including layout on a short
   viewport and the `Alt`/`Option`-drag brush gesture.
4. Confirm light/dark themes, dragging, clicking, keyboard focus, Escape, and
   stream reconnection. Remove any private content from screenshots.

## Commits and pull requests

Use focused commits with clear messages. Conventional Commit prefixes such as
`fix:`, `feat:`, `docs:`, and `chore:` are welcome. Explain user-visible changes,
list verification performed, and keep unrelated refactors out of the pull request.

By contributing, you agree that your contributions are licensed under the MIT
License in this repository. Third-party material must be compatible with MIT and
must have its attribution added to `THIRD_PARTY_NOTICES.md` and `licenses/`.

## Releasing

1. Update the version in `package.json` and `package-lock.json`, move the relevant
   entries in `CHANGELOG.md` from Unreleased to the new version, and verify both
   READMEs and `THIRD_PARTY_NOTICES.md`.
2. Run the CI checks from a clean `npm ci` install and confirm the committed
   `client.js` matches a fresh `npm run build:client`.
3. **First release:** npm can configure OIDC trusted publishing only after the
   package exists. Bootstrap it from a clean checkout with an owner login:

   ```sh
   npm login
   npm ci
   npm run check
   npm test
   npm publish --access public
   ```

   `prepublishOnly` also rebuilds the Client bundle and reruns checks and tests.
   Local bootstrap publishes do not carry CI provenance.
4. **Later releases:** store a granular npm automation token as `NPM_TOKEN` in
   the `npm` GitHub environment, then create a GitHub release for the new version.
   The `Publish to npm` workflow skips a version already on npm and otherwise
   runs `npm publish --provenance --access public` from GitHub Actions. Protect
   the `npm` environment with required reviewers if you want a manual publish
   gate. Do not commit tokens to the repository.

## Conduct and security

Be respectful and constructive; see [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).
Report security problems privately as described in [SECURITY.md](SECURITY.md), not
in a public issue.
