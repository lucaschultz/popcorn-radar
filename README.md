# Astro Boilerplate

This is a minimal [Astro](https://docs.astro.build/en/concepts/why-astro/) boilerplate for starting a new site quickly.

The installed tools where chosen for speed and developer convenience, but also to enforce a high code quality bar. The included `check` script runs all the necessary checks to ensure that the code is type-safe, properly formatted, free of linting errors, and has no spelling mistakes.

The `.vscode/` directory includes settings and recommended extensions for working with this codebase in VSCode.

## Installed tools

| Tool | What it does |
| --- | --- |
| [TypeScript](https://www.typescriptlang.org) | Adds type checking for your source files |
| [Biome](https://biomejs.dev/guides/getting-started/) | Handles formatting and linting |
| [Knip](https://knip.dev) | Finds unused files, exports, and dependencies |
| [CSpell](https://cspell.org) | Checks the repository for spelling issues |

## Scripts

| Script | Tool used | What it does |
| --- | --- | --- |
| `pnpm dev` | Astro | Starts the local development server |
| `pnpm build` | Astro | Builds the production site into `dist/` |
| `pnpm preview` | Astro | Serves the production build locally for a final check |
| `pnpm astro` | Astro | Runs Astro CLI commands like `astro check` or `astro add` |
| `pnpm typecheck` | Astro check | Type-checks the project |
| `pnpm lint` | Biome | Checks formatting and lint rules |
| `pnpm lint:fix` | Biome | Applies lint fixes |
| `pnpm format` | Biome | Writes formatting changes |
| `pnpm format:check` | Biome | Verifies formatting without writing |
| `pnpm knip` | Knip | Reports unused code and exports |
| `pnpm spellcheck` | CSpell | Checks spelling across the repository |
| `pnpm check` | Astro, Biome, Knip, CSpell | Runs the full verification suite |
| `pnpm check:fix` | Astro, Biome, Knip, CSpell | Runs the same checks with fixable steps applied |

## Getting started

1. Clone this boilerplate into a new repository or use the GitHub ["Use this template" button](https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-repository-from-a-template) to create a new repository based on this boilerplate.
2. Install dependencies with `pnpm install`.
3. Update `package.json` with your project name and author details.
4. Run `pnpm dev` and open `http://localhost:4321` to see the default homepage.
5. Start building your site 🧑‍🚀🚀
