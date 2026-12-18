---
name: text-truncation-detector
description: Flag horizontal or vertical text overflow from captured client and scroll dimensions. Confirm intentional clipping.
---

# text-truncation-detector

Input `text-measurements` → output `overflow-check`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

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
  "candidates.0.id": "buy"
}
```
