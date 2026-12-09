---
name: rosen-add-icon
description: Add new SVG icons to the Rosen UI icon package. Use when adding, importing, or updating icons in packages/icons.
---

# Adding Icons to Rosen UI

This skill defines the conventions and workflow for adding SVG icons to `packages/icons`.

## 1. Inspect Existing Icons

Before adding an icon:

- Inspect the existing SVG files in `packages/icons/src/`.
- Find icons similar in purpose or category to the new icon.
- Follow the existing naming, structure, and SVG conventions.
- Determine whether the new icon is a general UI icon or a network/brand icon.
- Check for existing icons that may already serve the same purpose.

Do not assume that every icon follows the same SVG structure.

## 2. File Location and Naming

- Place general UI icons directly under `packages/icons/src/`.
- Place blockchain network icons under `packages/icons/src/networks/`.
- Use kebab-case for SVG filenames.
- The generated React component name is derived from the SVG filename in PascalCase.
    - `wallet.svg` → `Wallet`
    - `bitcoin-runes.svg` → `BitcoinRunes`
- The export generator derives component names from filenames, not directory paths.
- Check for duplicate generated component names before adding an icon, including conflicts between different directories.

## 3. SVG Conventions

### General UI Icons

Follow these conventions for general UI icons:

- Use `xmlns="http://www.w3.org/2000/svg"` on the root element.
- Use `viewBox="0 0 24 24"`.
- Prefer a single direct `<path>` with a compound `d` attribute.
- Use `<circle>` when geometrically appropriate.
- Use `<g>` only when grouping or transformations are needed.
- Omit explicit color and styling attributes. Monochrome icons should rely on default SVG fill behavior.
- Do not use `stroke`, `style`, CSS classes, or fixed `width` and `height` attributes.
- Avoid unnecessary metadata, comments, definitions, gradients, masks, and clipping elements.

### Network and Brand Icons

Network icons may require different structures to preserve their original branding.

- Follow the visual identity and colors of the original logo.
- Multiple `<path>` elements, `<circle>`, and `<g>` are allowed when needed.
- Explicit `fill` colors are allowed when required by the logo.
- Use geometric transformations when necessary.
- Prefer `viewBox="0 0 24 24"` when it preserves the logo correctly. Use another viewBox only when required by the original artwork.
- Keep the SVG structure as simple as possible.
- Avoid unnecessary metadata, undefined classes, and unused attributes.

### General SVG Restrictions

- Do not introduce `<style>` blocks or inline `style` attributes.
- Do not use stroke-based artwork unless an existing project convention explicitly requires it.
- Do not copy unnecessary attributes or metadata from downloaded SVG files.
- Clean and normalize external SVGs to match the appropriate project conventions before adding them.

## 4. Naming and Export Generation

The package generates its public React component exports automatically.

- Do not manually edit `packages/icons/src/index.ts` to add an icon.
- Do not manually create or modify generated export entries.
- Ensure the SVG filename produces the intended PascalCase component name.
- Check for duplicate component names before running the build.

## 5. Build and Validation

After adding the SVG:

1. Run the package build from `packages/icons/` using `npm run build`.
2. Ensure the build completes successfully.
3. Confirm that the generated `src/index.ts` contains the expected export.
4. Confirm that the build output in `dist/` includes the generated icon.
5. Inspect the Git diff to ensure only expected files have changed.

Do not install, update, remove, or replace dependencies.

## 6. Generated Files

The package build generates or updates:

- `packages/icons/src/index.ts`
- `packages/icons/dist/`

Treat these as generated files. Do not edit them manually.

Do not modify `package.json`, build configuration, TypeScript configuration, or SVG declarations unless explicitly requested.

## 7. Project Workflow

- Follow the repository's root `AGENTS.md` instructions.
- Follow the project's Changeset and Git guidelines when completing the task.
- Do not commit unless explicitly instructed.
- Report the added icon, its generated component name, and the build result.