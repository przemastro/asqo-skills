---
name: story-loader
description: Load Jira-style Markdown user stories from the selected application repository or from local files before preparing test scenarios.
---

For repository input call the host's read-stories capability, scoped to qa/stories at the selected commit. Preserve the role, goal, benefit and acceptance criteria verbatim. Return file, title, text and repository provenance. For local inputs preserve file and text. Report missing or unreadable input. Never generate scenarios or request repository credentials.
