---
name: wcag-reviewer
description: Review supplied criterion results per page. Missing or unsupported checks remain open. No conformance certification.
---

# wcag-reviewer

Input `accessibility-evidence` → output `accessibility-review`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "required": [
    "1.4.3"
  ],
  "pages": [
    {
      "url": "demo",
      "checks": [
        {
          "id": "1.4.3",
          "status": "pass"
        }
      ]
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "pages.0.unverified.0": "1.4.3"
}
```
