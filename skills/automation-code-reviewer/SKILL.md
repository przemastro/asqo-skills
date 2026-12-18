---
name: automation-code-reviewer
description: Heuristic line checks for static waits, focused tests and skipped tests. Report locations only.
---

# automation-code-reviewer

Input `test-sources` → output `code-hints`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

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
  "hints.0.reason": "fixed wait"
}
```
