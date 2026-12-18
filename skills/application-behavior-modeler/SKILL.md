---
name: application-behavior-modeler
description: Group observed transitions per state and action, marking ambiguous destinations. No inferred transitions.
---

# application-behavior-modeler

Input `navigation-graph` → output `observed-model`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "nodes": [
    {
      "id": "a"
    },
    {
      "id": "b"
    }
  ],
  "edges": [
    {
      "from": "a",
      "to": "b",
      "action": "tap",
      "label": "Next"
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "transitions.0.destinations.0": "b"
}
```
