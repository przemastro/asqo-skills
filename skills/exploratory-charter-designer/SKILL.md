---
name: exploratory-charter-designer
description: Allocate a limited exploration timebox proportionally to reviewed risk scores with explicit omissions.
---

# exploratory-charter-designer

Input `risk-ranking` → output `charters`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "ranked": [
    {
      "id": "cart",
      "score": 3
    },
    {
      "id": "faq",
      "score": 1
    }
  ],
  "minutes": 20
}
```

## Expected fields (dot paths)

```json
{
  "charters.0.minutes": 15
}
```
