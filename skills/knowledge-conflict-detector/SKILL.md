---
name: knowledge-conflict-detector
description: Report conflicting explicit values under the same normalized key and scope with source references.
---

# knowledge-conflict-detector

Input `facts` → output `conflicting-facts`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "facts": [
    {
      "id": "a",
      "key": "limit",
      "value": 1,
      "source": "docs"
    },
    {
      "id": "b",
      "key": "limit",
      "value": 2,
      "source": "spec"
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "conflicts.0.ids.1": "b"
}
```
