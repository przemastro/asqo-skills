---
name: equivalence-partitioner
description: Partition integers into below, inside and above an inclusive range.
---

# equivalence-partitioner

Input `integer-range` → output `partitions`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "min": 1,
  "max": 4
}
```

## Expected fields (dot paths)

```json
{
  "partitions.2.example": 5
}
```
