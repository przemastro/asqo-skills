---
name: feature-reader
description: Load approved Gherkin files and select the requested suite.
---

Read {files: [{file, text}], scope}. Select @regression for Regression, @smoke for Smoke, @sanity or @smoke for Sanity. Selected files selects all. Return an ordered array of scenario strings for review, never approve them. Reject unsupported syntax and empty selections.