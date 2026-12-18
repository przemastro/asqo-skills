---
name: performance-test-designer
description: Estimate steady-state request rates and concurrent requests for an approved workload model. No traffic generation.
---

# performance-test-designer

Input `workload-profile` → output `load-plan`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "sessionsPerHour": 3600,
  "requestsPerSession": 4,
  "meanResponseMs": 500
}
```

## Expected fields (dot paths)

```json
{
  "requestsPerSecond": 4,
  "meanConcurrent": 2
}
```
