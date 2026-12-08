---
name: gherkin-to-appium
description: Convert approved, atomic Gherkin scenarios into maintainable Appium automation with traceable assertions and stable locators. Use when implementing mobile test automation from a reviewed scenario set.
---

# Gherkin to Appium

## Inputs

- Human-approved Gherkin scenarios and their IDs.
- Appium project conventions, language, framework, and device capabilities.
- Application map and locator evidence.

## Procedure

1. Confirm the scenario set is approved and the target test environment is explicit.
2. Map each Given/When/Then to a reusable page/screen action and an observable assertion.
3. Prefer accessibility ID and stable semantic selectors. Avoid brittle coordinates unless the adapter contract requires them and the limitation is recorded.
4. Keep test intent in scenarios and platform mechanics in page/screen objects or helpers.
5. Add setup/cleanup only within the approved test data scope. Make cleanup safe to rerun.
6. Preserve scenario IDs in test names or metadata for traceability.
7. Report unresolved steps, ambiguous expected results, and locator uncertainty instead of inventing behavior.
8. Request approval before writing to a protected branch, external test-management system, or shared environment.

## Outputs

- Proposed Appium test implementation aligned to the project conventions.
- Scenario-to-test mapping.
- Locator evidence and unresolved assumptions.
- Suggested verification command and expected artifacts.

## Requirements

- Capabilities: code authoring; repository read; optional Appium project conventions.
- Side effects: file_write in the approved workspace.
- Approval: required before external_write or protected-branch changes.

## Stop conditions

Stop if no project conventions or target platform can be established, the scenario is not approved, or the required action would affect production data.
