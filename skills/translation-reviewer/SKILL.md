---
name: translation-reviewer
description: Check brace and printf placeholders and unchanged translations. No semantic translation grading.
---

# translation-reviewer

Input `locale-pair` → output `locale-review`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "source": {
    "title": "Cart {n}",
    "save": "Save"
  },
  "target": {
    "title": "Koszyk {m}",
    "extra": "x"
  }
}
```

## Expected fields (dot paths)

```json
{
  "placeholderMismatch.0": "title"
}
```
