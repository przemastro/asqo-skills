---
name: bug-report-generator
description: Draft reproducible defect records with missing evidence identified. No issue is submitted.
---

# bug-report-generator

Input `discrepancies` → output `defect-drafts`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "candidates": [
    {
      "id": "QA-1",
      "steps": [
        "open",
        "add"
      ],
      "expected": "Cart 1",
      "actual": "Cart 0",
      "build": "b1",
      "area": "cart",
      "evidence": [
        "img-1"
      ]
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "drafts.0.status": "review",
  "drafts.0.steps.1": "2. add"
}
```
