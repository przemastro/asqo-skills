---
name: minimal-reproduction-designer
description: Propose one-step omission experiments preserving mandatory setup and assertion steps. No replay or minimality claim.
---

# minimal-reproduction-designer

Input `reproduction-steps` → output `reduction-trials`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "steps": [
    "open",
    "menu",
    "check"
  ],
  "required": [
    0,
    2
  ]
}
```

## Expected fields (dot paths)

```json
{
  "trials.0.omit": 1
}
```
