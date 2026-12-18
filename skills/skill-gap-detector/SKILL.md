---
name: skill-gap-detector
description: Distinguish unavailable capabilities from available but unapproved providers without enabling them.
---

# skill-gap-detector

Input `skill-needs` → output `skill-gaps`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "skills": [
    {
      "id": "one",
      "provides": [
        "map"
      ],
      "allowed": true
    },
    {
      "id": "two",
      "provides": [
        "plan"
      ],
      "allowed": false
    }
  ],
  "required": [
    "map",
    "plan",
    "run"
  ]
}
```

## Expected fields (dot paths)

```json
{
  "missing.0": "run",
  "blocked.0": "plan"
}
```
