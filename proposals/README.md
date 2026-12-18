# Skill and workflow proposals

The backlog.csv inventory contains unimplemented ideas without run evidence. Store maintenance proposals here only after a run has produced evidence that supports the change. A proposal is not an active skill version.

Each proposal should include:

- the skill or workflow ID and current version;
- the observed problem and linked run/evidence IDs;
- the proposed change and expected effect;
- a regression example that should behave differently;
- privacy review showing that customer data and secrets were removed.

The skill-maintenance agent may prepare a branch or pull request. A reviewer approves the update. The Orchestrator only reads the merged version and pins its ref per run.
