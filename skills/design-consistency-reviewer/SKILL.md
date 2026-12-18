---
name: design-consistency-reviewer
description: Find inconsistent token values across instances of the same component variant.
---

# design-consistency-reviewer

Input `component-tokens` → output `inconsistent-tokens`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "components": [
    {
      "variant": "primary",
      "font": 12
    },
    {
      "variant": "primary",
      "font": 14
    }
  ],
  "tokens": [
    "font"
  ]
}
```

## Expected fields (dot paths)

```json
{
  "differences.0.token": "font"
}
```
