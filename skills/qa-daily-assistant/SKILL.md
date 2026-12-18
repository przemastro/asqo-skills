---
name: qa-daily-assistant
description: Separate completed, active, planned and blocked QA items for a daily update.
---

# qa-daily-assistant

Input `work-items` → output `daily-summary`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "items": [
    {
      "id": "A",
      "state": "blocked",
      "reason": "device"
    },
    {
      "id": "B",
      "state": "done"
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "blocked.0.id": "A"
}
```
