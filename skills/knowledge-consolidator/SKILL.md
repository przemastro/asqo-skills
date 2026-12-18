---
name: knowledge-consolidator
description: Consolidate equal scalar facts by scope and preserve each source. Contradictions stay separate.
---

# knowledge-consolidator

Input `facts` → output `consolidated-facts`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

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
  "items.length": 2
}
```
