---
name: locator-strategy-advisor
description: Rank unique test IDs, role and accessible name pairs, then unique labels. No positional fallback.
---

# locator-strategy-advisor

Input `control-candidates` → output `locator-options`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "controls": [
    {
      "testId": "add",
      "label": "Add"
    },
    {
      "label": "Add"
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "options.0.strategy": "testId",
  "options.1.strategy": "review"
}
```
