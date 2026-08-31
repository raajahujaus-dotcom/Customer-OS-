export type ClaimKind = 'FACT' | 'SIGNAL' | 'HYPOTHESIS' | 'RECOMMENDATION';
export type ApprovalState = 'DRAFT' | 'REVIEWED' | 'APPROVED' | 'REJECTED';

export interface SourceReference {
  id: string;
  title: string;
  url: string;
  publisher: string;
  observedAt: string;
}

export interface EvidenceClaim {
  id: string;
  kind: ClaimKind;
  statement: string;
  confidence: number;
  sourceIds: string[];
  supportIds: string[];
}

export interface ScoreDimension {
  label: string;
  value: number;
  maximum: number;
  explanation: string;
  evidenceIds: string[];
}

export interface OpportunityScore {
  total: number;
  maximum: 100;
  rubricVersion: '1.0';
  dimensions: ScoreDimension[];
}

export interface AgentDecisionLog {
  runId: string;
  agent: string;
  timestamp: string;
  inputIds: string[];
  outputIds: string[];
  schemaVersion: string;
  rationale: string;
  confidence: number;
}

const expectedMaximums = new Map([
  ['ICP fit', 30],
  ['Pain evidence', 30],
  ['Timing', 20],
  ['Buyer access', 10],
  ['Confidence', 10],
]);

export function calculateOpportunityScore(dimensions: ScoreDimension[]): OpportunityScore {
  if (dimensions.length !== expectedMaximums.size) throw new Error('All five score dimensions are required.');
  for (const dimension of dimensions) {
    const expected = expectedMaximums.get(dimension.label);
    if (expected === undefined || expected !== dimension.maximum) throw new Error(`Invalid maximum for ${dimension.label}.`);
    if (dimension.value < 0 || dimension.value > dimension.maximum) throw new Error(`Score outside range for ${dimension.label}.`);
    if (!dimension.explanation.trim()) throw new Error(`Explanation required for ${dimension.label}.`);
  }
  return { total: dimensions.reduce((sum, dimension) => sum + dimension.value, 0), maximum: 100, rubricVersion: '1.0', dimensions };
}

export function validateEvidenceClaim(claim: EvidenceClaim): string[] {
  const errors: string[] = [];
  if (!claim.statement.trim()) errors.push('A claim statement is required.');
  if (claim.confidence < 0 || claim.confidence > 1) errors.push('Confidence must be between 0 and 1.');
  if (claim.kind === 'FACT' && claim.sourceIds.length === 0) errors.push('Facts require provenance.');
  if ((claim.kind === 'HYPOTHESIS' || claim.kind === 'RECOMMENDATION') && claim.supportIds.length === 0) errors.push(`${claim.kind} requires supporting evidence.`);
  return errors;
}
