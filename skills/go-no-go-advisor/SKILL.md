---
name: go-no-go-advisor
description: Recommend holding or requesting release review. Never authorize deployment.
---

# go-no-go-advisor

Input `readiness` → output `release-advice`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "build": "1",
  "blockers": [],
  "failed": [
    "a"
  ],
  "missing": [],
  "unresolved": []
}
```

## Expected fields (dot paths)

```json
{
  "recommendation": "hold"
}
```
