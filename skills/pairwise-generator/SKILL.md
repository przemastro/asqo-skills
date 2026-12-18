---
name: pairwise-generator
description: Cover all pairs of distinct categorical factors using deterministic greedy selection. No constraints.
---

# pairwise-generator

Input `factor-levels` → output `pairwise-suite`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "factors": {
    "os": [
      "android",
      "ios"
    ],
    "mode": [
      "on",
      "off"
    ],
    "lang": [
      "pl",
      "en"
    ]
  }
}
```

## Expected fields (dot paths)

```json
{
  "pairs": 12,
  "cases.length": 4
}
```
