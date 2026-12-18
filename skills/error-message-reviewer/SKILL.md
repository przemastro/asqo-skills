---
name: error-message-reviewer
description: Flag generic errors, unhandled exception text and messages without a recognized Polish or English recovery action.
---

# error-message-reviewer

Input `error-copy` → output `copy-hints`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "messages": [
    {
      "id": "a",
      "text": "Error"
    },
    {
      "id": "b",
      "text": "Please retry"
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "hints.0.generic": true
}
```
