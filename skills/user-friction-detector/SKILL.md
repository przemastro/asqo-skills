---
name: user-friction-detector
description: Find slow steps and immediate A to B to A returns. These signals need contextual review.
---

# user-friction-detector

Input `journey-timings` → output `friction-signals`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "steps": [
    {
      "screen": "A",
      "ms": 200
    },
    {
      "screen": "B",
      "ms": 3000
    },
    {
      "screen": "A",
      "ms": 30
    }
  ],
  "limitMs": 1000
}
```

## Expected fields (dot paths)

```json
{
  "returns.0": 3,
  "slow.0": 2
}
```
