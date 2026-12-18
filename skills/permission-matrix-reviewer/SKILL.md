---
name: permission-matrix-reviewer
description: Compare approved and observed role-action grants in exported matrices. No requests or account changes.
---

# permission-matrix-reviewer

Input `role-matrix` → output `role-diff`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "roles": [
    {
      "role": "user",
      "allowed": [
        "read"
      ],
      "actual": [
        "read",
        "save"
      ]
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "roles.0.excess.0": "save"
}
```
