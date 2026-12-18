---
name: risk-based-testing
description: Rank risks by likelihood times impact using explicit one-to-five scores.
---

# risk-based-testing

Input `risk-register` → output `risk-ranking`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "risks": [
    {
      "id": "cart",
      "likelihood": 3,
      "impact": 5
    },
    {
      "id": "faq",
      "likelihood": 1,
      "impact": 2
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "ranked.0.score": 15
}
```
