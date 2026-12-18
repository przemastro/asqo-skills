---
name: git-diff-analyzer
description: Count changed lines per standard unquoted Git patch file, tracking binary changes and renames without returning source.
---

# git-diff-analyzer

Input `unified-diff` → output `change-summary`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "patch": "diff --git a/a.js b/a.js\n--- a/a.js\n+++ b/a.js\n@@ -1 +1 @@\n-old\n+new"
}
```

## Expected fields (dot paths)

```json
{
  "files.0.added": 1,
  "files.0.removed": 1
}
```
