---
name: invisible-requirements
description: Generate clarification questions for undocumented cancellation, retry and offline behavior. No implied acceptance criteria.
---

# invisible-requirements

Input `action-inventory` → output `implicit-questions`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "actions": [
    "save",
    "search"
  ],
  "documented": [
    "save:offline"
  ]
}
```

## Expected fields (dot paths)

```json
{
  "questions.length": 5
}
```
