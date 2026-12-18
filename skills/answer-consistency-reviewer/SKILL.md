---
name: answer-consistency-reviewer
description: Group normalized text variants by question. This measures lexical rather than semantic variation.
---

# answer-consistency-reviewer

Input `repeated-answers` → output `answer-variants`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "answers": [
    {
      "id": "q",
      "text": "Yes"
    },
    {
      "id": "q",
      "text": "no"
    }
  ]
}
```

## Expected fields (dot paths)

```json
{
  "questions.0.variants": 2
}
```
