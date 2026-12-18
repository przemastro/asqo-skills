---
name: automation-candidate-selector
description: Rank projected effort savings for the supplied horizon including implementation and maintenance minutes.
---

# automation-candidate-selector

Input `automation-estimates` → output `automation-roi`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "tests": [
    {
      "id": "A",
      "manualMinutes": 10,
      "automatedMinutes": 2,
      "buildMinutes": 50,
      "maintenanceMinutes": 10,
      "runs": 10
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "ranked.0.savedMinutes": 20
}
```
