---
name: session-policy-reviewer
description: Compare configured idle and absolute timeouts with an explicit project policy in seconds.
---

# session-policy-reviewer

Input `session-settings` → output `session-gaps`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "policy": {
    "idle": 300,
    "absolute": 3600
  },
  "actual": {
    "idle": 600,
    "absolute": 3600
  }
}
```

## Expected fields (dot paths)

```json
{
  "exceeded.0": "idle"
}
```
