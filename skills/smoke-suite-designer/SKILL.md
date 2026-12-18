---
name: smoke-suite-designer
description: Select enabled smoke tags and critical-path tests. Report disabled matching cases.
---

# smoke-suite-designer

Input `test-inventory` → output `smoke-selection`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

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
  "selected.0": "a"
}
```
