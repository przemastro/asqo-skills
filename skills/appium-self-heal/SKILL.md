---
name: appium-self-heal
description: Diagnose a failing Appium locator and propose a minimal, evidence-backed repair. Use after a reproducible locator failure when current UI evidence can be compared with the test's expected target.
---

# Appium Self-Heal

## Inputs

- Failing test, locator, error, and run ID.
- Current screen/accessibility hierarchy or approved inspector snapshot.
- Existing page/screen object and locator conventions.

## Procedure

1. Reproduce or inspect the failure evidence without repeating unsafe actions.
2. Determine whether the cause is a changed locator, changed behavior, timing, test data, environment, or adapter failure.
3. Compare candidate elements using semantic attributes and surrounding context. Require evidence that a replacement is the same intended control.
4. Prefer one minimal locator change. Do not mask an assertion failure or weaken the expected result.
5. Show the old locator, proposed locator, evidence, confidence, and affected tests.
6. Ask for approval before modifying code or updating shared locator records.
7. After approval, make the smallest change and request a focused verification run. Record whether the repair passed or was rejected.

## Outputs

- Failure classification and supporting evidence.
- Proposed locator change with confidence and impact.
- Human approval request when a code or shared-data write is needed.
- Verification outcome when a focused rerun is authorized.

## Requirements

- Capabilities: test log read; screen/accessibility inspection; optional code authoring.
- Side effects: read by default; file_write only after approval.
- Approval: always required before applying a proposed repair.

## Stop conditions

Do not auto-heal when multiple candidate controls are plausible, the screen indicates a behavior change, the assertion itself is in doubt, or evidence is stale.
