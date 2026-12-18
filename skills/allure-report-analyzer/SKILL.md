---
name: allure-report-analyzer
description: Summarize exported Allure result JSON with failed, broken and slowest test IDs.
---

# allure-report-analyzer

Input `allure-results` → output `allure-summary`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "results": [
    {
      "uuid": "u1",
      "status": "broken",
      "start": 2,
      "stop": 9
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "broken.0": "u1",
  "slowest.0.ms": 7
}
```
