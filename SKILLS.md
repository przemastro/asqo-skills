# Local QA skills

All entries below run offline. Use the example input in each linked instruction. The results are candidates for human review. Keep batches under 96,000 JSON characters and exclude secrets.

## review-requirements

[story-analysis](skills/story-analysis/SKILL.md) → [acceptance-criteria-reviewer](skills/acceptance-criteria-reviewer/SKILL.md) → [requirements-gap-detector](skills/requirements-gap-detector/SKILL.md) → [ambiguity-detector](skills/ambiguity-detector/SKILL.md) → [requirements-conflict-detector](skills/requirements-conflict-detector/SKILL.md) → [business-rules-extractor](skills/business-rules-extractor/SKILL.md) → [dependency-analyzer](skills/dependency-analyzer/SKILL.md) → [impact-analyzer](skills/impact-analyzer/SKILL.md) → [testability-reviewer](skills/testability-reviewer/SKILL.md) → [refinement-assistant](skills/refinement-assistant/SKILL.md) → human review

## risk-charters

[risk-based-testing](skills/risk-based-testing/SKILL.md) → [exploratory-charter-designer](skills/exploratory-charter-designer/SKILL.md) → human review

## audit-coverage

[traceability-matrix-generator](skills/traceability-matrix-generator/SKILL.md) → [coverage-analyzer](skills/coverage-analyzer/SKILL.md) → [test-gap-analyzer](skills/test-gap-analyzer/SKILL.md) → human review

## release-review

[release-readiness-reviewer](skills/release-readiness-reviewer/SKILL.md) → [go-no-go-advisor](skills/go-no-go-advisor/SKILL.md) → human review

## draft-defects

[bug-detector](skills/bug-detector/SKILL.md) → [bug-report-generator](skills/bug-report-generator/SKILL.md) → human review

## design-api-checks

[openapi-analyzer](skills/openapi-analyzer/SKILL.md) → [api-test-designer](skills/api-test-designer/SKILL.md) → human review

## review-patch

[git-diff-analyzer](skills/git-diff-analyzer/SKILL.md) → [pull-request-qa-reviewer](skills/pull-request-qa-reviewer/SKILL.md) → human review

## design-story-tests

[story-analysis](skills/story-analysis/SKILL.md) → [acceptance-criteria-reviewer](skills/acceptance-criteria-reviewer/SKILL.md) → [test-case-designer](skills/test-case-designer/SKILL.md) → [test-oracle-designer](skills/test-oracle-designer/SKILL.md) → human review

## review-skill-gaps

[skill-gap-detector](skills/skill-gap-detector/SKILL.md) → [skill-designer](skills/skill-designer/SKILL.md) → human review

## review-interrupted-mission

[mission-postmortem](skills/mission-postmortem/SKILL.md) → [skill-reflection](skills/skill-reflection/SKILL.md) → [lessons-learned-extractor](skills/lessons-learned-extractor/SKILL.md) → human review

## review-workflow-draft

[workflow-designer](skills/workflow-designer/SKILL.md) → [workflow-reviewer](skills/workflow-reviewer/SKILL.md) → human review

## historical-retest-plan

[bug-archaeologist](skills/bug-archaeologist/SKILL.md) → [historical-memory-tester](skills/historical-memory-tester/SKILL.md) → human review

## cross-platform-parity

