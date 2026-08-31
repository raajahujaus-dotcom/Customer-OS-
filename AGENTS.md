# Repository Instructions

## Product principle

Build high-tech systems that strengthen high-touch customer relationships. AI augments trusted advisors and never replaces human judgment.

## Non-negotiable rules

- Keep `FACT`, `HYPOTHESIS`, and `RECOMMENDATION` distinct in schemas and UI.
- Every fact must contain provenance. Never convert a hypothesis into a fact.
- Every recommendation must trace through hypothesis, signal, fact, and source.
- Use versioned typed schemas for agent handoffs.
- Log concise evidence-backed explanations for every agent decision; never store hidden chain-of-thought.
- Outbound content defaults to `DRAFT` and requires human review. Never add automatic sending without explicit authorization and a separate safety review.
- Use only official or authorized APIs and licensed sources. Do not bypass access controls or infer sensitive characteristics.
- Credentials belong in environment variables or a secret manager. Never commit secrets.
- Optimize for accuracy, evidence quality, thoughtful discovery, strategic planning, and personalization—not message volume.

## Engineering workflow

Keep connectors behind vendor-neutral interfaces and provide deterministic fixtures. Add tests with every behavior change. At the end of each phase, run tests and update the roadmap with what works, limitations, and the next smallest valuable increment.
