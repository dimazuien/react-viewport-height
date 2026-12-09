# TRACK Comment Review

This file is the comparison snapshot for the `review-track-comments` skill. Each run must complete an independent audit before reading this report, compare the fresh results with this snapshot, flag material changes in chat, and then refresh the complete report.

## Review Metadata

- Reviewed: 2026-12-09
- TRACK source-comment occurrences: 4
- Grouped findings: 4
- Scope exclusions: `.git`, dependencies, build output, coverage output, generated artifacts, and the prose in `AGENTS.md`, `CONTRIBUTING.md`, and skill documents that describes the convention, including the TRACK-held pins table in the `update-dependencies` skill's `references/toolchain.md`
- Incomplete checks: none

## Findings

| Tracking key | Occurrences | Locations | Upstream and installed state | Verdict |
| --- | --: | --- | --- | --- |
| `semantic-release-notes-1027` | 1 | [`release.config.ts:1`](../../../release.config.ts#L1) | [release-notes-generator#1027](https://github.com/semantic-release/release-notes-generator/issues/1027) is open; its fix shipped only in the 15.0.0-beta.2 prerelease (latest beta: 15.0.0-beta.4). Installed and latest stable `@semantic-release/release-notes-generator`: 14.1.1, which depends on `conventional-changelog-writer` 8, while `conventional-changelog-conventionalcommits` 10 (latest: 10.4.1) needs writer 9. Installed preset: 9.3.1. | Keep the preset at 9.3.1 until a stable release-notes-generator release on writer 9 is installed. |
| `semantic-release-26-prerelease-plugins` | 1 | [`release.config.ts:6`](../../../release.config.ts#L6) | No upstream issue tracks this; the comment names the condition, which npm metadata settles. The latest `semantic-release`, 26.0.2, still depends on `@semantic-release/commit-analyzer` `^14.0.0-beta.4`, `@semantic-release/release-notes-generator` `^15.0.0-beta.3`, and `@semantic-release/npm` `^14.0.0-beta.2`. Those plugins' latest stable releases are still 13.0.1, 14.1.1, and 13.2.0, which this repository installs with `semantic-release` 25.0.9. | Keep `semantic-release` 25 until a 26 release depends only on stable plugin releases. |
| `eslint-10-plugin-support` | 1 | [`eslint.config.ts:11`](../../../eslint.config.ts#L11) | [eslint-plugin-react#3977](https://github.com/jsx-eslint/eslint-plugin-react/issues/3977) and [eslint-plugin-jsx-a11y#1075](https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/issues/1075) are open with no ESLint 10 release. eslint-plugin-react's fix, [PR #4022](https://github.com/jsx-eslint/eslint-plugin-react/pull/4022), is open and awaits maintainer review. Installed and latest: `eslint-plugin-react` 7.37.5, whose ESLint peer range stops at `^9.7`, and `eslint-plugin-jsx-a11y` 6.10.2, whose range stops at `^9`. Installed ESLint: 9.39.5, whose 9.x line [reached end-of-life on 2026-08-06](https://eslint.org/version-support/); latest: 10.16.0. | Keep ESLint 9 until releases of both plugins with ESLint 10 support are installed. |
| `typescript-7-tooling` | 1 | [`eslint.config.ts:21`](../../../eslint.config.ts#L21) | [typescript-eslint#10940](https://github.com/typescript-eslint/typescript-eslint/issues/10940) is open and locked. Its backend, [PR #12803](https://github.com/typescript-eslint/typescript-eslint/pull/12803), shipped in [typescript-eslint 8.73.0](https://github.com/typescript-eslint/typescript-eslint/releases/tag/v8.73.0) (2026-11-16) as the experimental `projectService.EXPERIMENTAL_backend`. It reaches TypeScript 7.1 only through the `@typescript/native` peer, which accepts 7.1 beta and dev builds, while the `typescript` peer still stops below 6.1.0 in 8.75.0. TypeScript 7.1 is still a prerelease (7.1.1-rc, 2026-12-04); latest stable: 7.0.2. Installed: `typescript-eslint` 8.74.0 and TypeScript 6.0.3. | Keep TypeScript 6 until an installed `typescript-eslint` release supports a stable TypeScript 7. |
