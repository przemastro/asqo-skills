---
name: agent-permission-reviewer
description: Compare recorded operations against an exact allowed set and evidence of required approvals.
---

# agent-permission-reviewer

Input `permission-trace` → output `permission-findings`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "allowed": [
    "read",
    "save"
  ],
  "requiresApproval": [
    "save"
  ],
  "events": [
    {
      "op": "save"
    },
    {
      "op": "send"
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "findings.0.reason": "missing approval",
  "findings.1.reason": "outside scope"
}
```
