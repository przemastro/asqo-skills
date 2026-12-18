---
name: workflow-designer
description: Draft a linear read-only workflow with type checks and final human review. No execution or publication.
---

# workflow-designer

Input `ordered-contracts` → output `workflow-spec`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "skills": [
    {
      "id": "a",
      "input": "x",
      "output": "y",
      "capabilities": []
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "steps.1.use": "orchestrator.approval-gate"
}
```
