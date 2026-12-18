---
name: security-checklist-reviewer
description: Reconcile supplied mandatory controls with evidence. A reported pass without a reference stays unverified.
---

# security-checklist-reviewer

Input `control-evidence` → output `control-review`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "checks": [
    {
      "id": "a",
      "status": "pass",
      "evidence": [
        "r1"
      ]
    },
    {
      "id": "b",
      "status": "fail",
      "evidence": [
        "r2"
      ]
    }
  ],
  "required": [
    "a",
    "b",
    "c"
  ]
}
```

## Expected fields (dot paths)

```json
{
  "failed.0": "b",
  "missing.0": "c"
}
```
