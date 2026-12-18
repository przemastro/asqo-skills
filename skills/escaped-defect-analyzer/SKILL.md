---
name: escaped-defect-analyzer
description: Calculate production escapes as a share of known QA and production discoveries. Report unclassified issues separately.
---

# escaped-defect-analyzer

Input `defect-list` → output `escape-summary`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "defects": [
    {
      "id": "D1",
      "area": "Cart",
      "title": "Wrong count",
      "found": "production",
      "severity": 1
    },
    {
      "id": "D2",
      "area": "cart",
      "title": "wrong  count",
      "found": "qa",
      "severity": 3
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "share": 0.5
}
```
