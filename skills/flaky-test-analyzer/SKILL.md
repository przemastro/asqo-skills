---
name: flaky-test-analyzer
description: Flag tests with both passes and failures on the same build and environment. Mixed outcomes require investigation.
---

# flaky-test-analyzer

Input `run-history` → output `flaky-candidates`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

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
  "candidates.0.id": "a"
}
```
