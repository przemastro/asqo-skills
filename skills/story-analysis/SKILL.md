---
name: story-analysis
description: Parse English or Polish stories and preserve line evidence, actor, goal and benefit when explicit.
---

# story-analysis

Input `stories` → output `story-review`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
[
  {
    "file": "QA-1.md",
    "text": "# QA-1 Cart\nAs a buyer I want a cart so that I can order\nGiven cart\nWhen I add an item\nThen the cart updates quickly\nLimit: 5\nLimit: 7\nDepends on: QA-2"
  }
]
```

## Expected fields (dot paths)

```json
{
  "stories.0.actor": "buyer",
  "stories.0.id": "QA-1"
}
```
