---
name: loading-state-reviewer
description: Match start, completion and failure events by request ID and report unresolved or late UI states.
---

# loading-state-reviewer

Input `loading-trace` → output `loading-issues`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "events": [
    {
      "id": "a",
      "type": "start",
      "ms": 0
    },
    {
      "id": "a",
      "type": "end",
      "ms": 2000
    }
  ],
  "limitMs": 500
}
```

## Expected fields (dot paths)

```json
{
  "slow.0": "a"
}
```
