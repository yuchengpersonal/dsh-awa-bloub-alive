# Security policy

## Supported versions

Security fixes are provided for the latest released 0.2.x version of
`dsh-awa-bloub-alive`.

## Reporting a vulnerability

Please report suspected vulnerabilities privately. Do not open a public issue or
pull request that contains exploit details.

Use the repository's **Security → Report a vulnerability** flow to open a private
GitHub security advisory. Include:

- the affected plugin version and DeepSeek Harness version;
- the operating system and DSH surface (Desktop or Web);
- a description of the impact and a minimal reproduction;
- whether the issue affects the Host plugin, the authenticated event stream, the
  Client bundle, or an upstream dependency.

Remove credentials, prompts, session content, and other personal data from any
attachments. We will acknowledge the report as soon as practical and coordinate a
fix and disclosure with you.

## Scope

This policy covers this plugin's Host event tracker, authenticated SSE route,
overlay UI, and build scripts. The bundled official
[`@meowsora/bloub-core`](https://github.com/meowsora/bloub) WebGL runtime is an
upstream dependency; report issues that belong to that runtime to its maintainers
as well, or tell us so we can route the report. DeepSeek Harness itself is a
separate project and has its own security process.

The plugin intentionally sends only sanitized activity metadata to the browser
and keeps active Agent state in Host memory. Appearance, position, and the
one-time welcome flag are the only browser-local data. See the README for the
complete protocol and privacy description.
