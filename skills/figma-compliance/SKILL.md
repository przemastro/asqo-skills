---
name: figma-compliance
description: Compare exported flat design properties against measured UI tokens by stable element ID. No Figma access.
---

# figma-compliance

Input `design-pair` → output `design-diff`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "design": [
    {
      "id": "cart",
      "color": "blue",
      "font": 14
    }
  ],
  "actual": [
    {
      "id": "cart",
      "color": "red",
      "font": 14
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "mismatches.0.property": "color"
}
```
