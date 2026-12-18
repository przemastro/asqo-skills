---
name: bug-severity-classifier
description: Propose impact severity from explicit data loss, blocked flow and workaround flags. Human triage required.
---

# bug-severity-classifier

Input `defect-impact` → output `severity-proposal`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "id": "D1",
  "dataLoss": false,
  "blocked": true,
  "workaround": false
}
```

## Expected fields (dot paths)

```json
{
  "severity": "major"
}
```
