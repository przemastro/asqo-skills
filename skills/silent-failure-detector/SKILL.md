---
name: silent-failure-detector
description: Find success messages contradicted by explicit persisted-state checks. Missing checks remain unknown.
---

# silent-failure-detector

Input `operation-evidence` → output `silent-failures`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "operations": [
    {
      "id": "save",
      "success": true,
      "persisted": false
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "suspects.0": "save"
}
```
