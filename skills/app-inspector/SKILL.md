---
name: app-inspector
description: Explore a web or mobile application and create a structured, evidence-linked application map. Use during initial discovery, after major navigation or UI changes, or when the Orchestrator requests Level 1 diagnostics.
---

# App Inspector

## Inputs

- Application name and approved target URL or device/application identifier.
- Environment and explicit action scope.
- Connected adapter capabilities and any known test account constraints.
- Optional prior application map and QA knowledge.

## Procedure

1. Confirm the target and environment match the approved mission. Do not navigate to an unapproved host or change data.
2. Inspect the starting screen and identify visible navigation, primary actions, forms, and state indicators.
3. Explore one route at a time. Record the route/action, resulting screen, meaningful state, and evidence reference.
4. Prefer read-only exploration. Do not submit, purchase, delete, send, publish, or change account/security settings without a specific approval gate.
5. Mark inaccessible, ambiguous, or untested areas explicitly. Do not infer hidden behavior from labels alone.
6. Summarize the application map and confidence. Link every material observation to a screenshot, accessibility snapshot, DOM snapshot, or run event.

## Outputs

- Navigation map with stable screen/route IDs.
- Screen inventory and observed controls.
- Important state transitions and visible validations.
- Access gaps, constraints, and questions for the human.
- Evidence references and confidence per observation.

## Requirements

- Capabilities: screenshot or screen inspection; browser DOM/accessibility data when available; device accessibility data for mobile.
- Side effects: read; browser_action or device_action only inside the approved exploration scope.
- Approval: ask before external writes, destructive actions, account changes, or any action beyond the mission scope.

## Stop conditions

Stop and return control if the target identity is uncertain, an authentication challenge requires human input, the adapter reports unsupported controls, or an action would exceed the approved scope.
