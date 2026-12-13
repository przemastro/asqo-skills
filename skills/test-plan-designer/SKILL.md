---
name: test-plan-designer
description: Turn an application map, product requirements, and QA knowledge into a risk-based test plan covering functional and non-functional scenarios. Use for Level 2 diagnostics or when scope, coverage, or regression priorities must be designed.
---

# Test Plan Designer

## Inputs

- Approved application map and discovery evidence.
- Requirements, user stories, acceptance criteria, release goals, and constraints.
- Prior application-specific findings and known risks.

## Procedure

1. Separate sourced facts from assumptions. Link each requirement and risk to its source.
2. Identify critical journeys, roles, data states, integrations, and boundary conditions.
3. Design functional coverage: happy paths, validation, permissions, error handling, recovery, and regression.
4. Consider non-functional coverage only where the environment and mission support it: accessibility, performance, compatibility, security observations, and reliability.
5. Prioritize by user impact, likelihood, detectability, and change exposure. Explain the ranking briefly.
6. Write atomic scenarios with clear preconditions, actions, and observable outcomes. Use Gherkin when the run will be automated.
7. Highlight missing requirements, data needs, and scenarios needing a human decision.
8. Present the plan for approval before execution or writing cases to an external test-management system.

## Outputs

- Risk-ranked test plan with scope and exclusions.
- Scenario set with requirement/risk traceability.
- Data, environment, and adapter requirements.
- Coverage gaps and open questions.
- Recommended next workflow and evidence to collect.

## Requirements

- Capabilities: text reasoning; optional application-map, repository, or QA knowledge retrieval.
- Side effects: read; generated files may be proposed in the run workspace.
- Approval: required before external writes or scope expansion.

## Stop conditions

Do not present assumptions as requirements. Pause if the target release, user role, or acceptance criteria materially change the plan.

Runtime 1.1 accepts {files: [{file, text}], map, knowledge: string[]}. It produces a deterministic Markdown draft. Priorities and integer boundaries are suggestions. Flag partial coverage. Ask QA to confirm assumptions before execution.
