---
name: requirements-gap-detector
description: Flag absent actor, goal, acceptance criteria, missing outcomes and negative paths for clarification.
---

# requirements-gap-detector

Input `criteria-review` → output `gap-review`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "stories": [
    {
      "id": "QA-1",
      "lines": [
        {
          "n": 1,
          "text": "Given cart"
        },
        {
          "n": 2,
          "text": "When adding"
        },
        {
          "n": 3,
          "text": "Then updates quickly"
        },
        {
          "n": 4,
          "text": "Limit: 5"
        },
        {
          "n": 5,
          "text": "Limit: 7"
        },
        {
          "n": 6,
          "text": "Depends on: QA-2"
        }
      ],
      "criteria": []
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "stories.0.gaps.0": "actor"
}
```
