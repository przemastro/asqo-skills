---
name: skill-evaluation
description: Summarize manually graded trials per skill version and compute Wilson lower bounds. No promotion.
---

# skill-evaluation

Input `skill-trials` → output `skill-scores`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "runs": [
    {
      "id": "x",
      "version": "1",
      "passed": true,
      "tokens": 40
    },
    {
      "id": "x",
      "version": "1",
      "passed": false,
      "tokens": 60
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "scores.0.passRate": 0.5
}
```
