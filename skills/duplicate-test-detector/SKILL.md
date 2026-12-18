---
name: duplicate-test-detector
description: Find exact normalized ordered step and oracle matches across test IDs. Data-sensitive differences remain distinct.
---

# duplicate-test-detector

Input `test-steps` → output `duplicate-tests`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "tests": [
    {
      "id": "a",
      "steps": [
        "go"
      ],
      "expected": "ok"
    },
    {
      "id": "b",
      "steps": [
        "go"
      ],
      "expected": "ok"
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "duplicates.0.1": "b"
}
```
