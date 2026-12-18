---
name: sql-query-generator
description: Render PostgreSQL read-only null and duplicate count queries using simple quoted identifiers. No database connection.
---

# sql-query-generator

Input `column-checks` → output `read-queries`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "table": "orders",
  "columns": [
    "id"
  ]
}
```

## Expected fields (dot paths)

```json
{
  "queries.length": 2
}
```
