---
name: root-cause-analyzer
description: Sort supplied hypotheses by supporting minus contrary evidence references and retain contradictions. No proof of causation.
---

# root-cause-analyzer

Input `causal-evidence` → output `cause-hypotheses`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "hypotheses": [
    {
      "id": "cache",
      "support": [
        "E1"
      ],
      "against": []
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "ranked.0.score": 1
}
```
