---
name: data-quality-analyzer
description: Find duplicate scalar keys and blank required fields. Only row numbers and column names are returned.
---

# data-quality-analyzer

Input `tabular-data` → output `data-findings`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "rows": [
    {
      "id": "a",
      "n": 1
    },
    {
      "id": "a",
      "n": null
    }
  ],
  "key": "id",
  "required": [
    "n"
  ]
}
```

## Expected fields (dot paths)

```json
{
  "duplicates.0.row": 2,
  "missing.0.column": "n"
}
```
