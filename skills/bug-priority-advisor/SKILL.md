---
name: bug-priority-advisor
description: Combine impact severity with explicit release blocking and reach. Use project triage for final priority.
---

# bug-priority-advisor

Input `severity-proposal` → output `priority-proposal`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "id": "D1",
  "dataLoss": false,
  "blocked": true,
  "workaround": false,
  "severity": "major",
  "releaseBlocker": true,
  "reach": 0.1
}
```

## Expected fields (dot paths)

```json
{
  "priority": "P0"
}
```
