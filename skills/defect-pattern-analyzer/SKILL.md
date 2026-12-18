---
name: defect-pattern-analyzer
description: Group defects by normalized area and rank recurring areas by frequency.
---

# defect-pattern-analyzer

Input `defect-list` → output `defect-clusters`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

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
  "areas.0.count": 2
}
```
