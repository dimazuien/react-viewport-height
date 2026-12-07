# AI Agent Instructions

react-viewport-height is a React hook, `useVH`, that returns 1% of the browser's inner window height and keeps it up to date. [README.md](./README.md) is for the package's users, [CONTRIBUTING.md](./CONTRIBUTING.md) holds the contributor workflow and conventions, and this file holds what only agents need.

Before making non-trivial changes, read `CONTRIBUTING.md` and the files near the area you are editing.

## AI Priorities

- Prefer repository conventions and nearby examples over generic patterns.
- Treat `.agents/skills/*` and `.claude/skills/*` as generic guidance. If a skill example conflicts with repository conventions, existing dependencies, or nearby patterns, adapt it instead of copying it literally.
- Unless the task asks for an API change, keep the package's public API as it is. `CONTRIBUTING.md` → "General" says what it covers.

## AI Coding Expectations

- Don't hard-wrap prose. Prettier's `proseWrap: 'never'` joins wrapped lines in the files it formats, but it skips gitignored files.
- Follow [CONTRIBUTING.md](./CONTRIBUTING.md) → "TRACK Comments". Leave `.agents/skills/review-track-comments/track-comments.md` unchanged during ordinary implementation so the next `review-track-comments` audit can detect the change.

## Quality Gates (Always Apply Without Being Asked)

After every non-trivial change, proactively run and fix the following — do not wait for the user to request it:

1. **Tests** — add or update tests for any new or changed logic. While you work, run the affected tests.
2. **Checks** — run `pnpm verify` and fix every finding. It applies ESLint's and Prettier's fixes, then runs the type check, the other linters, and the tests with coverage. It stops at the first failure, so run it again after each fix until it passes.
   - For a spelling finding, follow `CONTRIBUTING.md` → "General". Removing stale words follows the `review-spelling-words` skill.
3. **Build** — when the change touches `src/`, `package.json`, or the build configuration, run `pnpm build`, then `pnpm size` and `pnpm test:ssr`. The build checks the package with publint and arethetypeswrong.
4. **Dependencies** — when a change adds, removes, or re-versions a dependency, run `pnpm audit`, `pnpm audit signatures`, and `pnpm dedupe --check`, as the `dependency-audit` CI job does.
   - Toolchain and batch updates follow the `update-dependencies` skill.

Never hand work back to the user while any of the above are failing or unapplied.

## Avoid Generic Suggestions

- Don't suggest deprecating the package, or replacing the hook with the `dvh` unit or `useWindowSize`. `README.md` and `docs/index.md` already steer new code to those, and the package stays maintained for the apps that use it.

## Agent Scripts

These rules cover every script under `.agents/`. Beyond them, a script follows `CONTRIBUTING.md` → "TypeScript" and "Testing" like the rest of the code.

- Write a script in TypeScript, as `<name>.ts`, that runs with `node`. `.agents/tsconfig.json` checks the scripts as Node runs them, so a local import names the `.ts` file. `pnpm typecheck`, `pnpm lint`, and `pnpm test` cover them.
- When the work is mostly running other commands and moving files, such as a launcher, write a shell script. Once a script parses structured data such as JSON or YAML, keeps state beyond a flat list, calls an HTTP API, or holds logic worth a unit test, write it in TypeScript. When shell would need a tool that a stock macOS or Linux system lacks, such as `jq`, write it in TypeScript too. A launcher that ends by handing its process to the program it starts (`exec`) stays shell, even when it first probes a local HTTP endpoint.
- Start a shell script with `#!/usr/bin/env bash` and `set -euo pipefail`. Use only bash 3.2 features, since macOS ships that version: no associative arrays, `mapfile`, or `${var,,}`. Use only the options that the BSD and GNU versions of a tool share: no `sed -i`, `grep -P`, `date -d` or `-v`, `stat -c` or `-f`, `readlink -f`, `find -printf`, or `xargs -r`. A program the script exists to drive, such as `git` or `gh`, is fine.
- Unless TypeScript and shell both carry a real cost, such as a library that exists only in Python, do not use Python. An extension that a tool loads in its own language, such as a pandoc Lua filter, stays in that language.
- Test a script the way you test application code. Write unit tests for its own logic, such as parsing, decisions, and data transforms, and none for code that only calls other programs. A test uses fakes, never the network or a real account.
- After changing a shell script, check it with `pnpm dlx shellcheck@4 <changed shell scripts>`.

## AI Tooling

### Canonical files

Some agent tools expect configuration at tool-specific paths. Keep one canonical file per concern and use the established symlinks instead of maintaining mirrored copies independently.

- **Skills:** `.agents/skills/` is canonical. `.claude/skills` symlinks to it. Create and edit skills only in the canonical tree.

### Skills

Installed local skills are:

- `review-spelling-words`
- `review-track-comments`
- `update-dependencies`

Always read the relevant `SKILL.md` before acting on a task the skill covers. Do not reference a skill without reading its file first.
