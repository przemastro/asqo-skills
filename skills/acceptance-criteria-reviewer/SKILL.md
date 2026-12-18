---
name: acceptance-criteria-reviewer
description: Check ordered Given When Then or Zakładając Kiedy Wtedy groups. Flag missing steps and preserve source lines.
---

# acceptance-criteria-reviewer

Input `story-review` → output `criteria-review`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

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
      ]
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "stories.0.criteria.0.complete": true
}
```
