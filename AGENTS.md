# AGENTS.md

--------

## Project Overview

Rosen Bridge is a cross-chain bridge platform that enables the transfer of assets between different blockchains.

This repository contains the main applications, related services, blockchain network implementations, wallet integrations, and shared packages used across the Rosen ecosystem.

The project is managed as a Monorepo, and its codebase is primarily developed using **TypeScript**. **npm** is used for package and dependency management.

------

## Project Structure

The repository is organized into the following top-level directories:

| Directory | Description |
|---|---|
| `apps/` | Contains the main applications and services, including Rosen, Guard, and Watcher. |
| `docker/` | Contains Docker-related configurations and resources. |
| `networks/` | Contains blockchain network implementations and shared network functionality. |
| `packages/` | Contains shared libraries, utilities, components, and reusable packages. |
| `patches/` | Contains patches applied to project dependencies. |
| `wallets/` | Contains wallet integrations and implementations. |

### Shared Packages (`packages/`)

| Package | Description |
|---|---|
| `asset-aggregator` | Aggregates asset information and data. |
| `asset-data-adapter` | Fetches and normalizes asset information across multiple blockchains. |
| `constants` | Contains shared constants used across Rosen UI applications. |
| `data-source` | Provides data source implementations for use across UI applications. |
| `icons` | Provides a React icon set based on Unicons. |
| `public-status` | Contains the core logic for public status functionality. |
| `rosen-statistics` | Provides Rosen statistics functionality. |
| `rosen-statistics-entity` | Contains Rosen statistics entities and migrations. |
| `swr-helpers` | Provides shared SWR helper utilities for Rosen UI applications. |
| `token-icons` | Provides token icons used in Rosen applications. |
| `types` | Contains shared TypeScript types used across Rosen UI applications. |
| `ui-kit` | Provides reusable UI components and utilities for Rosen projects. |
| `utils` | Contains shared utility functions for Rosen UI applications. |


## Development Commands

- `npm run bootstrap`: Builds all workspace packages except applications under `apps/`. This command must complete successfully without errors before proceeding with development tasks that depend on the built packages.
- `npm run lint:check`: Checks code using Biome without modifying files.
- `npm run lint`: Checks and automatically fixes code using Biome.
- `npm run type-check`: Runs TypeScript type checking across all workspaces.

## Dependency Management

- This project exclusively uses **npm** for package and dependency management. Do not use pnpm, Yarn, Bun, or other package managers.
- Do not install any package unless explicitly instructed to do so.
- Do not update, upgrade, downgrade, remove, or replace existing packages without explicit instruction.
- Do not modify dependency versions, package configurations, or lockfiles unless explicitly requested.
- Do not run commands such as `npm audit fix` that may automatically modify dependencies.
- Do not change the project's package manager, package manager version, or dependency-management strategy.
- If a dependency change seems necessary, explain why and ask for approval before making any changes.

## Development Guidelines

- Before making any changes, inspect the relevant code and understand the existing implementation.
- Follow the project's existing architecture, coding patterns, and conventions.
- Avoid unnecessary changes or modifications outside the scope of the requested task.
- Keep changes focused, minimal, and consistent with the surrounding code.
- Use TypeScript and follow the existing project standards.
- Reuse existing components, utilities, and shared packages whenever appropriate instead of introducing duplicate implementations.
- Do not assume how something works; verify it by examining the relevant code.
- Do not refactor unrelated code unless explicitly requested.

### Commit Message Guidelines

- Do not create a commit unless explicitly instructed to do so.
- After completing the task, suggest a suitable commit message as a recommendation.
- Keep commit messages short, simple, and easy to understand.
- Clearly describe the main purpose of the changes.
- Avoid unnecessary technical details and lengthy descriptions.
- If the changes are primarily related to a specific application, mention it at the end of the commit message using `in <application name>` (e.g., `in rosen app`).

## Error Reporting

- **Report Actual Errors:** Report every error encountered during a task, even if it does not prevent further progress.
- **Provide Sufficient Context:** When reporting an error, include its message, the affected area, and the possible cause whenever possible.
- **Do Not Hide Errors:** Never ignore, suppress, or work around errors through unrelated changes.
- **Stop When Necessary:** If an error prevents you from proceeding correctly, do not continue with assumptions or uncertain changes. Report the issue instead.
- **Be Transparent About Results:** Clearly state what was completed successfully, what encountered errors, and what remains unfinished.
- **Verify Before Claiming Success:** Never claim that a command or operation succeeded unless its result has been verified.

## Available Skills


- `rosen-add-icon` — `.agents/skills/rosen-add-icon/SKILL.md` — Add new SVG icons to `packages/icons`.