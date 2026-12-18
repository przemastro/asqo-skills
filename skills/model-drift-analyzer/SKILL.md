---
name: model-drift-analyzer
description: Measure signed and absolute mean changes for paired benchmark scores. No statistical significance claim.
---

# model-drift-analyzer

Input `paired-grades` → output `grade-drift`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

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
  "meanAbsolute": 0.75
}
```
