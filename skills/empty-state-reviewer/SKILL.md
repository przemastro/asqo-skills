---
name: empty-state-reviewer
description: Review empty collection captures for explanations, next steps and contradictory loaders.
---

# empty-state-reviewer

Input `empty-states` → output `empty-findings`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "states": [
    {
      "id": "cart",
      "count": 0,
      "loading": false,
      "message": "Empty"
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "issues.0.reason": "no next step"
}
```
