import type { ApprovalState, EvidenceClaim, SourceReference } from './domain';

export type AccountTier = 'Strategic' | 'Growth' | 'Scaled';
export type HealthStatus = 'Healthy' | 'Watch' | 'At risk';

export interface DemoAccount {
  id: string;
  company: { name: string; domain: string; industry: string; employeeCount: number; region: string };
  firmographics: { tier: AccountTier; annualRevenueBand: string; customerSince: string };
  sources: SourceReference[];
  researchFacts: EvidenceClaim[];
  observedSignals: EvidenceClaim[];
  problemHypotheses: EvidenceClaim[];
  confidence: number;
  opportunityScore: number;
  healthStatus: HealthStatus;
  stakeholders: Array<{ name: string; role: string; relationshipStrength: 'New' | 'Developing' | 'Strong'; verified: boolean }>;
  recommendedActions: Array<{ id: string; recommendation: string; hypothesisId: string; approvalState: ApprovalState }>;
  outreachDrafts: Array<{ id: string; content: string; approvalState: ApprovalState }>;
  interactionHistory: Array<{ occurredAt: string; type: string; summary: string }>;
  evaluationResults: Array<{ check: string; passed: boolean; explanation: string }>;
}

const prefixes = ['Acorn', 'Aster', 'Beacon', 'Bluebird', 'Brightpath', 'Cedar', 'Cobalt', 'Evergreen', 'Firefly', 'Harbor', 'Juniper', 'Kindred', 'Lighthouse', 'Maple', 'Northstar', 'Oakline', 'Pioneer', 'Redwood', 'Silverline', 'Willow'];
const suffixes = ['Analytics', 'Cloud', 'Commerce', 'Health', 'Learning', 'Logistics', 'Networks', 'Robotics', 'Security', 'Systems'];
const industries = ['Healthcare technology', 'B2B software', 'Financial technology', 'Logistics technology', 'Cybersecurity'];
const regions = ['Central', 'East', 'West', 'South', 'International'];

function tierFor(index: number): AccountTier {
  if (index < 30) return 'Strategic';
  if (index < 100) return 'Growth';
  return 'Scaled';
}

function healthFor(index: number): HealthStatus {
  if (index % 9 === 0 || index % 17 === 0) return 'At risk';
  if (index % 4 === 0 || index % 7 === 0) return 'Watch';
  return 'Healthy';
}

function createAccount(index: number): DemoAccount {
  const prefix = prefixes[Math.floor(index / suffixes.length)];
  const suffix = suffixes[index % suffixes.length];
  const companyName = `${prefix} ${suffix}`;
  const id = `demo-account-${String(index + 1).padStart(3, '0')}`;
  const sourceId = `${id}-source-1`;
  const factId = `${id}-fact-1`;
  const signalId = `${id}-signal-1`;
  const hypothesisId = `${id}-hypothesis-1`;
  const score = 42 + ((index * 17) % 53);
  const healthStatus = healthFor(index);
  const tier = tierFor(index);

  return {
    id,
    company: {
      name: companyName,
      domain: `${prefix.toLowerCase()}-${suffix.toLowerCase()}.demo`,
      industry: industries[index % industries.length],
      employeeCount: 180 + ((index * 137) % 4820),
      region: regions[index % regions.length],
    },
    firmographics: {
      tier,
      annualRevenueBand: index % 3 === 0 ? '$100M–$500M' : index % 3 === 1 ? '$25M–$100M' : '$5M–$25M',
      customerSince: `${2021 + (index % 5)}-${String((index % 12) + 1).padStart(2, '0')}-01`,
    },
    sources: [{ id: sourceId, title: 'Synthetic portfolio seed', url: `demo://accounts/${id}`, publisher: 'Customer Growth Intelligence OS', observedAt: '2026-08-24T00:00:00.000Z' }],
    researchFacts: [{ id: factId, kind: 'FACT', statement: `Synthetic account profile for ${companyName}; not a real-world claim.`, confidence: 1, sourceIds: [sourceId], supportIds: [] }],
    observedSignals: [{ id: signalId, kind: 'SIGNAL', statement: healthStatus === 'At risk' ? 'Demo engagement trend requires review.' : healthStatus === 'Watch' ? 'Demo adoption pattern is mixed.' : 'Demo adoption pattern is stable.', confidence: 0.78, sourceIds: [sourceId], supportIds: [factId] }],
    problemHypotheses: [{ id: hypothesisId, kind: 'HYPOTHESIS', statement: healthStatus === 'At risk' ? 'Value realization may need to be re-established.' : 'A proactive success plan may reveal an expansion path.', confidence: 0.64, sourceIds: [], supportIds: [signalId] }],
    confidence: 0.64 + ((index % 28) / 100),
    opportunityScore: score,
    healthStatus,
    stakeholders: [{ name: `Demo Stakeholder ${index + 1}`, role: index % 2 === 0 ? 'Executive sponsor' : 'Program owner', relationshipStrength: index % 5 === 0 ? 'Strong' : index % 3 === 0 ? 'Developing' : 'New', verified: false }],
    recommendedActions: [{ id: `${id}-recommendation-1`, recommendation: healthStatus === 'At risk' ? 'Schedule a value-alignment review.' : score > 75 ? 'Explore an expansion discovery conversation.' : 'Confirm the next customer outcome milestone.', hypothesisId, approvalState: 'DRAFT' }],
    outreachDrafts: [{ id: `${id}-draft-1`, content: 'Synthetic draft requiring account-manager review.', approvalState: 'DRAFT' }],
    interactionHistory: [{ occurredAt: '2026-08-20T00:00:00.000Z', type: 'DEMO_NOTE', summary: 'Synthetic interaction used only for portfolio demonstration.' }],
    evaluationResults: [{ check: 'provenance', passed: true, explanation: 'The synthetic fact references its demo source.' }],
  };
}

export const demoAccounts: DemoAccount[] = Array.from({ length: 200 }, (_, index) => createAccount(index));

export const portfolioSummary = {
  total: demoAccounts.length,
  strategic: demoAccounts.filter((account) => account.firmographics.tier === 'Strategic').length,
  needsAttention: demoAccounts.filter((account) => account.healthStatus !== 'Healthy').length,
  expansionReady: demoAccounts.filter((account) => account.opportunityScore >= 75 && account.healthStatus !== 'At risk').length,
};
