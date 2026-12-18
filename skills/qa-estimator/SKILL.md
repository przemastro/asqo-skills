---
name: qa-estimator
description: Estimate QA hours using three-point PERT assumptions and explicit contingency. No inferred team velocity.
---

# qa-estimator

Input `task-estimates` → output `effort-estimate`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "tasks": [
    {
      "id": "QA-1",
      "low": 1,
      "likely": 2,
      "high": 3
    }
  ],
  "bufferPercent": 10
}
```

## Expected fields (dot paths)

```json
{
  "hours": 2.2
}
```
