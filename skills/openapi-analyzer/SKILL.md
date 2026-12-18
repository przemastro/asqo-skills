---
name: openapi-analyzer
description: Inventory OpenAPI 3 HTTP operations, required parameters, request bodies and response codes. Keep unresolved references explicit.
---

# openapi-analyzer

Input `openapi-document` → output `api-inventory`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "openapi": "3.0.3",
  "paths": {
    "/items": {
      "get": {
        "parameters": [
          {
            "in": "query",
            "name": "q",
            "required": true
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    }
  }
}
```

## Expected fields (dot paths)

```json
{
  "operations.0.key": "GET /items",
  "operations.0.required.0": "query:q"
}
```
