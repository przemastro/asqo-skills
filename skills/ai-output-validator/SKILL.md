---
name: ai-output-validator
description: Check required top-level JSON field types and list unexpected keys separately.
---

# ai-output-validator

Input `typed-object` → output `output-violations`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "types": {
    "name": "string",
    "count": "integer"
  },
  "value": {
    "name": "cart",
    "count": "3"
  }
}
```

## Expected fields (dot paths)

```json
{
  "wrongType.0": "count"
}
```
