---
name: touch-target-analyzer
description: Flag interactive rectangles below an explicit size threshold in matching units. Default project heuristic is 44.
---

# touch-target-analyzer

Input `layout-snapshot` → output `small-controls`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "width": 320,
  "height": 500,
  "elements": [
    {
      "id": "buy",
      "x": 300,
      "y": 0,
      "width": 30,
      "height": 30,
      "interactive": true,
      "scrollWidth": 50,
      "clientWidth": 30
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "small.0": "buy"
}
```
