---
name: skill-optimization
description: Flag expensive or unreliable skill versions against supplied review budgets. Changes require separate evaluation.
---

# skill-optimization

Input `skill-scores` → output `optimization-review`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "scores": [
    {
      "id": "x",
      "version": "1",
      "trials": 2,
      "passRate": 0.5,
      "tokens": 100
    }
  ],
  "maxTokensPerTrial": 30,
  "minPassRate": 0.8
}
```

## Expected fields (dot paths)

```json
{
  "review.0.excessTokens": 20
}
```
