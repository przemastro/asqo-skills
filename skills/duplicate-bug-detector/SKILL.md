---
name: duplicate-bug-detector
description: Find possible duplicates by normalized exact title and area. Never merge issues automatically.
---

# duplicate-bug-detector

Input `defect-list` → output `duplicate-bugs`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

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
  "groups.0.1": "D2"
}
```
