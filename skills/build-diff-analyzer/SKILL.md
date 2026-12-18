---
name: build-diff-analyzer
description: Compare artifact path to checksum manifests. Report unchanged counts and changed paths.
---

# build-diff-analyzer

Input `artifact-checksums` → output `build-diff`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "baseline": {
    "app.js": "aaa"
  },
  "current": {
    "app.js": "bbb"
  }
}
```

## Expected fields (dot paths)

```json
{
  "modified.0": "app.js"
}
```
