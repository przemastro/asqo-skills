---
name: authentication-flow-reviewer
description: Check recorded login, logout and protected-view events against an explicit signed-out initial state.
---

# authentication-flow-reviewer

Input `authentication-trace` → output `authentication-issues`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "events": [
    "login",
    "logout",
    "protected-view"
  ]
}
```

## Expected fields (dot paths)

```json
{
  "unexpectedViews.0": 3
}
```
