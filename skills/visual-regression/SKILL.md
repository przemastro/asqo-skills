---
name: visual-regression
description: Compare small equal-sized opaque RGB crops using a per-channel tolerance. No resizing or alignment.
---

# visual-regression

Input `pixel-pair` → output `pixel-diff`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "width": 2,
  "height": 1,
  "before": [
    0,
    0,
    0,
    1,
    1,
    1
  ],
  "after": [
    0,
    0,
    0,
    1,
    4,
    1
  ]
}
```

## Expected fields (dot paths)

```json
{
  "changed": 1,
  "ratio": 0.5
}
```
