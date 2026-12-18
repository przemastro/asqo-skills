---
name: state-transition-designer
description: Create shortest setup paths for reachable transitions and identify unreachable edges.
---

# state-transition-designer

Input `state-model` → output `transition-tests`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "initial": "draft",
  "transitions": [
    {
      "from": "draft",
      "action": "submit",
      "to": "sent"
    },
    {
      "from": "sent",
      "action": "accept",
      "to": "done"
    },
    {
      "from": "lost",
      "action": "retry",
      "to": "draft"
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "tests.1.setup.0": "submit",
  "unreachable.0.from": "lost"
}
```
