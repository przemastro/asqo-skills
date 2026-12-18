---
name: test-case-designer
description: Convert explicit complete acceptance scenarios into reviewable tests and list incomplete scenarios without inventing steps.
---

# test-case-designer

Input `criteria-review` → output `test-cases`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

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
      "criteria": [
        {
          "complete": true,
          "steps": [
            {
              "n": 1,
              "kind": "given",
              "text": "Given cart"
            },
            {
              "n": 2,
              "kind": "when",
              "text": "When adding"
            },
            {
              "n": 3,
              "kind": "then",
              "text": "Then updates"
            }
          ]
        }
      ]
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "cases.0.id": "QA-1/1"
}
```
