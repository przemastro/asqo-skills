---
name: security-requirements-reviewer
description: Check supplied control IDs for linked requirements, explicit expected outcomes and verification cases.
---

# security-requirements-reviewer

Input `control-requirements` → output `control-trace`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "required": [
    "a",
    "b"
  ],
  "requirements": [
    {
      "id": "R",
      "control": "a",
      "expected": "Denied"
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "missing.0": "b",
  "untested.0": "R"
}
```
