---
name: missing-translation-detector
description: Find missing, blank and unexpected locale keys in flat dictionaries.
---

# missing-translation-detector

Input `locale-pair` → output `locale-gaps`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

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
  "missing.0": "save",
  "extra.0": "extra"
}
```
