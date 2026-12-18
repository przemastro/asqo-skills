---
name: environment-drift-detector
description: Compare flat configuration snapshots and disclose only differing key names. Exclusions remain visible.
---

# environment-drift-detector

Input `config-pair` → output `drift`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "baseline": {
    "version": "1",
    "region": "pl"
  },
  "current": {
    "version": "2",
    "platform": "android"
  }
}
```

## Expected fields (dot paths)

```json
{
  "modified.0": "version"
}
```
