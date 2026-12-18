---
name: traceability-matrix-generator
description: Build a requirement to test matrix with disabled and orphan references separated.
---

# traceability-matrix-generator

Input `test-inventory` → output `trace-matrix`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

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
  "matrix.0.tests.1": "c"
}
```
