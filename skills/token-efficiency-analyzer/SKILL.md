---
name: token-efficiency-analyzer
description: Group token usage per model and include rejected calls in tokens per accepted result.
---

# token-efficiency-analyzer

Input `model-usage` → output `token-efficiency`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "calls": [
    {
      "model": "demo",
      "input": 1000,
      "output": 500,
      "inputPerMillion": 2,
      "outputPerMillion": 6,
      "accepted": true
    }
  ],
  "budget": 0.004
}
```

## Expected fields (dot paths)

```json
{
  "models.0.perAccepted": 1500
}
```
