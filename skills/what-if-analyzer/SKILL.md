---
name: what-if-analyzer
description: Combine process stages with hypothetical interruptions and prompt for recovery and persisted-state evidence.
---

# what-if-analyzer

Input `process-faults` → output `fault-scenarios`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "stages": [
    "pay"
  ],
  "faults": [
    "offline"
  ]
}
```

## Expected fields (dot paths)

```json
{
  "scenarios.0.fault": "offline"
}
```
