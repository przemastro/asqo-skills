---
name: privacy-reviewer
description: Flag fields without a stated purpose, retention period or designated owner. Use field metadata only.
---

# privacy-reviewer

Input `data-inventory` → output `privacy-review`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "fields": [
    {
      "name": "email",
      "purpose": "receipt"
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "items.0.missing.0": "owner"
}
```
