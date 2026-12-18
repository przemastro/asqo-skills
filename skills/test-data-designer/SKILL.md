---
name: test-data-designer
description: Create valid baseline and single-field invalid variants for bounded integer columns.
---

# test-data-designer

Input `integer-fields` → output `data-blueprint`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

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
  "invalid.0.qty": 0
}
```
