import assert from 'node:assert/strict';
import test from 'node:test';
import { calculateOpportunityScore, validateEvidenceClaim } from '../lib/domain.ts';
import { demoAccounts } from '../lib/accounts.ts';

const dimensions = [
  { label: 'ICP fit', value: 27, maximum: 30, explanation: 'Strong segment match.', evidenceIds: ['fact-1'] },
  { label: 'Pain evidence', value: 24, maximum: 30, explanation: 'Multiple relevant signals.', evidenceIds: ['signal-1'] },
  { label: 'Timing', value: 17, maximum: 20, explanation: 'Recent leadership trigger.', evidenceIds: ['fact-2'] },
  { label: 'Buyer access', value: 7, maximum: 10, explanation: 'Relevant role identified.', evidenceIds: ['stakeholder-1'] },
  { label: 'Confidence', value: 9, maximum: 10, explanation: 'Primary sources corroborate the account.', evidenceIds: ['source-1'] },
];

test('the explainable score is deterministic and totals 84', () => {
  assert.equal(calculateOpportunityScore(dimensions).total, 84);
  assert.equal(calculateOpportunityScore(dimensions).rubricVersion, '1.0');
});

test('a displayed fact without provenance is rejected', () => {
  const errors = validateEvidenceClaim({ id: 'fact-1', kind: 'FACT', statement: 'A factual claim', confidence: 0.8, sourceIds: [], supportIds: [] });
  assert.deepEqual(errors, ['Facts require provenance.']);
});

test('a hypothesis remains distinct and requires support', () => {
  const errors = validateEvidenceClaim({ id: 'hypothesis-1', kind: 'HYPOTHESIS', statement: 'A possible explanation', confidence: 0.6, sourceIds: [], supportIds: [] });
  assert.deepEqual(errors, ['HYPOTHESIS requires supporting evidence.']);
});

test('scores cannot exceed their rubric maximum', () => {
  assert.throws(() => calculateOpportunityScore([{ ...dimensions[0], value: 31 }, ...dimensions.slice(1)]), /outside range/);
});

test('the portable demo seeds exactly 200 unique synthetic accounts', () => {
  assert.equal(demoAccounts.length, 200);
  assert.equal(new Set(demoAccounts.map((account) => account.id)).size, 200);
  assert.equal(new Set(demoAccounts.map((account) => account.company.name)).size, 200);
});

test('every account fact has provenance and every recommendation traces to a hypothesis', () => {
  for (const account of demoAccounts) {
    assert.ok(account.researchFacts.every((fact) => fact.kind === 'FACT' && fact.sourceIds.length > 0));
    assert.ok(account.problemHypotheses.every((hypothesis) => hypothesis.kind === 'HYPOTHESIS' && hypothesis.supportIds.length > 0));
    assert.ok(account.recommendedActions.every((action) => account.problemHypotheses.some((hypothesis) => hypothesis.id === action.hypothesisId)));
    assert.ok(account.opportunityScore >= 0 && account.opportunityScore <= 100);
  }
});
