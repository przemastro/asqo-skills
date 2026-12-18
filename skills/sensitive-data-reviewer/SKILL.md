---
name: sensitive-data-reviewer
description: Flag possible email, credential field and long-number patterns by artifact index. Never return matched values.
---

# sensitive-data-reviewer

Input `text-artifacts` → output `sensitive-locations`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "artifacts": [
    "qa@example.invalid"
  ]
}
```

## Expected fields (dot paths)

```json
{
  "findings.0.kinds.0": "email"
}
```
