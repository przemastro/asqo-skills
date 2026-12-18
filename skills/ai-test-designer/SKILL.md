---
name: ai-test-designer
description: Derive baseline, whitespace invariance and missing-input review cases from labeled text examples.
---

# ai-test-designer

Input `ai-examples` → output `evaluation-cases`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "examples": [
    {
      "id": "q",
      "prompt": "Hello",
      "expected": "Hi"
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "cases.2.review": true
}
```
