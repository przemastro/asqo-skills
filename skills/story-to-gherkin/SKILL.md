---
name: story-to-gherkin
description: Convert explicit Given, When and Then acceptance criteria to reviewable scenarios.
---

# Prepare Gherkin

Read stories from the workflow in memory. Convert explicit Given, When and Then acceptance criteria to reviewable scenarios. Return drafts or stop with an explicit error. Do not approve or persist data.

The executable entry point is run.js. No device or network access.

Use one scenario per input. Preserve explicit assertions. Reject multiple scenarios, examples and missing steps instead of merging conditions. The host supplies the regression tag on export.
