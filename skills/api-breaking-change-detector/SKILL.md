---
name: api-breaking-change-detector
description: Compare operation inventories for removed operations, lost response codes and newly mandatory parameters. Schema compatibility is outside scope.
---

# api-breaking-change-detector

Input `inventory-pair` → output `api-compatibility`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "baseline": {
    "operations": [
      {
        "key": "GET /items",
        "required": [
          "query:q"
        ],
        "responses": [
          "200"
        ]
      }
    ],
    "unresolved": []
  },
  "current": {
    "operations": [
      {
        "key": "GET /items",
        "required": [
          "query:q",
          "body"
        ],
        "responses": [
          "200"
        ]
      }
    ]
  }
}
```

## Expected fields (dot paths)

```json
{
  "changes.0.newRequired.0": "body"
}
```
