# Agent Design

## Shared contract

Every agent receives a run identifier, account identifier, schema version, bounded context, source references, and execution budget. Every response includes structured output, confidence, explanation, unresolved questions, warnings, and decision-log metadata.

## The ten-agent team

1. **David Wallace — ICP and Market Strategist:** defines target criteria, exclusions, and fit rationale.
2. **Dwight Schrute — Account Detective:** resolves company identity, gathers authorized firmographics, and prevents duplicates.
3. **Jim Halpert — Deep Research Observer:** plans research, extracts facts, removes duplication, and preserves conflicts.
4. **Pam Beesly — Customer-Growth Diagnostician:** develops retention, engagement, value-realization, and expansion hypotheses.
5. **Oscar Martinez — Opportunity Scorekeeper:** applies the versioned 100-point rubric and returns evidence-linked explanations.
6. **Kelly Kapoor — Stakeholder Connector:** maps verified professional contacts and labels hypothesized influence.
7. **Darryl Philbin — Practical Account Strategist:** recommends discovery-led, trusted-advisor actions.
8. **Ryan Howard — Brief and Draft Writer:** prepares review-required outreach and presentation-ready summaries.
9. **Angela Martin — Evidence Quality Controller:** checks claim support, source quality, duplication, uncertainty, and scoring consistency.
10. **Michael Scott — Workflow Orchestrator:** controls workflow state, routing, retries, quality gates, budgets, and human approvals. It cannot invent account evidence or bypass human review.

The character names are an unofficial fan-style presentation theme. The project does not use character likenesses and is not affiliated with or endorsed by NBCUniversal or *The Office*.

The character names make the system memorable in a portfolio demonstration. Each agent still has a bounded professional role, typed inputs and outputs, and explicit authority limits.

## Decision logging

Every decision log contains agent name, input/output identifiers, prompt and schema versions, model identifier, timestamp, latency, cost when available, confidence, explanation, warnings, and human disposition. Hidden chain-of-thought is never stored; concise decision rationale is.
