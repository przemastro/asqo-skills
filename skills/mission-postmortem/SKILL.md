---
name: mission-postmortem
description: Identify first interruption, preceding completed steps and later side effects requiring review.
---

# mission-postmortem

Input `mission-events` → output `mission-analysis`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "runId": "R",
  "steps": [
    {
      "id": "s",
      "status": "Failed",
      "expected": "A",
      "actual": "B",
      "evidence": [
        "e1"
      ]
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "first.id": "s"
}
```
