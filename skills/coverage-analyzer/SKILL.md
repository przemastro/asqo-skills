---
name: coverage-analyzer
description: Measure linked enabled requirement coverage independently from execution outcomes.
---

# coverage-analyzer

Input `trace-matrix` → output `coverage-metrics`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "matrix": [
    {
      "id": "A",
      "tests": [
        "a"
      ],
      "disabled": []
    },
    {
      "id": "B",
      "tests": [],
      "disabled": [
        "b"
      ]
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "percent": 50
}
```
