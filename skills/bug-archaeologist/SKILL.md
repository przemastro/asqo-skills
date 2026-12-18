---
name: bug-archaeologist
description: Retrieve past defects in changed areas and prioritize previously reopened cases.
---

# bug-archaeologist

Input `defect-history` → output `historical-defects`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "changes": [
    "cart"
  ],
  "defects": [
    {
      "id": "D",
      "area": "cart",
      "test": "T",
      "fixed": "b1",
      "reopened": true
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "matches.0.id": "D"
}
```
