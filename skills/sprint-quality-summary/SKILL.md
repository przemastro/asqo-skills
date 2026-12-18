---
name: sprint-quality-summary
description: Report distinct test outcomes, attempts and recovered failures in chronological input order.
---

# sprint-quality-summary

Input `run-history` → output `sprint-summary`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "runs": [
    {
      "id": "a",
      "result": "Fail",
      "duration": 4,
      "build": "1"
    },
    {
      "id": "a",
      "result": "Pass",
      "duration": 2,
      "build": "1"
    },
    {
      "id": "b",
      "result": "Inconclusive",
      "duration": 3,
      "build": "2"
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "attempts": 3,
  "recovered.0": "a"
}
```
