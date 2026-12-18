---
name: log-analyzer
description: Count first recognized severity per line and list error locations without copying log contents.
---

# log-analyzer

Input `log-text` → output `log-counts`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "text": "INFO ready\nERROR timeout\nWARN retry"
}
```

## Expected fields (dot paths)

```json
{
  "counts.ERROR": 1,
  "errors.0": 2
}
```
