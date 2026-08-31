# Implementation Roadmap

## Phase 0 — Architecture and portfolio demo

Deliver the architecture set and deploy a realistic interactive interface using sample data. Validate that the evidence chain, scoring rationale, uncertainty, and approval experience are understandable.

**Works:** interactive build-story case study, transparent workload scenario, research simulation, account brief, evidence views, deterministic scoring, strategy review, ten named agents, a complete 200-account synthetic portfolio, portable organization configuration story, and connector-ready presentation.

**Limitations:** the portfolio is an in-memory synthetic fixture rather than a durable live database; there is no live account research, authenticated user workflow, or outbound action.

**Next increment:** replace the fixture adapter with a durable database and one authorized read-only customer-data connector while preserving the same typed account contract.

**Verification completed August 24, 2026:** six automated tests passed, lint passed, the deployment build completed, and the responsive browser walkthrough covered portfolio filtering, account selection, account-specific evidence and scoring, the plug-in kit, and the readiness screen. The demo has not been published or granted additional GitHub access pending owner review.

## Phase 1 — Tested vertical slice

Implement `Company input → research fixture/provider → evidence extraction → hypothesis → score → recommendation → Google Sheets output`. Add structured decision logging and evaluation fixtures.

## Phase 2 — Authorized enrichment

Add Apollo first, then optional ZoomInfo. Introduce source deduplication, rate-limit handling, and stakeholder-role verification.

## Phase 3 — Operator workflow

Add durable account records, authentication, review queues, interaction history, and CRM read access. Preserve approval-only outbound behavior.

## Phase 4 — Portfolio and operational maturity

Add Gamma brief publishing, quality dashboards, cost and latency monitoring, data retention controls, and expanded evaluation baselines.

At every phase: run tests, document what works, document limitations, and select the next smallest valuable increment.
