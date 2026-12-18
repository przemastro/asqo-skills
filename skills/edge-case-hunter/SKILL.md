---
name: edge-case-hunter
description: Find singletons, zero crossings, signed limits and lengths around the maximal inclusive value.
---

# edge-case-hunter

Input `integer-fields` → output `edge-cases`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "fields": [
    {
      "name": "qty",
      "min": 1,
      "max": 4
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "fields.0.probes.0": 0
}
```
