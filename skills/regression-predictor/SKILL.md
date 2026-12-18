---
name: regression-predictor
description: Rank changed areas by historical issue count plus reopened cases. Heuristic priority, not a probability.
---

# regression-predictor

Input `defect-history` → output `historical-risk`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "changes": [
    "cart"
  ],
  "defects": [
    {
      "id": "D",
      "area": "cart",
      "test": "T",
      "fixed": "b1",
      "reopened": true
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "ranking.0.score": 2
}
```
