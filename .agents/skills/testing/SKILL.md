---
name: testing
description: Guidelines for writing, modifying, and reviewing TypeScript unit tests in this monorepo, following RCS-001.
---

# Testing

## When to Use

Use this skill when:
- Writing new unit tests.
- Modifying or refactoring existing tests.
- Reviewing test implementations.
- Fixing bugs that require regression tests.

## Reference Guide

The complete testing standard is available in [RCS-001](references/rcs-001.md).

Consult the relevant sections of RCS-001 depending on the task:

| Task | RCS-001 Section |
|---|---|
| Understanding the testing standard and its scope | Description, Packages |
| Test directory structure and file organization | Structure |
| Test documentation requirements | Test Document |
| Test data organization and utilities | Implementation → Test Data |
| Mocking functions, classes, and dependencies | Implementation → Mocking |
| Assertions and verifying test results | Implementation → Result Checking |
| Shared setup and cleanup between tests | Implementation → After and Before Each |
| Global test configuration and setup | Implementation → Global setup |

Before writing, modifying, or reviewing tests:
1. Identify the relevant sections using this guide.
2. Read the corresponding sections in RCS-001.
3. Follow the requirements defined in those sections.
4. Consult additional sections when the task involves multiple testing concerns.

RCS-001 is the authoritative reference. This guide does not replace or override it.

## Running Tests

- Run tests in a specific workspace using `npm run test` from that workspace.
- Run tests across all workspaces using `npm run test` from the repository root.

## Gotchas  //TODO

TODO: