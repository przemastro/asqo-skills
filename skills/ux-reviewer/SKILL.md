---
name: ux-reviewer
description: Summarize observed task completion, assisted success and mean completion time per task.
---

# ux-reviewer

Input `usability-trials` → output `usability-summary`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "trials": [
    {
      "task": "cart",
      "success": true,
      "assisted": false,
      "ms": 200
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "tasks.0.independent": 1
}
```
