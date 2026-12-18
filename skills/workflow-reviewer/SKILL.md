---
name: workflow-reviewer
description: Report duplicate step IDs, discontinuous data types and missing review gates in declarative workflow JSON.
---

# workflow-reviewer

Input `workflow-spec` → output `workflow-issues`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "steps": [
    {
      "id": "a",
      "use": "one",
      "input": "x",
      "output": "y"
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "issues.0.reason": "missing review"
}
```
