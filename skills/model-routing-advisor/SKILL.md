---
name: model-routing-advisor
description: Rank approved models satisfying all required capabilities by supplied estimated cost under an explicit budget.
---

# model-routing-advisor

Input `model-options` → output `model-recommendation`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "required": [
    "vision"
  ],
  "budget": 1,
  "models": [
    {
      "id": "m",
      "approved": true,
      "capabilities": [
        "vision"
      ],
      "cost": 0.5
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "recommended": "m"
}
```
