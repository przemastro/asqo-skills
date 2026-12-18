---
name: ai-cost-analyzer
description: Estimate cost from supplied uncached per-million token rates in a single currency. No provider calls.
---

# ai-cost-analyzer

Input `model-usage` → output `usage-cost`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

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
  "total": 0.005,
  "overBudget": true
}
```
