# Contributing

Thanks for contributing. This guide covers how to set up the project, the conventions the code follows, and how a change gets released.

**Working on your first pull request?** You can learn how from the [First Contributions guide](https://github.com/firstcontributions/first-contributions).

## Project Setup

You need Node.js 26 and pnpm 12. `.nvmrc` names the Node.js version, and with direnv, `.envrc` switches to it through nvm. Install pnpm with its standalone script or with `npm install --global pnpm`. Node.js no longer ships Corepack.

1. Fork and clone the repository.
1. Run `pnpm ci` to install the dependencies.
1. Create a branch for your pull request with `git checkout -b pr/your-branch-name`.

> Tip: Keep your `main` branch pointing at the original repository, and make pull requests from branches on your fork. To set this up, run:
>
> ```sh
> git remote add upstream https://github.com/dimazuien/react-viewport-height.git
> git fetch upstream
> git branch --set-upstream-to=upstream/main main
> ```
>
> The first command adds the original repository as a remote called `upstream`. The second fetches it, and the third makes `git pull` on your `main` branch pull from `upstream/main`. Base your pull request branches on that `main` branch.

### Repository Map

```text
src/
├── index.ts               # Public exports
├── useVH.ts               # The hook
└── useVH.test.tsx         # Its tests
test/ssr.test.ts           # The SSR import test, run against the build
docs/index.md              # The user documentation
.agents/skills/            # The agent skills, which AGENTS.md lists
```

### Common Commands

| Command | What it does |
| --- | --- |
| `pnpm build` | Builds `dist/` with tsdown and checks the package with publint and arethetypeswrong. |
| `pnpm build:watch` | Rebuilds on every change. |
| `pnpm size` | Checks the built package against its size limit. Run `pnpm build` first. |
| `pnpm verify` | Applies the ESLint and Prettier fixes, then runs the type check, the Markdown and spelling checks, and the tests with coverage. It stops at the first failure. |
| `pnpm typecheck` | Type-checks the repository. |
| `pnpm typecheck:watch` | Type-checks on every change. |
| `pnpm lint` | Runs ESLint and fixes what it can. |
| `pnpm lint:markdown` | Lints the Markdown files. |
| `pnpm lint:spelling` | Checks spelling with cspell. |
| `pnpm format` | Formats the repository with Prettier. |
| `pnpm test` | Runs the tests once. |
| `pnpm test:coverage` | Runs the tests with coverage. |
| `pnpm test:ssr` | Runs the SSR import test against the built package. Run `pnpm build` first. |
| `pnpm test:watch` | Reruns the tests on every change. |
| `pnpm reset` | Deletes `node_modules` and the generated output. |

In VS Code, each command is also a task. With the recommended `actboy168.tasks` extension, the tasks of the development flow show as status bar buttons, and `pnpm: all` runs every watch task in split panes.

## Coding Conventions

### General

- cspell checks spelling against the en-US dictionaries. Add a legitimate term it flags to `cspell.json`.
- Use only JavaScript features that Baseline lists as widely available. ESLint checks the source against that list, and `tsdown.config.ts` compiles the syntax for the same browsers, so both move forward with Baseline.
- The package's public API is its exports, its peer dependency ranges, its published files, and the behavior `docs/index.md` documents. A change to it updates `README.md` and `docs/index.md` in the same pull request, and its commit type follows [Versioning and Publishing](#versioning-and-publishing).
- When you add, rename, or remove a `package.json` script, update `.vscode/tasks.json` in the same change. It holds a `pnpm: <script>` task for each script a developer runs by hand, and none for `prepare` or `release`. Only the tasks of the development flow show in the status bar. Every other task sets `options.statusbar.hide`. A watch-mode script gets a second task, `pnpm: <script> (split)`, which runs it in the shared `main` terminal group, shows in the status bar in place of the plain task, and joins `pnpm: all`.

### File Layout

- Name a module's files after it: `useVH.ts` and `useVH.test.tsx`. Add no `index` files. Only `src/index.ts`, the package's entry, keeps that name. Export a new public module from it.
- Keep a module without parts in one file. Give a module with parts a folder of its name, with its main file inside: `useVH/useVH.ts`.
- Put a module's parts directly in its folder. Don't group them in `components/`, `hooks/`, `utils/`, or any other category folder.
- When another module needs a module's helper, hook, or child component, move it to the nearest folder that holds both. Types and constants stay with their module.
- Import the file, never the folder, and add no barrel re-exports.

### Bundle Size

`.size-limit.ts` caps the size of the ESM build, minified and compressed with Brotli, without the peer dependencies. The limit is the current size, so any growth fails `pnpm size`.

- When a change shrinks the package, lower the limit to the new size in the same change.
- When a change grows it on purpose, raise the limit in the same change, and say why in the pull request.

### Dependencies

- `pnpm-workspace.yaml` holds the supply-chain policy. pnpm installs a version only after it has been published for three days, and rejects a version with weaker trust evidence than an earlier release. Every exception there carries a reason and an exit condition, in the block comment above its list.
- Use only the APIs that every version in the peer dependency ranges has. Widening a range is a `feat`, and narrowing one is a breaking change.
- Toolchain and batch dependency updates follow the `update-dependencies` agent skill. Dependabot opens a pull request for each security update.

### TRACK Comments

Reserve a `TRACK:` comment for a necessary change that something outside the repository blocks, such as an upstream bug or an unreleased fix.

- Place the comment directly beside the workaround or pin it explains.
- State the action to take and the condition that makes it possible. Link the upstream issue or pull request where one exists.
- Once the condition is met and the fix is installed, remove the comment together with the workaround.

```ts
// TRACK: Remove this workaround when https://github.com/owner/project/issues/123
// is fixed and the fixing release is installed.
```

### TypeScript

- `strict` is on. Resolve a type error by narrowing or by making the type say what is true. Unless the assertion genuinely holds, don't reach for `!` or `as`, and when you do, leave a comment saying why.

## Testing

- Use Vitest and Testing Library, and keep each test file next to the code it tests.
- Test observable behavior rather than implementation details.
- Coverage must stay at 100%. `pnpm test:coverage` fails below it.
- The unit tests run in jsdom, which provides a `window`. `test/ssr.test.ts` checks that the package also imports and renders where there's none, as in server rendering. It loads the build, ESM and CommonJS, in Node, and renders it with `react-dom/server`. Node's own test runner runs it, so no transform stands between Node and the build.

## Commits and Pull Requests

### Commits

Commit messages follow [Conventional Commits](https://conventionalcommits.org). The Git hooks in `.husky/` check each message with commitlint, open a Commitizen prompt in interactive shells, and run `lint-staged.config.ts` on the staged files. Expect the pre-commit hook to rewrite the files it can fix.

### Versioning and Publishing

Pull requests merge into `main` by rebase or squash. A squash merge of several commits takes the pull request's title as its subject, so give each pull request a Conventional Commits title.

[semantic-release](https://github.com/semantic-release/semantic-release) publishes a release from every push to `main` that contains a `feat`, a `fix`, or a breaking change. A `feat` makes a minor release, a `fix` a patch, and a breaking change a major one. The package goes to npm through trusted publishing, with a provenance attestation, and the notes go to `CHANGELOG.md` and the GitHub release.

### Pull Request Checklist

Before opening or updating a pull request:

- run `pnpm verify`, and when the change touches `src/`, `package.json`, or the build configuration, `pnpm build`, `pnpm size`, and `pnpm test:ssr`
- update the documentation for changed behavior
- describe the testing you did

`.github/workflows/ci.yml` runs the checks on every push, and `.github/workflows/codeql-analysis.yml` scans the code with CodeQL.

## Where Docs Go

- `README.md` is the package's page on npm, for its users: what it does, and how to install and use it. `docs/index.md` documents it in full.
- This guide is for everyone who changes the package, by hand or with an AI tool: the setup, the layout, and the conventions.
- `AGENTS.md` holds only what AI tools need beyond this guide, such as their quality gates and skills, and points here for the rest.
- Each fact lives in one of them. The others point to it instead of repeating it.

## Security

If you discover a vulnerability, follow the process in [SECURITY.md](./SECURITY.md).

## Other Ways to Help

Have a look at the [open issues](https://github.com/dimazuien/react-viewport-height/issues), and respond to questions, bug reports, and feature requests.
