---
name: skill-reviewer
description: Review manifest paths, permission declarations and status for local isolated skills. Never grant trust.
---

# skill-reviewer

Input `skill-metadata` → output `metadata-review`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "id": "one",
  "path": "skills/one/SKILL.md",
  "side_effects": [
    "file_write"
  ],
  "capabilities": [
    "isolated_js"
  ],
  "maturity": "DRAFT"
}
```

## Expected fields (dot paths)

```json
{
  "issues.0": "non-read effect"
}
```
