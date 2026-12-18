---
name: skill-duplicate-detector
description: Group distinct IDs with identical input, output and capability sets. Matching signatures do not establish equivalence.
---

# skill-duplicate-detector

Input `skill-contracts` → output `overlap-candidates`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "skills": [
    {
      "id": "a",
      "input": "x",
      "output": "y",
      "capabilities": []
    },
    {
      "id": "b",
      "input": "x",
      "output": "y",
      "capabilities": []
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "overlap.0.1": "b"
}
```
