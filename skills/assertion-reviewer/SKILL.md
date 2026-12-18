---
name: assertion-reviewer
description: Find literal boolean expectations, identical simple operands and files with no recognized assertions. Lexical checks only.
---

# assertion-reviewer

Input `test-sources` → output `assertion-hints`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "files": [
    {
      "path": "test.ts",
      "text": "await page.waitForTimeout(1000);\nexpect(true).toBe(true);"
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "suspect.0.line": 2
}
```
