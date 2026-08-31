# Evaluation Plan

## Required evaluations

- **Factual accuracy:** facts match their cited sources.
- **Unsupported claims:** factual language without evidence fails validation.
- **Duplicate research:** semantically equivalent facts and repeated source retrievals are flagged.
- **Source quality:** official and primary sources rank above aggregators; recency and relevance are recorded.
- **Scoring consistency:** identical evidence produces identical totals and comparable explanations.
- **Outreach specificity:** drafts reference relevant account context without fabricated personalization.
- **Appropriate uncertainty:** hypotheses use calibrated language and expose missing or contradictory evidence.

## Test layers

Schema tests validate required fields and evidence edges. Unit tests verify deterministic scoring and approval transitions. Connector contract tests use fixtures rather than paid APIs. Workflow tests exercise the complete vertical slice. Curated evaluation cases include strong, weak, conflicting, and insufficient evidence.

## Release gates

No release may contain a supported-claim rate below 100% for displayed facts, scoring arithmetic errors, an outbound path that bypasses approval, committed secrets, or unlabelled sample data. Quality metrics are reported by evaluation version and compared with the previous baseline.
