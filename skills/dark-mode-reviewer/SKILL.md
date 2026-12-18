---
name: dark-mode-reviewer
description: Compare measured light and dark contrast ratios per component using an explicit project threshold.
---

# dark-mode-reviewer

Input `theme-captures` → output `theme-findings`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "threshold": 4,
  "items": [
    {
      "id": "logo",
      "light": 6,
      "dark": 2
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "regressions.0": "logo"
}
```
