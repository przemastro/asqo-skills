---
name: dependency-analyzer
description: Link explicit dependency declarations in English or Polish to issue IDs and report external references and cycles.
---

# dependency-analyzer

Input `rules-review` → output `dependency-review`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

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
      "rules": []
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "external.0": "QA-2"
}
```
