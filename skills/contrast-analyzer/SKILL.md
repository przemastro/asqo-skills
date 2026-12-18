---
name: contrast-analyzer
description: Measure relative luminance contrast for opaque six-digit sRGB hex colors against supplied thresholds. Default is 4.5.
---

# contrast-analyzer

Input `color-pairs` → output `contrast-ratios`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "pairs": [
    {
      "foreground": "#000000",
      "background": "#ffffff"
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "ratios.0.ratio": 21
}
```
