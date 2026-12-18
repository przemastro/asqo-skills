---
name: negative-test-designer
description: Propose invalid values for a required strictly typed integer. Confirm rejection policy before use.
---

# negative-test-designer

Input `integer-range` → output `negative-cases`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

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
  "cases.1.input": 5
}
```