[device-compatibility-tester](https://github.com/przemastro/asqo-action-skills/blob/master/skills/device-compatibility-tester/SKILL.md) → human review

## digital-twin-tester

[data-reconciliation](https://github.com/przemastro/asqo-action-skills/blob/master/skills/data-reconciliation/SKILL.md) → human review

## ui-api-db-consistency

[database-validator](https://github.com/przemastro/asqo-action-skills/blob/master/skills/database-validator/SKILL.md) → human review

## Contracts

| Skill | Input | Output | Scope |
|---|---|---|---|
| [story-analysis](skills/story-analysis/SKILL.md) | stories | story-review | Parse English or Polish stories and preserve line evidence, actor, goal and benefit when explicit. |
| [acceptance-criteria-reviewer](skills/acceptance-criteria-reviewer/SKILL.md) | story-review | criteria-review | Check ordered Given, When and Then groups in English or Polish. Flag missing steps and preserve source lines. |
| [requirements-gap-detector](skills/requirements-gap-detector/SKILL.md) | criteria-review | gap-review | Flag absent actor, goal, acceptance criteria, missing outcomes and negative paths for clarification. |
| [ambiguity-detector](skills/ambiguity-detector/SKILL.md) | gap-review | ambiguity-review | Highlight vague English and Polish wording by line number. Matches are review hints. |
| [requirements-conflict-detector](skills/requirements-conflict-detector/SKILL.md) | ambiguity-review | conflict-review | Find incompatible values for repeated equals or colon assignments inside a story. Check context manually. |
| [business-rules-extractor](skills/business-rules-extractor/SKILL.md) | conflict-review | rules-review | Extract explicit obligations, conditions, assignments and outcomes with original wording. |
| [dependency-analyzer](skills/dependency-analyzer/SKILL.md) | rules-review | dependency-review | Link explicit dependency declarations in English or Polish to issue IDs and report external references and cycles. |
| [impact-analyzer](skills/impact-analyzer/SKILL.md) | dependency-review | impact-review | Compute transitive downstream story impact per changed dependency including external IDs. |
| [testability-reviewer](skills/testability-reviewer/SKILL.md) | impact-review | testability-review | Identify missing observable outcomes, unresolved ambiguity and conflicting expectations for each story. |
| [refinement-assistant](skills/refinement-assistant/SKILL.md) | testability-review | refinement-report | Build evidence-linked refinement questions in English from gaps, conflicts, vague wording and dependencies. |
| [qa-estimator](skills/qa-estimator/SKILL.md) | task-estimates | effort-estimate | Estimate QA hours using three-point PERT assumptions and explicit contingency. No inferred team velocity. |
| [boundary-value-analyzer](skills/boundary-value-analyzer/SKILL.md) | integer-range | boundaries | Produce three-point boundary values for inclusive integer limits. |
| [equivalence-partitioner](skills/equivalence-partitioner/SKILL.md) | integer-range | partitions | Partition integers into below, inside and above an inclusive range. |
| [negative-test-designer](skills/negative-test-designer/SKILL.md) | integer-range | negative-cases | Propose invalid values for a required strictly typed integer. Confirm rejection policy before use. |
| [pairwise-generator](skills/pairwise-generator/SKILL.md) | factor-levels | pairwise-suite | Cover all pairs of distinct categorical factors using deterministic greedy selection. No constraints. |
| [decision-table-designer](skills/decision-table-designer/SKILL.md) | decision-rules | decision-table | Enumerate categorical conditions and flag absent or conflicting matching rules. Omitted conditions match all. |
| [state-transition-designer](skills/state-transition-designer/SKILL.md) | state-model | transition-tests | Create shortest setup paths for reachable transitions and identify unreachable edges. |
| [end-to-end-designer](skills/end-to-end-designer/SKILL.md) | state-model | journey-tests | Find one shortest action sequence per reachable explicit goal or terminal state. |
| [risk-based-testing](skills/risk-based-testing/SKILL.md) | risk-register | risk-ranking | Rank risks by likelihood times impact using explicit one-to-five scores. |
| [exploratory-charter-designer](skills/exploratory-charter-designer/SKILL.md) | risk-ranking | charters | Allocate a limited exploration timebox proportionally to reviewed risk scores with explicit omissions. |
| [smoke-suite-designer](skills/smoke-suite-designer/SKILL.md) | test-inventory | smoke-selection | Select enabled smoke tags and critical-path tests. Report disabled matching cases. |
| [sanity-suite-designer](skills/sanity-suite-designer/SKILL.md) | test-inventory | sanity-selection | Select smoke checks and sanity cases tied to changed requirements. |
| [regression-suite-designer](skills/regression-suite-designer/SKILL.md) | test-inventory | regression-selection | Prioritize enabled tests by criticality and direct impact and retain unlinked cases for review. |
| [change-based-test-selector](skills/change-based-test-selector/SKILL.md) | test-inventory | change-selection | Select enabled tests directly tracing changed IDs. Flag missing coverage. |
| [traceability-matrix-generator](skills/traceability-matrix-generator/SKILL.md) | test-inventory | trace-matrix | Build a requirement to test matrix with disabled and orphan references separated. |
| [coverage-analyzer](skills/coverage-analyzer/SKILL.md) | trace-matrix | coverage-metrics | Measure linked enabled requirement coverage independently from execution outcomes. |
| [test-gap-analyzer](skills/test-gap-analyzer/SKILL.md) | coverage-metrics | coverage-gaps | Distinguish disabled-only coverage from requirements with no tests. |
| [regression-optimizer](skills/regression-optimizer/SKILL.md) | test-inventory | optimized-suite | Greedily maximize requirement coverage per duration, retaining mandatory tests and reporting missed IDs. |
| [test-parallelization-advisor](skills/test-parallelization-advisor/SKILL.md) | test-inventory | shards | Allocate independent enabled tests to workers by longest predicted duration first. |
| [flaky-test-analyzer](skills/flaky-test-analyzer/SKILL.md) | run-history | flaky-candidates | Flag tests with both passes and failures on the same build and environment. Mixed outcomes require investigation. |
| [quality-trend-analyzer](skills/quality-trend-analyzer/SKILL.md) | run-history | quality-trend | Summarize pass rate per build in supplied order. Exclude skipped and inconclusive results from the denominator. |
| [release-readiness-reviewer](skills/release-readiness-reviewer/SKILL.md) | release-evidence | readiness | Check one build against mandatory test IDs, open blockers and non-passing results. Reject ambiguous retries. |
| [go-no-go-advisor](skills/go-no-go-advisor/SKILL.md) | readiness | release-advice | Recommend holding or requesting release review. Never authorize deployment. |
| [sprint-quality-summary](skills/sprint-quality-summary/SKILL.md) | run-history | sprint-summary | Report distinct test outcomes, attempts and recovered failures in chronological input order. |
| [allure-report-analyzer](skills/allure-report-analyzer/SKILL.md) | allure-results | allure-summary | Summarize exported Allure result JSON with failed, broken and slowest test IDs. |
| [performance-regression-analyzer](skills/performance-regression-analyzer/SKILL.md) | latency-samples | latency-comparison | Compare nearest-rank p50, p95 and p99 on like-for-like latency samples. Flag small samples and zero baselines. |
| [bottleneck-analyzer](skills/bottleneck-analyzer/SKILL.md) | stage-timings | stage-ranking | Rank non-overlapping stage durations by total share and average. Parallel spans must be separated first. |
| [bug-detector](skills/bug-detector/SKILL.md) | observed-checks | discrepancies | Compare exact scalar observations against explicit oracles. Separate missing evidence from mismatches. |
| [bug-report-generator](skills/bug-report-generator/SKILL.md) | discrepancies | defect-drafts | Draft reproducible defect records with missing evidence identified. No issue is submitted. |
| [duplicate-bug-detector](skills/duplicate-bug-detector/SKILL.md) | defect-list | duplicate-bugs | Find possible duplicates by normalized exact title and area. Never merge issues automatically. |
| [defect-pattern-analyzer](skills/defect-pattern-analyzer/SKILL.md) | defect-list | defect-clusters | Group defects by normalized area and rank recurring areas by frequency. |
| [escaped-defect-analyzer](skills/escaped-defect-analyzer/SKILL.md) | defect-list | escape-summary | Calculate production escapes as a share of known QA and production discoveries. Report unclassified issues separately. |
| [ai-cost-analyzer](skills/ai-cost-analyzer/SKILL.md) | model-usage | usage-cost | Estimate cost from supplied uncached per-million token rates in a single currency. No provider calls. |
| [token-efficiency-analyzer](skills/token-efficiency-analyzer/SKILL.md) | model-usage | token-efficiency | Group token usage per model and include rejected calls in tokens per accepted result. |
| [model-comparison](skills/model-comparison/SKILL.md) | graded-runs | paired-scores | Compare mean scores only across cases shared by every model. Use one score in the range zero to one per case. |
| [prompt-regression-analyzer](skills/prompt-regression-analyzer/SKILL.md) | paired-grades | prompt-regressions | Identify per-case grade regressions across two prompt versions with optional absolute tolerance. |
| [model-drift-analyzer](skills/model-drift-analyzer/SKILL.md) | paired-grades | grade-drift | Measure signed and absolute mean changes for paired benchmark scores. No statistical significance claim. |
| [answer-consistency-reviewer](skills/answer-consistency-reviewer/SKILL.md) | repeated-answers | answer-variants | Group normalized text variants by question. This measures lexical rather than semantic variation. |
| [rag-quality-reviewer](skills/rag-quality-reviewer/SKILL.md) | retrieval-results | retrieval-metrics | Measure precision, recall and reciprocal rank on ordered unique document IDs against supplied relevance labels. |
| [agent-permission-reviewer](skills/agent-permission-reviewer/SKILL.md) | permission-trace | permission-findings | Compare recorded operations against an exact allowed set and evidence of required approvals. |
| [openapi-analyzer](skills/openapi-analyzer/SKILL.md) | openapi-document | api-inventory | Inventory OpenAPI 3 HTTP operations, required parameters, request bodies and response codes. Keep unresolved references explicit. |
| [api-test-designer](skills/api-test-designer/SKILL.md) | api-inventory | api-cases | Draft response coverage and missing-required-input tests. Preserve unspecified expected errors for review. |
| [api-breaking-change-detector](skills/api-breaking-change-detector/SKILL.md) | inventory-pair | api-compatibility | Compare operation inventories for removed operations, lost response codes and newly mandatory parameters. Schema compatibility is outside scope. |
| [data-quality-analyzer](skills/data-quality-analyzer/SKILL.md) | tabular-data | data-findings | Find duplicate scalar keys and blank required fields. Only row numbers and column names are returned. |
| [test-data-designer](skills/test-data-designer/SKILL.md) | integer-fields | data-blueprint | Create valid baseline and single-field invalid variants for bounded integer columns. |
| [sql-query-generator](skills/sql-query-generator/SKILL.md) | column-checks | read-queries | Render PostgreSQL read-only null and duplicate count queries using simple quoted identifiers. No database connection. |
| [layout-defect-detector](skills/layout-defect-detector/SKILL.md) | layout-snapshot | layout-findings | Find viewport overflow and overlapping interactive rectangles in one visible layer. Confirm intended scrolling or overlays. |
| [text-truncation-detector](skills/text-truncation-detector/SKILL.md) | text-measurements | overflow-check | Flag horizontal or vertical text overflow from captured client and scroll dimensions. Confirm intentional clipping. |
| [touch-target-analyzer](skills/touch-target-analyzer/SKILL.md) | layout-snapshot | small-controls | Flag interactive rectangles below an explicit size threshold in matching units. Default project heuristic is 44. |
| [contrast-analyzer](skills/contrast-analyzer/SKILL.md) | color-pairs | contrast-ratios | Measure relative luminance contrast for opaque six-digit sRGB hex colors against supplied thresholds. Default is 4.5. |
| [missing-translation-detector](skills/missing-translation-detector/SKILL.md) | locale-pair | locale-gaps | Find missing, blank and unexpected locale keys in flat dictionaries. |
| [translation-reviewer](skills/translation-reviewer/SKILL.md) | locale-pair | locale-review | Check brace and printf placeholders and unchanged translations. No semantic translation grading. |
| [environment-drift-detector](skills/environment-drift-detector/SKILL.md) | config-pair | drift | Compare flat configuration snapshots and disclose only differing key names. Exclusions remain visible. |
| [build-diff-analyzer](skills/build-diff-analyzer/SKILL.md) | artifact-checksums | build-diff | Compare artifact path to checksum manifests. Report unchanged counts and changed paths. |
| [git-diff-analyzer](skills/git-diff-analyzer/SKILL.md) | unified-diff | change-summary | Count changed lines per standard unquoted Git patch file, tracking binary changes and renames without returning source. |
| [pull-request-qa-reviewer](skills/pull-request-qa-reviewer/SKILL.md) | change-summary | pr-checks | Identify changed source without accompanying test files and surface migration, dependency or binary review needs. |
| [automation-code-reviewer](skills/automation-code-reviewer/SKILL.md) | test-sources | code-hints | Heuristic line checks for static waits, focused tests and skipped tests. Report locations only. |
| [assertion-reviewer](skills/assertion-reviewer/SKILL.md) | test-sources | assertion-hints | Find literal boolean expectations, identical simple operands and files with no recognized assertions. Lexical checks only. |
| [locator-strategy-advisor](skills/locator-strategy-advisor/SKILL.md) | control-candidates | locator-options | Rank unique test IDs, role and accessible name pairs, then unique labels. No positional fallback. |
| [duplicate-test-detector](skills/duplicate-test-detector/SKILL.md) | test-steps | duplicate-tests | Find exact normalized ordered step and oracle matches across test IDs. Data-sensitive differences remain distinct. |
| [automation-candidate-selector](skills/automation-candidate-selector/SKILL.md) | automation-estimates | automation-roi | Rank projected effort savings for the supplied horizon including implementation and maintenance minutes. |
| [automation-maintenance-analyzer](skills/automation-maintenance-analyzer/SKILL.md) | repair-history | repair-cost | Aggregate actual repair minutes per test and estimate total cost using an explicit hourly rate. |
| [log-analyzer](skills/log-analyzer/SKILL.md) | log-text | log-counts | Count first recognized severity per line and list error locations without copying log contents. |
| [stacktrace-analyzer](skills/stacktrace-analyzer/SKILL.md) | log-text | stack-summary | Extract JVM exception classes and source file locations from stack frames. Do not retain arbitrary messages. |
| [failure-classifier](skills/failure-classifier/SKILL.md) | log-text | failure-signals | Identify assertion, locator, connectivity and timeout signals without assigning an unverified root cause. |
| [pipeline-failure-analyzer](skills/pipeline-failure-analyzer/SKILL.md) | pipeline-jobs | failed-jobs | Separate blocking and allowed failed jobs and list skipped downstream jobs from a pipeline export. |
| [test-case-designer](skills/test-case-designer/SKILL.md) | criteria-review | test-cases | Convert explicit complete acceptance scenarios into reviewable tests and list incomplete scenarios without inventing steps. |
| [test-oracle-designer](skills/test-oracle-designer/SKILL.md) | test-cases | test-oracles | Extract expected statements and line references. Numeric and text expectations remain subject to human approval. |
| [edge-case-hunter](skills/edge-case-hunter/SKILL.md) | integer-fields | edge-cases | Find singletons, zero crossings, signed limits and lengths around the maximal inclusive value. |
| [error-guessing](skills/error-guessing/SKILL.md) | failure-history | error-hypotheses | Derive targeted exploratory checks from repeated historical triggers and their observed fault symptoms. |
| [application-behavior-modeler](skills/application-behavior-modeler/SKILL.md) | navigation-graph | observed-model | Group observed transitions per state and action, marking ambiguous destinations. No inferred transitions. |
| [figma-compliance](skills/figma-compliance/SKILL.md) | design-pair | design-diff | Compare exported flat design properties against measured UI tokens by stable element ID. No Figma access. |
| [design-consistency-reviewer](skills/design-consistency-reviewer/SKILL.md) | component-tokens | inconsistent-tokens | Find inconsistent token values across instances of the same component variant. |
| [visual-regression](skills/visual-regression/SKILL.md) | pixel-pair | pixel-diff | Compare small equal-sized opaque RGB crops using a per-channel tolerance. No resizing or alignment. |
| [user-friction-detector](skills/user-friction-detector/SKILL.md) | journey-timings | friction-signals | Find slow steps and immediate A to B to A returns. These signals need contextual review. |
| [loading-state-reviewer](skills/loading-state-reviewer/SKILL.md) | loading-trace | loading-issues | Match start, completion and failure events by request ID and report unresolved or late UI states. |
| [error-message-reviewer](skills/error-message-reviewer/SKILL.md) | error-copy | copy-hints | Flag generic errors, unhandled exception text and messages without a recognized Polish or English recovery action. |
| [skill-gap-detector](skills/skill-gap-detector/SKILL.md) | skill-needs | skill-gaps | Distinguish unavailable capabilities from available but unapproved providers without enabling them. |
| [skill-designer](skills/skill-designer/SKILL.md) | skill-gaps | skill-proposals | Draft non-executable proposals for missing capabilities only. Blocked capabilities remain blocked. |
| [skill-duplicate-detector](skills/skill-duplicate-detector/SKILL.md) | skill-contracts | overlap-candidates | Group distinct IDs with identical input, output and capability sets. Matching signatures do not establish equivalence. |
| [skill-evaluation](skills/skill-evaluation/SKILL.md) | skill-trials | skill-scores | Summarize manually graded trials per skill version and compute Wilson lower bounds. No promotion. |
| [skill-optimization](skills/skill-optimization/SKILL.md) | skill-scores | optimization-review | Flag expensive or unreliable skill versions against supplied review budgets. Changes require separate evaluation. |
| [workflow-reviewer](skills/workflow-reviewer/SKILL.md) | workflow-spec | workflow-issues | Report duplicate step IDs, discontinuous data types and missing review gates in declarative workflow JSON. |
| [knowledge-conflict-detector](skills/knowledge-conflict-detector/SKILL.md) | facts | conflicting-facts | Report conflicting explicit values under the same normalized key and scope with source references. |
| [knowledge-freshness-reviewer](skills/knowledge-freshness-reviewer/SKILL.md) | dated-evidence | stale-evidence | Compare UTC calendar dates to an explicit review horizon. Future timestamps are separate. |
| [model-routing-advisor](skills/model-routing-advisor/SKILL.md) | model-options | model-recommendation | Rank approved models satisfying all required capabilities by supplied estimated cost under an explicit budget. |
| [security-checklist-reviewer](skills/security-checklist-reviewer/SKILL.md) | control-evidence | control-review | Reconcile supplied mandatory controls with evidence. A reported pass without a reference stays unverified. |
| [wcag-reviewer](skills/wcag-reviewer/SKILL.md) | accessibility-evidence | accessibility-review | Review supplied criterion results per page. Missing or unsupported checks remain open. No conformance certification. |
| [gdpr-checklist-reviewer](skills/gdpr-checklist-reviewer/SKILL.md) | privacy-evidence | privacy-open-items | Track supplied privacy checklist evidence, owners and unresolved items per processing activity. No legal verdict. |
| [security-requirements-reviewer](skills/security-requirements-reviewer/SKILL.md) | control-requirements | control-trace | Check supplied control IDs for linked requirements, explicit expected outcomes and verification cases. |
| [permission-matrix-reviewer](skills/permission-matrix-reviewer/SKILL.md) | role-matrix | role-diff | Compare approved and observed role-action grants in exported matrices. No requests or account changes. |
| [mobile-permission-reviewer](skills/mobile-permission-reviewer/SKILL.md) | mobile-permissions | mobile-review | Compare declared mobile permission names with reviewed feature rationales and recorded use. |
| [privacy-reviewer](skills/privacy-reviewer/SKILL.md) | data-inventory | privacy-review | Flag fields without a stated purpose, retention period or designated owner. Use field metadata only. |
| [sensitive-data-reviewer](skills/sensitive-data-reviewer/SKILL.md) | text-artifacts | sensitive-locations | Flag possible email, credential field and long-number patterns by artifact index. Never return matched values. |
| [log-privacy-reviewer](skills/log-privacy-reviewer/SKILL.md) | log-text | privacy-locations | Find potentially sensitive log lines by pattern and return line numbers only. No completeness guarantee. |
| [session-policy-reviewer](skills/session-policy-reviewer/SKILL.md) | session-settings | session-gaps | Compare configured idle and absolute timeouts with an explicit project policy in seconds. |
| [authentication-flow-reviewer](skills/authentication-flow-reviewer/SKILL.md) | authentication-trace | authentication-issues | Check recorded login, logout and protected-view events against an explicit signed-out initial state. |
| [dependency-report-reviewer](skills/dependency-report-reviewer/SKILL.md) | dependency-findings | dependency-summary | Summarize existing dependency scanner findings by severity and available remediation metadata. No scanning. |
| [bug-severity-classifier](skills/bug-severity-classifier/SKILL.md) | defect-impact | severity-proposal | Propose impact severity from explicit data loss, blocked flow and workaround flags. Human triage required. |
| [bug-priority-advisor](skills/bug-priority-advisor/SKILL.md) | severity-proposal | priority-proposal | Combine impact severity with explicit release blocking and reach. Use project triage for final priority. |
| [minimal-reproduction-designer](skills/minimal-reproduction-designer/SKILL.md) | reproduction-steps | reduction-trials | Propose one-step omission experiments preserving mandatory setup and assertion steps. No replay or minimality claim. |
| [root-cause-analyzer](skills/root-cause-analyzer/SKILL.md) | causal-evidence | cause-hypotheses | Sort supplied hypotheses by supporting minus contrary evidence references and retain contradictions. No proof of causation. |
| [business-loss-analyzer](skills/business-loss-analyzer/SKILL.md) | impact-inputs | loss-range | Compute scenario loss ranges using supplied exposure, incident fractions and unit costs in one currency. |
| [silent-failure-detector](skills/silent-failure-detector/SKILL.md) | operation-evidence | silent-failures | Find success messages contradicted by explicit persisted-state checks. Missing checks remain unknown. |
| [performance-test-designer](skills/performance-test-designer/SKILL.md) | workload-profile | load-plan | Estimate steady-state request rates and concurrent requests for an approved workload model. No traffic generation. |
| [ux-reviewer](skills/ux-reviewer/SKILL.md) | usability-trials | usability-summary | Summarize observed task completion, assisted success and mean completion time per task. |
| [empty-state-reviewer](skills/empty-state-reviewer/SKILL.md) | empty-states | empty-findings | Review empty collection captures for explanations, next steps and contradictory loaders. |
| [dark-mode-reviewer](skills/dark-mode-reviewer/SKILL.md) | theme-captures | theme-findings | Compare measured light and dark contrast ratios per component using an explicit project threshold. |
| [qa-daily-assistant](skills/qa-daily-assistant/SKILL.md) | work-items | daily-summary | Separate completed, active, planned and blocked QA items for a daily update. |
| [qa-retrospective](skills/qa-retrospective/SKILL.md) | work-items | retro-themes | Cluster recorded blocker reasons by frequency and retain affected work IDs for review. |
| [ai-evaluation-designer](skills/ai-evaluation-designer/SKILL.md) | grading-rubric | evaluation-plan | Normalize positive rubric weights and derive per-dimension maximum contribution to a supplied threshold. |
| [ai-test-designer](skills/ai-test-designer/SKILL.md) | ai-examples | evaluation-cases | Derive baseline, whitespace invariance and missing-input review cases from labeled text examples. |
| [hallucination-reviewer](skills/hallucination-reviewer/SKILL.md) | claim-citations | grounding-gaps | Check exact quote attribution and missing citations against supplied excerpts. No semantic truth judgment. |
| [ai-output-validator](skills/ai-output-validator/SKILL.md) | typed-object | output-violations | Check required top-level JSON field types and list unexpected keys separately. |
| [context-relevance-analyzer](skills/context-relevance-analyzer/SKILL.md) | query-context | lexical-ranking | Rank context fragments by normalized query word coverage. Lexical overlap is only a retrieval hint. |
| [agent-trajectory-reviewer](skills/agent-trajectory-reviewer/SKILL.md) | plan-trace | trajectory-deviations | Compare ordered planned and observed skill IDs and report the first divergence and unfinished suffix. |
| [mission-postmortem](skills/mission-postmortem/SKILL.md) | mission-events | mission-analysis | Identify first interruption, preceding completed steps and later side effects requiring review. |
| [skill-reflection](skills/skill-reflection/SKILL.md) | mission-analysis | reflection | Separate evidenced expected-versus-observed discrepancies from incomplete mission evidence. Do not assign blame. |
| [lessons-learned-extractor](skills/lessons-learned-extractor/SKILL.md) | reflection | lesson-drafts | Draft a regression lesson only from a reviewable discrepancy with evidence. Publication requires independent review. |
| [skill-reviewer](skills/skill-reviewer/SKILL.md) | skill-metadata | metadata-review | Review manifest paths, permission declarations and status for local isolated skills. Never grant trust. |
| [workflow-designer](skills/workflow-designer/SKILL.md) | ordered-contracts | workflow-spec | Draft a linear read-only workflow with type checks and final human review. No execution or publication. |
| [knowledge-consolidator](skills/knowledge-consolidator/SKILL.md) | facts | consolidated-facts | Consolidate equal scalar facts by scope and preserve each source. Contradictions stay separate. |
| [bug-archaeologist](skills/bug-archaeologist/SKILL.md) | defect-history | historical-defects | Retrieve past defects in changed areas and prioritize previously reopened cases. |
| [historical-memory-tester](skills/historical-memory-tester/SKILL.md) | historical-defects | retest-proposals | Extract linked regression test IDs for historical issues and show gaps without executing them. |
| [regression-predictor](skills/regression-predictor/SKILL.md) | defect-history | historical-risk | Rank changed areas by historical issue count plus reopened cases. Heuristic priority, not a probability. |
| [invisible-requirements](skills/invisible-requirements/SKILL.md) | action-inventory | implicit-questions | Generate clarification questions for undocumented cancellation, retry and offline behavior. No implied acceptance criteria. |
| [what-if-analyzer](skills/what-if-analyzer/SKILL.md) | process-faults | fault-scenarios | Combine process stages with hypothetical interruptions and prompt for recovery and persisted-state evidence. |
| [quality-devils-advocate](skills/quality-devils-advocate/SKILL.md) | review-claims | challenge-questions | Challenge claims lacking references, counterexamples or explicit scope. |
| [unknown-unknowns-explorer](skills/unknown-unknowns-explorer/SKILL.md) | coverage-dimensions | untested-intersections | Find missing intersections in supplied coverage dimensions. Cannot infer truly unknown behavior. |
