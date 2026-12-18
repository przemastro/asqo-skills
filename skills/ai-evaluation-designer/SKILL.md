---
name: ai-evaluation-designer
description: Normalize positive rubric weights and derive per-dimension maximum contribution to a supplied threshold.
---

# ai-evaluation-designer

Input `grading-rubric` → output `evaluation-plan`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "dimensions": [
    {
      "name": "accuracy",
      "weight": 3
    },
    {
      "name": "format",
      "weight": 1
    }
  ],
  "minimum": 0.8
}
```

## Expected fields (dot paths)

```json
{
  "rubric.0.weight": 0.75
}
```
