---
name: historical-memory-tester
description: Extract linked regression test IDs for historical issues and show gaps without executing them.
---

# historical-memory-tester

Input `historical-defects` → output `retest-proposals`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "matches": [
    {
      "id": "D",
      "area": "cart",
      "test": "T",
      "fixed": "b1",
      "reopened": true
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "tests.0": "T"
}
```
