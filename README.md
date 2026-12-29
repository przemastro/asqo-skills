# ASQO Skills

Analysis skills and declarative workflows for the QA Assistant / Orchestrator. For workflows that use action skills, add both this repository and [asqo-action-skills](https://github.com/przemastro/asqo-action-skills) in Connect → Sources as skills and workflows sources.

The Orchestrator reads these files, validates their contracts, and pins the exact repository revision for each run. Skills describe bounded QA procedures. Workflows compose skills, gates, retries, budgets, and stop conditions. Neither skills nor workflows decide whether a human approval gate has passed.

## Structure

- catalog.yaml — discoverable skills, workflows, and runtime actions.
- skills/skill-name/SKILL.md — concise procedure, inputs, outputs, capabilities, and side-effect requirements.
- workflows/*.json — executable plans. YAML files describe future designs.
- schemas/ — contracts used by the source loader.
- proposals/ — reviewed suggestions for future skill/workflow changes.

## Runtime rules

1. Load a repository ref and validate its files before planning.
2. Pin skill and workflow versions in the run record.
3. Keep application-specific findings and test history in the application's QA knowledge source, not in reusable skill files.
4. Record lessons learned as suggestions linked to evidence. Never mutate this repository during a run.
5. Apply skill changes through a separate maintenance process and review them before merging.

See the catalog.yaml file and the Orchestrator architecture contract at https://github.com/przemastro/Sandbox/tree/master/docs/architecture.

## Android stories

`workflows/android-stories.json` describes the five stages. Each executable skill has a runtime.json contract and a run.js entry. Android actions require review and a separate launch. Start a compatible Szlak QA build in the foreground on its default route. The first runner supports QA-101 and QA-102. Unstructured prose and arbitrary UI actions are unsupported. Reports and features are downloaded explicitly. Runtime modules receive no GitHub credentials.

## Package 0

See [contracts, lifecycle and audit](FOUNDATION.md) and the [design backlog](proposals/backlog.csv). Run `node tools/validate.mjs` and `node --test` before publishing.

## Package 1

Use both repositories at compatible revisions. Refresh sources and review pinned skill revisions. The updated Sandbox registry and validator support these contracts. Existing diagnostic workflows remain unchanged.

- **explore-and-review** runs exploratory-tester on an approved Android target, then navigation-mapper → unvisited-path-detector → dead-end-detector → business-flow-discovery. Check the final JSON at the human review step. Android launch consent is separate. Reject the result to stop reuse.
- **compare-application-maps** runs application-map-differ on JSON with baseline and current maps. Review the diff before reuse. No device is needed.

Example comparison input

```json
{
  "baseline": {"packageName":"pl.asqo.trails","screens":[{"window":"Plan","labels":["Start","Goal"]}]},
  "current": {"packageName":"pl.asqo.trails","screens":[{"window":"Plan","labels":["Start","Goal","Pace"]}]}
}
```

The example shows Pace as an added label. Missing coverage sets partial to true. Use viewKey for stable screen identity when available. Multiple different screens sharing one window can remain ambiguous. A missing observation alone does not establish a regression.

Graph nodes group observations by window, optional viewKey and normalized labels. Dynamic text may split a view. Identical labels can merge views. Unvisited means an observed control with no linked tap. Unconfirmed means a tap lacked a supported destination. Unknown means the control inventory was unavailable, as with legacy label-only exports. Observed controls can include off-screen items. Flows and dead ends are review candidates, never confirmed defects. The graph records a trace, not all possible routes.

Run the checks in FOUNDATION.md with the Package 1 revision of Sandbox. The compatibility check includes simulated device preflight and a synthetic trace through the actual observation loop.

## Local QA expansion

See [skill contracts and examples](SKILLS.md). Use the matching Sandbox validator, refresh the sources and review pinned revisions. No added network or device permissions. Run `node --test` before publishing changes.

### Getting started

Start with review-requirements in Custom workflow. Supply a JSON array, for example

```json
[
  {
    "file": "QA-1.md",
    "text": "# QA-1 Cart\nAs a customer I want to order so that I can receive the package\nGiven an empty cart\nWhen I add an item\nThen the result appears quickly\nLimit: 5\nLimit: 7"
  }
]
```

Look for the vague outcome on line 5 and conflicting limits on lines 6 and 7. The rules are deterministic heuristics. Free prose without structured steps may require clarification. Human review remains mandatory for the supplied workflows.

The comparison workflows digital-twin-tester, cross-platform-parity and ui-api-db-consistency use exported evidence from asqo-action-skills. They compare two flat record sets, per-platform test outcomes and three layer exports respectively. They do not operate two live devices. The executable examples are in the linked skill instructions and tests/qa-cases.json. For integration checks run the commands in FOUNDATION.md using the matching versions of both repositories and Sandbox. The Package 0 audit is historical.
