---
name: knowledge-freshness-reviewer
description: Compare UTC calendar dates to an explicit review horizon. Future timestamps are separate.
---

# knowledge-freshness-reviewer

Input `dated-evidence` → output `stale-evidence`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "asOf": "2026-03-01",
  "maxDays": 30,
  "items": [
    {
      "id": "old",
      "date": "2026-01-01"
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "stale.0.id": "old"
}
```
