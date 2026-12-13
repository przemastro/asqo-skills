---
name: execution-reporter
description: Render verified execution records as an offline HTML report.
---

# Execution report

Read results from the workflow in memory. Render verified execution records as an offline HTML report. Return report or stop with an explicit error. Do not approve or persist data.

The executable entry point is run.js. No device or network access.

Accept only Pass, Fail or Inconclusive. Keep missing metadata distinct from evidence and embed only inline images.
