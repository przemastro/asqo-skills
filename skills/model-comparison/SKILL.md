---
name: model-comparison
description: Compare mean scores only across cases shared by every model. Use one score in the range zero to one per case.
---

# model-comparison

Input `graded-runs` → output `paired-scores`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "runs": [
    {
      "model": "m1",
      "id": "a",
      "score": 1
    },
    {
      "model": "m2",
      "id": "a",
      "score": 0.5
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "ranked.0.model": "m1"
}
```
