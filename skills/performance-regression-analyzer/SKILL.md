---
name: performance-regression-analyzer
description: Compare nearest-rank p50, p95 and p99 on like-for-like latency samples. Flag small samples and zero baselines.
---

# performance-regression-analyzer

Input `latency-samples` → output `latency-comparison`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "baseline": [
    10,
    20,
    30
  ],
  "current": [
    15,
    25,
    60
  ],
  "tolerancePercent": 20
}
```

## Expected fields (dot paths)

```json
{
  "metrics.1.deltaPercent": 100,
  "metrics.1.regression": true
}
```
