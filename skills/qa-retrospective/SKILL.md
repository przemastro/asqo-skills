---
name: qa-retrospective
description: Cluster recorded blocker reasons by frequency and retain affected work IDs for review.
---

# qa-retrospective

Input `work-items` → output `retro-themes`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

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
  "themes.0.reason": "device"
}
```
