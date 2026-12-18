---
name: unknown-unknowns-explorer
description: Find missing intersections in supplied coverage dimensions. Cannot infer truly unknown behavior.
---

# unknown-unknowns-explorer

Input `coverage-dimensions` → output `untested-intersections`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "factors": {
    "os": [
      "android",
      "ios"
    ],
    "mode": [
      "on",
      "off"
    ],
    "lang": [
      "pl",
      "en"
    ]
  },
  "observed": []
}
```

## Expected fields (dot paths)

```json
{
  "missing.length": 8
}
```
