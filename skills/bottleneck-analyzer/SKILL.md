---
name: bottleneck-analyzer
description: Rank non-overlapping stage durations by total share and average. Parallel spans must be separated first.
---

# bottleneck-analyzer

Input `stage-timings` → output `stage-ranking`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "stages": [
    {
      "id": "sql",
      "ms": 8
    },
    {
      "id": "ui",
      "ms": 2
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "ranked.0.share": 0.8
}
```
