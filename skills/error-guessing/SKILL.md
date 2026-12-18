---
name: error-guessing
description: Derive targeted exploratory checks from repeated historical triggers and their observed fault symptoms.
---

# error-guessing

Input `failure-history` → output `error-hypotheses`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "failures": [
    {
      "area": "cart",
      "trigger": "retry",
      "symptom": "duplicate"
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "hypotheses.0.trigger": "retry"
}
```
