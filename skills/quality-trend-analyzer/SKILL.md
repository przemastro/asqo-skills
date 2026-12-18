---
name: quality-trend-analyzer
description: Summarize pass rate per build in supplied order. Exclude skipped and inconclusive results from the denominator.
---

# quality-trend-analyzer

Input `run-history` → output `quality-trend`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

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
  "builds.0.passRate": 0.5,
  "builds.1.passRate": null
}
```
