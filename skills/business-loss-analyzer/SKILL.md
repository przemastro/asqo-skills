---
name: business-loss-analyzer
description: Compute scenario loss ranges using supplied exposure, incident fractions and unit costs in one currency.
---

# business-loss-analyzer

Input `impact-inputs` → output `loss-range`. Local computation only. Review findings against source evidence. No automatic changes or approvals.

## Example input

```json
{
  "exposure": 100,
  "low": 0.1,
  "high": 0.2,
  "unitCost": 5
}
```

## Expected fields (dot paths)

```json
{
  "low": 50,
  "high": 100
}
```
