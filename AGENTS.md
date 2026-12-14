# AGENTS.md

--------

## Project Overview

Rosen Bridge is a cross-chain bridge platform that enables the transfer of assets between different blockchains.

This repository contains the main applications, related services, blockchain network implementations, wallet
integrations, and shared packages used across the Rosen ecosystem.

The project is managed as a Monorepo using **npm Workspaces** and **Turborepo**, with **npm** as its package manager.
Its codebase is primarily developed using **TypeScript**.

------

## Project Structure

The repository is organized into the following top-level directories:

| Directory   | Description                                                                       |
|-------------|-----------------------------------------------------------------------------------|
| `apps/`     | Contains the main applications and services, including Rosen, Guard, and Watcher. |
| `networks/` | Contains blockchain network implementations and shared network functionality.     |
| `packages/` | Contains shared libraries, utilities, components, and reusable packages.          |
| `wallets/`  | Contains wallet integrations and implementations.                                 |

### Main Applications (`apps/`)

The `apps/` directory contains the main applications and services of the Rosen ecosystem:

- **`rosen`**: The primary application of the project and the main public-facing bridge platform used by end users to
  interact with Rosen Bridge. It is built with Next.js and includes the user interface and backend functionality.
- **`guard`**: A dashboard for monitoring and interacting with a running Guard service. It is built with Next.js.
- **`watcher`**: A dashboard for monitoring and interacting with a running Watcher service. It is built with Next.js.
- **`rosen-service`**: A backend service responsible for scanning blockchain networks and updating the database. It is
  built with Node.js.

### Shared Packages (`packages/`)

| Package                   | Description                                                           |
|---------------------------|-----------------------------------------------------------------------|
| `asset-aggregator`        | Aggregates asset information and data.                                |
| `asset-calculator`        | Provides asset calculation functionality.                             |
| `asset-data-adapter`      | Fetches and normalizes asset information across multiple blockchains. |
| `constants`               | Contains shared constants.                                            |
| `data-source`             | Provides data source implementations.                                 |
| `event-list-view`         | Provides reusable components for displaying event lists.              |
| `icons`                   | Provides a React icon set based on Unicons.                           |
| `public-status`           | Contains the core logic for public status functionality.              |
| `rosen-statistics`        | Provides statistics functionality.                                    |
| `rosen-statistics-entity` | Contains statistics entities and migrations.                          |
| `swr-helpers`             | Provides shared SWR helper utilities.                                 |
| `token-icons`             | Provides token icons.                                                 |
| `types`                   | Contains shared TypeScript types.                                     |
| `ui-kit`                  | Provides reusable UI components and utilities.                        |
| `utils`                   | Contains shared utility functions.                                    |

## Development Commands

### Shared Commands

The following commands are available in workspace packages and applications:

- `npm run lint:check`: Checks code using Biome without modifying files.
- `npm run lint`: Checks and automatically fixes code using Biome.
- `npm run type-check`: Runs TypeScript type checking for the current workspace.

### Root Commands

The root `package.json` defines the following command:

- `npm run bootstrap`: Builds all workspace packages and their dependencies, excluding applications under `apps/`. Run
  this command successfully before development tasks that depend on built packages.

### Application Commands

Each application may define its own commands depending on its requirements.

- `npm run bootstrap`: Builds the dependencies required by the current application using Turborepo. Each application
  uses its own package filter.
- `npm run build`: Builds the application.
- `npm run dev`: Starts the application in development mode.
- `npm run start`: Starts the built application or serves its static output, depending on the application.

## Testing

- Tests use Vitest.
- Run tests in a specific workspace:
  `npm run test`
- Run tests across all workspaces from the repository root:
  `npm run test`
- Use the `rosen-testing` skill for detailed testing guidelines.
- Follow the testing guidelines in `.agents/skills/testing`.

## Dependency Management

- Do not install, update, downgrade, remove, replace, or modify dependencies, package configurations, or lockfiles
  unless explicitly instructed. Avoid commands that may automatically modify dependencies, such as `npm audit fix`.
- If a dependency change is necessary, explain the reason and ask for approval before proceeding.

## Development Guidelines

- Before making changes, inspect the relevant code and understand the existing implementation.
- Follow the project's architecture, coding patterns, conventions, and TypeScript standards.
- Keep changes focused and minimal. Avoid unnecessary modifications outside the scope of the requested task.
- Reuse existing components, utilities, and shared packages whenever possible instead of introducing duplicate
  implementations.
- Do not refactor unrelated code unless explicitly requested.
- Do not create commits unless explicitly instructed to do so.
- Do not delete files or directories unless explicitly requested by the user.
- Avoid using destructive commands such as `rm` or `rm -rf` for cleanup.

## Commits

- Never create a commit unless explicitly instructed by the user.
- When instructed, suggest a commit message using the format: `<type>: <short description> in <app name>` (e.g.,
  `fix: handle empty asset list in rosen app`).
- Keep commit messages short and focused on the main purpose.

## Error Reporting

- **Report Actual Errors:** Report every error encountered during a task, even if it does not prevent further progress.
- **Provide Sufficient Context:** When reporting an error, include its message, the affected area, and the possible
  cause whenever possible.
- **Do Not Hide Errors:** Never ignore, suppress, or work around errors through unrelated changes.
- **Stop When Necessary:** If an error prevents you from proceeding correctly, do not continue with assumptions or
  uncertain changes. Report the issue instead.
- **Be Transparent About Results:** Clearly state what was completed successfully, what encountered errors, and what
  remains unfinished.
- **Verify Before Claiming Success:** Never claim that a command or operation succeeded unless its result has been
  verified.

## Code Style

- Follow the project's Biome configuration (`biome.json`) for formatting, linting, and import organization.
- Use PascalCase for file names (e.g., `TestFile.tsx`).
- Use arrow functions instead of function declarations.

## Boundaries

### Always do (no approval needed)

- Read source files and inspect the codebase before making changes.
- Run `lint:check`, `type-check`, and tests on changed files.
- Report errors and suggest improvements.

### Ask first (requires approval)

- Delete files or directories.
- Create commits or push to remote.
- Refactor unrelated code.
- Any dependency change (see Dependency Management).

### Never do

- Delete files with `rm`, `rm -rf`, or similar destructive commands.
- Commit `.env` files or secrets.
- Push directly to `main`.