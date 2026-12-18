---
name: test-oracle-designer
description: Extract expected statements and line references. Numeric and text expectations remain subject to human approval.
---

# test-oracle-designer

Input `test-cases` → output `test-oracles`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "cases": [
    {
      "id": "one",
      "expected": [
        {
          "line": 4,
          "text": "Then count = 4"
        }
      ]
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "oracles.0.operator": "="
}
```
