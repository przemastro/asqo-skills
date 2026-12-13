# Verification
Run node --test with Node 20+ from the repository root. Use QA Orchestrator 1.80 or later with both ASQO sources. JSON files are the runnable subset. YAML files describe longer-term workflows, including budgets and optional automation that the JSON profiles do not implement.

- Android Stories uses the dedicated UI. Exported features inherit @regression.
- Run Gherkin takes JSON such as `{"scope":"Regression","files":[{"file":"check.feature","text":"@regression\nFeature: Find\nScenario: Find\nGiven app\nWhen find\nThen list"}]}`. Review the selected strings before the device step. Sanity includes @smoke. Smoke Run restricts selection to @smoke.
- Diagnostic Level 1 requires explicit Android launch and a final map review. Inspect partial coverage before reuse.
- Diagnostic Level 2 and Generate Test Plan accept `{"files":[{"file":"cart.md","text":"# Cart\nFrom 1 to 50 items"}],"map":{"screens":[{"window":"Shop","labels":["Cart"]}]}}`. Confirm the suggested risks manually.
- Reader 2 returns scenario strings. Rebuild saved 1.x reader workflows with a review gate between scenarios and approved.
