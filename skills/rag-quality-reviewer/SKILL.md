---
name: rag-quality-reviewer
description: Measure precision, recall and reciprocal rank on ordered unique document IDs against supplied relevance labels.
---

# rag-quality-reviewer

Input `retrieval-results` → output `retrieval-metrics`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "relevant": [
    "a",
    "b"
  ],
  "retrieved": [
    "z",
    "b"
  ]
}
```

## Expected fields (dot paths)

```json
{
  "recall": 0.5,
  "reciprocalRank": 0.5
}
```
