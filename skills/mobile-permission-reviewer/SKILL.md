---
name: mobile-permission-reviewer
description: Compare declared mobile permission names with reviewed feature rationales and recorded use.
---

# mobile-permission-reviewer

Input `mobile-permissions` → output `mobile-review`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "declared": [
    "CAMERA",
    "AUDIO"
  ],
  "rationales": {
    "CAMERA": "scan"
  },
  "used": [
    "CAMERA"
  ]
}
```

## Expected fields (dot paths)

```json
{
  "unjustified.0": "AUDIO"
}
```
