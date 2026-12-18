---
name: end-to-end-designer
description: Find one shortest action sequence per reachable explicit goal or terminal state.
---

# end-to-end-designer

Input `state-model` → output `journey-tests`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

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
  "journeys.0.goal": "done"
}
```
