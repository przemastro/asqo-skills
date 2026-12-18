---
name: failure-classifier
description: Identify assertion, locator, connectivity and timeout signals without assigning an unverified root cause.
---

# failure-classifier

Input `log-text` → output `failure-signals`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "text": "INFO ready\nERROR timeout\nWARN retry"
}
```

## Expected fields (dot paths)

```json
{
  "signals.0.category": "timeout"
}
```
