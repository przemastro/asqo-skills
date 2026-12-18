# Skill management • Package 0

The authoritative discovery list is catalog.yaml. Keep skills/<id>/ flat because the source index uses that exact depth. Domain is searchable metadata. Each manifest.json mirrors its catalog row for offline review. JSON is a YAML-compatible serialization. Update both in the same commit. The validator reads the flat ASQO subset only (plain fields, inline lists). Keep the validator and schema identical in both repositories. The loader still uses SKILL.md, runtime.json and run.js. Catalog metadata alone never grants execution or permission.

## Lifecycle

| Maturity | Location and use |
|---|---|
| PROPOSED | proposals/backlog.csv only |
| DRAFT | Instruction for review only. Existing Appium entries stay discoverable without a runtime |
| EXPERIMENTAL | Isolated test checkout, outside the published skills tree |
| VALIDATED | Synthetic contracts and evaluation passed. Keep the existing human gates and source trust checks |
| STABLE | Reviewer has verified real runs, recorded evidence and approved promotion |
| QUARANTINED | Move out of discovery and remove catalog and workflow references. Preserve a redacted fixture |
| DEPRECATED | Remove from published discovery and document a replacement before retirement |

These are maintenance rules. The current client does not enforce the maturity field. A change to this field alone cannot revoke an already pinned run. Revalidate each new revision and keep launch, review and write approvals separate. No automatic promotion.

## Backlog

The CSV is an inventory of design ideas. A package number is a suggested area for review, not a release commitment. Packages 1–11 cover exploration, requirements, design, mobile, defects, regression, learning, automation, web, integrations and nonfunctional testing respectively. Later means unscheduled. Profiles parameterize exploration. Workflows compose operations. Neither needs its own runtime. Keep evidence-based maintenance proposals separate. Remove a row when its implementation enters the catalog.

## Release check

Use Node 20+ from each repository root. No package install. Run only on trusted, reviewed checkouts. Node VM tests are not a security sandbox.

1. Run `node tools/validate.mjs` and `node --test` in each repository.
2. From asqo-skills run `node tools/validate.mjs ../asqo-action-skills` for cross-source IDs and step contracts, then `node tools/regression.mjs` for synthetic approvals, rejections and actual skill outputs.
3. From asqo-skills run `node tools/compatibility.mjs ../Sandbox ../asqo-action-skills` with a reviewed Sandbox checkout. GitHub transport, local storage, device and invocation are simulated. The source loader, index, skill validator, compiler and Bridge script come from that checkout.
4. Review the diff, changed capabilities and outputs. A new capability needs explicit policy and negative tests in both validator copies. Require evidence before marking STABLE. Do not copy real credentials, captures or personal data into tests.

## Audit baseline

Checked against Sandbox d26d1e60b895617cdaceab1069ab02bc6eafc494. Package 0 retains all nine IDs, versions, runtime files, workflow JSON and existing approval points. No device or live Desktop session was exercised. The six JSON workflows compiled. Longer YAML designs are outside the executable set.

| ID | Version | Evaluation |
|---|---|---|
| story-loader | 1.1.0 | Reads synthetic stories, rejects empty data |
| story-to-gherkin | 1.1.0 | Preserves ordered steps, rejects incomplete cases |
| feature-reader | 2.0.0 | Selects matching tags, rejects unknown scope |
| test-plan-designer | 1.1.0 | Preserves partial coverage and boundary hints |
| execution-reporter | 1.0.1 | Escapes text and preserves inconclusive outcomes |
| app-inspector | 1.1.0 | Preserves partial maps, rejects target drift |
| android-scenario-runner | 2.0.1 | Checks step order and rejects writes in Then |
| gherkin-to-appium | 0.1.0 | DRAFT, instruction only, no executable test |
| appium-self-heal | 0.1.0 | DRAFT, instruction only, no executable test |

The uncatalogued skill-maintenance instruction remains available for maintenance. The intentionally invalid demo-missing-then fixture moved to fixtures/ in asqo-skills. Its missing assertion is regression tested. For the old interactive failure demo use the previous analysis revision 4b96bab108b6a7cacb40563342f267dea61ad5b9 in a test checkout.
