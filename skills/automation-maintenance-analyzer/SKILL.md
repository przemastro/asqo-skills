---
name: automation-maintenance-analyzer
description: Aggregate actual repair minutes per test and estimate total cost using an explicit hourly rate.
---

# automation-maintenance-analyzer

Input `repair-history` → output `repair-cost`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "hourlyRate": 100,
  "repairs": [
    {
      "id": "A",
      "minutes": 30
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "cost": 50
}
```
