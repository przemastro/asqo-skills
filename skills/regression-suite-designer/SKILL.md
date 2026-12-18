---
name: regression-suite-designer
description: Prioritize enabled tests by criticality and direct impact and retain unlinked cases for review.
---

# regression-suite-designer

Input `test-inventory` → output `regression-selection`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "tests": [
    {
      "id": "a",
      "tags": [
        "smoke"
      ],
      "requirements": [
        "R1"
      ],
      "duration": 2
    },
    {
      "id": "b",
      "tags": [
        "sanity"
      ],
      "requirements": [
        "R2"
      ],
      "duration": 4
    },
    {
      "id": "c",
      "tags": [
        "regression"
      ],
      "requirements": [
        "R1",
        "R2"
      ],
      "duration": 5
    }
  ],
  "requirements": [
    "R1",
    "R2",
    "R3"
  ],
  "changed": [
    "R2"
  ]
}
```

## Expected fields (dot paths)

```json
{
  "selected.0": "b"
}
```
