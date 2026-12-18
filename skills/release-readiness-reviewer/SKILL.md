---
name: release-readiness-reviewer
description: Check one build against mandatory test IDs, open blockers and non-passing results. Reject ambiguous retries.
---

# release-readiness-reviewer

Input `release-evidence` → output `readiness`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "runs": [
    {
      "id": "a",
      "result": "Pass",
      "build": "1"
    },
    {
      "id": "b",
      "result": "Fail",
      "build": "1"
    }
  ],
  "required": [
    "a",
    "b",
    "c"
  ],
  "blockers": []
}
```

## Expected fields (dot paths)

```json
{
  "missing.0": "c",
  "failed.0": "b"
}
```
