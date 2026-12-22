# Changelog

All notable changes to this fork are recorded here. The format follows Keep a Changelog, and releases use
[semantic versioning](https://semver.org/).

## [1.0.2] - 2026-12-22

### Changed

- Target DSH `0.3.0-rc.4` (`engines.dsh: ^0.3.0-rc.4`). The rc.2→rc.4 changes
  (Computer Use on by default and its virtual pointer, the Chat tool allow-list,
  user-question timeouts, `working-directory-context.required`, optional Bash
  `description`) do not touch the plugin's seams; the package descriptions and
  compatibility docs now name rc.4.
- Compatibility review covered the installed 0.3.0-rc.4 source and types and the
  rc.2→rc.4 source delta. The committed test toolchain still pins its
  `@deepseek-ai/dsh-*` devDependencies at 0.3.0-rc.2.

### Fixed

- Translation RPC failure envelopes now carry `details: {}`. DSH's Connection
  client requires `details` to be an object, so the previous shape failed client
  validation and masked the sanitized translation error behind a transport error.

### Tests

- 153 of 153 tests pass with no skips; typecheck, build and the lib freshness
  check pass. The failure-envelope tests now assert the `details` object.

## [1.0.1] - 2026-12-15

### Changed

- Target DSH `0.3.0-rc.2` (`engines.dsh: ^0.3.0-rc.2`): Schemastery 3.20 volatile
  schema semantics, React 19 client types, and the target client package versions.
- Client migration: images render through the
  `conversation.chat.message.images` slot; `fileMentions` takes
  `getFileTriggerProps`; `usePresentation` / `useGroupAction`, Markdown
  `pathImages` and `textInteractionSource` follow the target contracts.
- Removed the public client inject / peer names that no longer exist in the
  target; simplified `settings-channel` to `connection.rpc.handle()` after
  `connection.requestRejection` was removed.

### Tests

- 153 of 153 tests pass with no skips against the target dependency types and
  test doubles.

## [1.0.0] - 2026-11-26

First release of the reasoning-box-only fork.

### Added

- Inline reasoning box beside the Think row: three-line preview, 18-line body
  on click, one-shot settle flourish, and the `turnProcess` fold contract.
- Reasoning translation with the official reasoning-translation bundle or any
  registered DSH model route (llm backend, finished-fragment streaming).
- Translation model-route picker matching the composer model menu: provider
  groups, search, reasoning efforts, staged selections saved by the channel.
- Plugins-page presentation: 36×36 icon, title/description, detail illustration
  and per-locale detail docs, while keeping the settings card on the page.
- pnpm CI that runs typecheck, the full suite, the build, and the lib freshness
  check.

### Changed

- The package is now version 1.0.0 for the `Rayzenchen/dsh-think-box` release.
- Settings remain two volatile flags plus the translation channel; the
  translation settings file stays authoritative after first launch.

### Removed

- Body reveal/streaming engine, viewport follow, scroll takeover, presets,
  motion-preference toggle, debug panel and their tests/benchmarks. The answer
  body is rendered directly by Harness Markdown components.

### Tests

- 155 of 155 tests pass with no skips.

[1.0.0]: https://github.com/Rayzenchen/dsh-think-box/releases/tag/v1.0.0
[1.0.1]: https://github.com/Rayzenchen/dsh-think-box/releases/tag/v1.0.1
[1.0.2]: https://github.com/Rayzenchen/dsh-think-box/releases/tag/v1.0.2
