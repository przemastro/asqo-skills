---
name: lessons-learned-extractor
description: Draft a regression lesson only from a reviewable discrepancy with evidence. Publication requires independent review.
---

# lessons-learned-extractor

Input `reflection` → output `lesson-drafts`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "runId": "r",
  "step": "s",
  "status": "review",
  "expected": "A",
  "actual": "B",
  "evidence": [
    "e"
  ]
}
```

## Expected fields (dot paths)

```json
{
  "drafts.0.status": "PROPOSED"
}
```
