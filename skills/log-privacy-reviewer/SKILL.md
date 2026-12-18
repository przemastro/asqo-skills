---
name: log-privacy-reviewer
description: Find potentially sensitive log lines by pattern and return line numbers only. No completeness guarantee.
---

# log-privacy-reviewer

Input `log-text` → output `privacy-locations`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "text": "OK\ntoken=example"
}
```

## Expected fields (dot paths)

```json
{
  "lines.0": 2
}
```
