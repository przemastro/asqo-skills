---
name: agent-trajectory-reviewer
description: Compare ordered planned and observed skill IDs and report the first divergence and unfinished suffix.
---

# agent-trajectory-reviewer

Input `plan-trace` → output `trajectory-deviations`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "plan": [
    "a",
    "b"
  ],
  "actual": [
    "a",
    "c"
  ]
}
```

## Expected fields (dot paths)

```json
{
  "firstDifference": 1
}
```
