---
name: skill-designer
description: Draft non-executable proposals for missing capabilities only. Blocked capabilities remain blocked.
---

# skill-designer

Input `skill-gaps` → output `skill-proposals`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "missing": [
    "run"
  ],
  "blocked": [
    "save"
  ],
  "available": [
    "read"
  ]
}
```

## Expected fields (dot paths)

```json
{
  "proposals.0.status": "PROPOSED"
}
```
