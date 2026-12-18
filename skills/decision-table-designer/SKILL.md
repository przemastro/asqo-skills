---
name: decision-table-designer
description: Enumerate categorical conditions and flag absent or conflicting matching rules. Omitted conditions match all.
---

# decision-table-designer

Input `decision-rules` → output `decision-table`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "factors": {
    "os": [
      "android",
      "ios"
    ],
    "mode": [
      "on",
      "off"
    ],
    "lang": [
      "pl",
      "en"
    ]
  },
  "rules": [
    {
      "when": {
        "os": "ios"
      },
      "then": "allow"
    },
    {
      "when": {
        "mode": "off"
      },
      "then": "deny"
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "gaps": 2,
  "conflicts": 2
}
```
