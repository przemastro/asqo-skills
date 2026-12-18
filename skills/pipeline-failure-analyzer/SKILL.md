---
name: pipeline-failure-analyzer
description: Separate blocking and allowed failed jobs and list skipped downstream jobs from a pipeline export.
---

# pipeline-failure-analyzer

Input `pipeline-jobs` → output `failed-jobs`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "jobs": [
    {
      "id": "test",
      "status": "failed"
    },
    {
      "id": "report",
      "status": "skipped",
      "needs": [
        "test"
      ]
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "blocked.0": "report"
}
```
