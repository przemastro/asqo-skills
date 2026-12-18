---
name: quality-devils-advocate
description: Challenge claims lacking references, counterexamples or explicit scope.
---

# quality-devils-advocate

Input `review-claims` → output `challenge-questions`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "claims": [
    {
      "id": "a",
      "evidence": [
        "r"
      ]
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "questions.0.field": "scope"
}
```
