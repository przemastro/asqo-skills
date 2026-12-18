---
name: layout-defect-detector
description: Find viewport overflow and overlapping interactive rectangles in one visible layer. Confirm intended scrolling or overlays.
---

# layout-defect-detector

Input `layout-snapshot` → output `layout-findings`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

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
  "overflow.0": "buy"
}
```
