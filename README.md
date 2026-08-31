# Customer Growth Intelligence OS

A portfolio-grade demonstration of how multi-agent AI can help revenue and customer-success teams identify account-growth opportunities while preserving trusted-advisor relationships.

The current site is an interactive portfolio case study and sample-data demo. Its “My build story” experience explains the customer problem, product thesis, trust decisions, agent architecture, prototype, and validation process. The working product demonstrates a portable ten-agent crew with an unofficial *The Office (US)*-inspired naming theme, a typed 200-account synthetic portfolio, organization onboarding, agent orchestration, evidence provenance, fact/hypothesis separation, explainable scoring, uncertainty, account strategy, and human approval. See the six design documents in the repository root for the planned live architecture.

All company names, contacts, signals, interactions, and recommendations in the demo dataset are fictional fixtures. They must not be interpreted as claims about real organizations.

The character names are used as a fan-style theme only. The project does not use character likenesses and is not affiliated with or endorsed by NBCUniversal or *The Office*.

## Local development

Use Node.js 22.13 or newer, install dependencies with `pnpm install`, and run `pnpm dev`. Use `pnpm build` for a deployment build.

Do not add real credentials to the repository. Copy `.env.example` to a local environment file and configure only authorized integrations.
