
# @rosen-bridge/token-icons

Token icon assets used across Rosen applications.

## Overview

This package provides token icons for Rosen applications. It contains SVG and PNG assets that are processed and exported as SVG files for use across the project.

## Structure

- `src/` - Source token icons in SVG or PNG format.
- `dist/` - Generated SVG files. Do not modify manually.

## Icon Guidelines

- Prefer SVG icons; use PNG only when an SVG is unavailable.
- Icons may be monochrome or full-color.
- Place all source icon files directly in `src/`.
- Use descriptive filenames matching the corresponding token identifiers.
- Ensure each icon represents the correct token and uses the appropriate branding.
- Use valid SVG files without scripts or embedded external resources.
- PNG files must be valid and have readable image dimensions.

## Adding Icons

1. Find the official icon for the corresponding token.
2. Prefer SVG format. If unavailable, use PNG.
3. Name the file according to the token identifier.
4. Place the file directly in `src/`.
5. Run the package build to generate the distribution files.
6. Verify that the generated icon is available in `dist/`.

## Important Rules

- Never skip the build process after adding or modifying source icons.
- Do not use an icon belonging to a different token, even if its name or appearance is similar.

## Development

- `npm run build` - Generate distribution files.
- `npm run lint` - Check and automatically fix code and formatting.
- `npm run lint:check` - Check code and formatting without modifying files.