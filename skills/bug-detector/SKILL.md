---
name: bug-detector
description: Compare exact scalar observations against explicit oracles. Separate missing evidence from mismatches.
---

# bug-detector

Input `observed-checks` → output `discrepancies`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "checks": [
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
  "candidates.0.id": "QA-1"
}
```
