---
name: boundary-value-analyzer
description: Produce three-point boundary values for inclusive integer limits.
---

# boundary-value-analyzer

Input `integer-range` → output `boundaries`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "min": 1,
  "max": 4
}
```

## Expected fields (dot paths)

```json
{
  "cases.0.value": 0,
  "cases.5.valid": false
}
```
