# Data Model

## Core records

`Company` stores identity and account status. `Firmographics` stores industry, size, location, and business model. `Source` records the origin, URL or document identifier, publisher, retrieval time, publication time, and quality rating.

`ResearchFact` contains a factual statement, one or more source references, relevant excerpt or location, observation time, confidence, and verification status. A fact cannot be saved without provenance.

`ObservedSignal` describes an evidence-backed change or pattern and references facts. `ProblemHypothesis` is an interpretation that references signals or facts, states supporting and contradicting evidence, records uncertainty, and is never promoted to a fact.

`OpportunityScore` contains the five dimension scores, explanations, evidence identifiers, missing evidence, rubric version, and total. `Stakeholder` stores authorized professional identity and verified or hypothesized account roles without sensitive-characteristic inference.

`RecommendedAction` links to a problem hypothesis and includes objective, rationale, suggested owner, urgency, and approval state. `OutreachDraft` stores draft content only. `InteractionHistory` records human and system activity. `EvaluationResult` stores quality-test outcomes.

## Evidence graph

`Recommendation → ProblemHypothesis → ObservedSignal → ResearchFact → Source`

Validators require every link. Contradictory evidence is retained and flagged. Confidence always includes both a level and explanation.

## Approval states

`DRAFT → REVIEWED → APPROVED` or `DRAFT/REVIEWED → REJECTED`.

Only a human or explicitly authorized external workflow may approve. Approval does not itself send a message.
