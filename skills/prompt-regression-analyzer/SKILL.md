---
name: prompt-regression-analyzer
description: Identify per-case grade regressions across two prompt versions with optional absolute tolerance.
---

# prompt-regression-analyzer

Input `paired-grades` → output `prompt-regressions`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "cases": [
    {
      "id": "Q1",
      "before": 1,
      "after": 0.5
    },
    {
      "id": "Q2",
      "before": 0,
      "after": 1
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "regressions.0.id": "Q1"
}
```
