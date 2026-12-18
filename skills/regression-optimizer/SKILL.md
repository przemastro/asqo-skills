---
name: regression-optimizer
description: Greedily maximize requirement coverage per duration, retaining mandatory tests and reporting missed IDs.
---

# regression-optimizer

Input `test-inventory` → output `optimized-suite`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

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
  "missing.0": "R3",
  "selected.0": "a"
}
```
