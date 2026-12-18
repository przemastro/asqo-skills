---
name: api-test-designer
description: Draft response coverage and missing-required-input tests. Preserve unspecified expected errors for review.
---

# api-test-designer

Input `api-inventory` → output `api-cases`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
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
}
```

## Expected fields (dot paths)

```json
{
  "cases.1.omit": "query:q"
}
```
