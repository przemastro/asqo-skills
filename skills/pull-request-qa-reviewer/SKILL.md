---
name: pull-request-qa-reviewer
description: Identify changed source without accompanying test files and surface migration, dependency or binary review needs.
---

# pull-request-qa-reviewer

Input `change-summary` → output `pr-checks`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "files": [
    {
      "path": "app.js",
      "added": 2,
      "removed": 1
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "needsTestEvidence": true
}
```
