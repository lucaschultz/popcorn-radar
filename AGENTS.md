# Agent Instructions

Make sure to follow these guidelines when writing code for this project. Guidelines are expressed using the [RFC2119](https://www.ietf.org/rfc/rfc2119.txt) keywords: **MUST**, **MUST NOT**, **SHOULD**, **SHOULD NOT** and **MAY**. These keywords are used to indicate the level of obligation for each guideline.

## Project

This is an Astro project, use the "Astro docs" MCP server for any questions about Astro's APIs, features, or best practices. You can also use the `astro` skill to get quick answers about Astro's usage, configuration, and common workflows.

## Code Style

In addition to the following guidelines, all code **MUST** adhere to the checks defined in the `check` script of `package.json`, which includes type checking, linting, formatting, and spell checking.

- **MUST NOT use excessive comments.** If the code is not self-explanatory, refactor it to be more clear instead of adding comments. Only add comments if there is a non-obvious reason for a particular implementation choice that cannot be easily refactored for clarity.
- **MUST use descriptive variable and function names** that clearly indicate their purpose and usage. Avoid using generic names like `data`, `info`, or `temp`. Don't use abbreviations unless they are widely recognized and unambiguous (e.g., `id` for identifier). The goal is to make the code as readable and self-explanatory as possible. Use the naming cheat sheet provided in the `naming-cheat-sheet` skill for guidance on naming conventions and best practices.
- **SHOULD NOT use type assertions** (e.g., `as Type` or `as unknown as Type`) unless absolutely necessary. Instead, strive to write code that is type-safe and can be properly inferred by the TypeScript compiler. If you find yourself needing to use type assertions frequently, it may be a sign that your code could benefit from better type definitions or refactoring to improve type safety.
- **SHOULD NOT use the `any` type.** The use of `any` defeats the purpose of using TypeScript and can lead to runtime errors. If you find yourself needing to use `any`, consider whether there is a more appropriate type that can be used instead, or if the code can be refactored to avoid the need for `any`.
- **SHOULD NOT use ignore comments** (e.g., `// @ts-ignore` or `// biome-ignore ...`). These comments can hide potential issues in the code and make it harder to maintain. If you encounter a situation where you think an ignore comment is necessary, take a step back and consider if there is a better way to address the underlying issue without resorting to ignoring type or lint errors.

## Validating Code

After writing code, validate that it conforms to the code standards of this project. You don't need any additional validation steps after the ones described here unless explicitly requested. Run `pnpm check` in the terminal, which will execute the following checks:

- The **type checker** to ensure there are no type errors (`pnpm typecheck`).
- The **linter** to ensure there are no linting errors (`pnpm lint:fix`).
- The **formatter** in check mode to ensure the code is properly formatted (`pnpm format`).
- The **unused code checker** to ensure there are no unused files or exports (`pnpm knip`).
- The **spell checker** to ensure there are no spelling errors (`pnpm spellcheck`). If you have a good reason to use a word that is flagged as a spelling error (e.g., a technical term, acronym, or domain-specific jargon), you can add it to the custom dictionary in `project-words.txt` to prevent it from being flagged in the future.

If any of these steps fail, you must fix the issues before considering the code complete.

## Tool Selection

- **MUST prefer built-in tools over shell commands, Python and Node.js scripts** when exploring or manipulating the codebase. For example, don't use `find` or `grep` shell commands to search for files or content in the codebase when built-in tools of editor AI integration are available.
