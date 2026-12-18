---
name: dependency-report-reviewer
description: Summarize existing dependency scanner findings by severity and available remediation metadata. No scanning.
---

# dependency-report-reviewer

Input `dependency-findings` → output `dependency-summary`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "findings": [
    {
      "id": "A",
      "severity": "high",
      "fixedVersion": "2"
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "counts.high": 1,
  "withFix.0": "A"
}
```
