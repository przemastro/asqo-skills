---
name: requirements-conflict-detector
description: Find incompatible values for repeated equals or colon assignments inside a story. Check context manually.
---

# requirements-conflict-detector

Input `ambiguity-review` → output `conflict-review`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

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
      "criteria": [],
      "gaps": [
        "actor"
      ],
      "ambiguities": []
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "stories.0.conflicts.0.key": "limit"
}
```
