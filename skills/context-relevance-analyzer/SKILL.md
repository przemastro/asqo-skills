---
name: context-relevance-analyzer
description: Rank context fragments by normalized query word coverage. Lexical overlap is only a retrieval hint.
---

# context-relevance-analyzer

Input `query-context` → output `lexical-ranking`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "query": "Cart total",
  "fragments": [
    {
      "id": "a",
      "text": "Cart"
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "ranked.0.coverage": 0.5
}
```
