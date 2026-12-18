---
name: testability-reviewer
description: Identify missing observable outcomes, unresolved ambiguity and conflicting expectations for each story.
---

# testability-reviewer

Input `impact-review` → output `testability-review`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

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
      "ambiguities": [],
      "conflicts": [],
      "rules": [],
      "depends": [
        "QA-2"
      ]
    }
  ],
  "external": [
    "QA-2"
  ],
  "cycles": [],
  "impact": []
}
```

## Expected fields (dot paths)

```json
{
  "stories.0.blockers.0": "No complete acceptance scenario"
}
```
