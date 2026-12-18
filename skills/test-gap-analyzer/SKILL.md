---
name: test-gap-analyzer
description: Distinguish disabled-only coverage from requirements with no tests.
---

# test-gap-analyzer

Input `coverage-metrics` → output `coverage-gaps`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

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
  ],
  "covered": 1,
  "total": 2,
  "percent": 50
}
```

## Expected fields (dot paths)

```json
{
  "gaps.0.reason": "disabled-only"
}
```
