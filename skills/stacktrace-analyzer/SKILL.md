---
name: stacktrace-analyzer
description: Extract JVM exception classes and source file locations from stack frames. Do not retain arbitrary messages.
---

# stacktrace-analyzer

Input `log-text` → output `stack-summary`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "text": "java.lang.IllegalStateException: detail\n at app.Main.go(Main.java:47)"
}
```

## Expected fields (dot paths)

```json
{
  "frames.0.line": 47
}
```
