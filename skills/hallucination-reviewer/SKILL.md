---
name: hallucination-reviewer
description: Check exact quote attribution and missing citations against supplied excerpts. No semantic truth judgment.
---

# hallucination-reviewer

Input `claim-citations` → output `grounding-gaps`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "sources": {
    "x": "A"
  },
  "claims": [
    {
      "id": "q",
      "source": "x",
      "quote": "B"
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "issues.0.reason": "quote mismatch"
}
```
