---
name: gdpr-checklist-reviewer
description: Track supplied privacy checklist evidence, owners and unresolved items per processing activity. No legal verdict.
---

# gdpr-checklist-reviewer

Input `privacy-evidence` → output `privacy-open-items`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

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
  ],
  "activity": "demo",
  "owners": {
    "b": "team"
  }
}
```

## Expected fields (dot paths)

```json
{
  "open.0.owner": "team",
  "open.1.id": "c"
}
```
