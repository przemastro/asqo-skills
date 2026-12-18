---
name: skill-reflection
description: Separate evidenced expected-versus-observed discrepancies from incomplete mission evidence. Do not assign blame.
---

# skill-reflection

Input `mission-analysis` → output `reflection`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "runId": "R",
  "first": {
    "id": "s",
    "status": "Failed",
    "expected": "A",
    "actual": "B",
    "evidence": [
      "e1"
    ]
  }
}
```

## Expected fields (dot paths)

```json
{
  "status": "review"
}
```
