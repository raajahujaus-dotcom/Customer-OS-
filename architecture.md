# Customer Growth Intelligence OS Architecture

## Purpose

Customer Growth Intelligence OS helps revenue and customer-success teams decide which accounts deserve thoughtful attention. AI removes repetitive research and administration; humans remain responsible for judgment, relationships, and outbound communication.

## Architectural principles

- High-tech systems, high-touch relationships.
- A deterministic orchestrator controls the workflow; specialist agents do bounded jobs.
- Agent handoffs use versioned TypeScript schemas rather than unstructured prose.
- Facts, hypotheses, and recommendations are separate objects.
- Every fact requires provenance. Every recommendation must trace to evidence.
- External products are reached through adapters using MCP, authorized APIs, or webhooks.
- No outbound message is sent by default.

## Runtime flow

1. Receive and normalize a company.
2. Create a research plan and query authorized sources.
3. Extract sourced facts and observed signals.
4. Develop explicitly uncertain customer-growth hypotheses.
5. Calculate a deterministic 100-point score.
6. Recommend a human-first next action and optional outreach draft.
7. Require human review and approval.
8. Export structured results to Google Sheets or another authorized destination.

## Components

- **Web application:** portfolio demo and future operator workspace.
- **Orchestrator:** manages agent order, retries, budgets, and approval gates.
- **Agent modules:** discovery, research, diagnosis, scoring, stakeholder mapping, and strategy.
- **Evidence ledger:** stores sources, facts, signals, hypotheses, and their links.
- **Decision log:** captures every agent input, output, explanation, version, and timestamp.
- **Connector gateway:** isolates Apollo, ZoomInfo, search, Google Sheets, Gamma, Lovable, Wispr Flow, and CRM integrations from core logic.
- **Evaluation runner:** tests accuracy, support, source quality, consistency, specificity, and uncertainty.

## Deployment stages

The current deployment is a safe, sample-data portfolio demonstration. A live-data release adds server-side secrets, durable storage, authenticated users, approved provider adapters, and operational monitoring without changing the interface contract.

## Portability model

The agent code is organization-independent. A versioned organization profile supplies field mappings, ICP rules, lifecycle definitions, health and risk signals, scoring thresholds, customer-success playbooks, approval policies, and permitted connectors. A new CSM can therefore bring the same governed agent team into a different organization without bringing previous-employer data or credentials.

The demonstration seeds 200 fictional accounts with complete structured records. These fixtures prove portfolio-scale workflow behavior without making claims about real companies. Live activation replaces the fixture adapter with an authorized CRM, spreadsheet, warehouse, or customer-success-platform adapter.
