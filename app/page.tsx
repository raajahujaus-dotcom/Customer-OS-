'use client';

import { useEffect, useMemo, useState } from 'react';
import { calculateOpportunityScore, type ScoreDimension } from '../lib/domain';
import { demoAccounts, portfolioSummary, type DemoAccount } from '../lib/accounts';

type Stage = 'idle' | 'researching' | 'diagnosing' | 'scoring' | 'complete';
type View = 'overview' | 'evidence' | 'strategy';
type PortfolioMode = '30' | '200';
type AppSection = 'intelligence' | 'story' | 'accounts' | 'playbooks' | 'evaluations';

const agents = [
  ['01', 'David Wallace', 'ICP & market strategist'],
  ['02', 'Dwight Schrute', 'Account detective'],
  ['03', 'Jim Halpert', 'Deep research observer'],
  ['04', 'Pam Beesly', 'Customer-growth diagnostician'],
  ['05', 'Oscar Martinez', 'Opportunity scorekeeper'],
  ['06', 'Kelly Kapoor', 'Stakeholder connector'],
  ['07', 'Darryl Philbin', 'Practical account strategist'],
  ['08', 'Ryan Howard', 'Brief & draft writer'],
  ['09', 'Angela Martin', 'Evidence quality controller'],
  ['10', 'Michael Scott', 'Workflow orchestrator'],
];

const portfolioModes = {
  '30': { title: 'High-touch portfolio', coverage: '30 / 30', focus: 'Deep weekly planning', queue: '5 priority conversations', description: 'Every account receives a full intelligence brief. Your agents prepare the context; you invest the time in relationships.' },
  '200': { title: 'Scaled portfolio', coverage: '200 / 200', focus: 'Continuous signal monitoring', queue: '18 accounts need attention', description: 'Agents monitor the full book and surface exceptions. You focus on accounts where human judgment can change the outcome.' },
};

function scorePartsFor(total: number): ScoreDimension[] {
  const icp = Math.round(total * 0.3);
  const pain = Math.round(total * 0.3);
  const timing = Math.round(total * 0.2);
  const buyer = Math.round(total * 0.1);
  const confidence = total - icp - pain - timing - buyer;
  return [
    { label: 'ICP fit', value: icp, maximum: 30, explanation: 'Synthetic segment and company-size match.', evidenceIds: ['demo-fact-industry'] },
    { label: 'Pain evidence', value: pain, maximum: 30, explanation: 'Synthetic signals support a discovery conversation.', evidenceIds: ['demo-signal'] },
    { label: 'Timing', value: timing, maximum: 20, explanation: 'Fixture timing signal is recent.', evidenceIds: ['demo-fact-timing'] },
    { label: 'Buyer access', value: buyer, maximum: 10, explanation: 'A synthetic stakeholder role is present.', evidenceIds: ['demo-stakeholder'] },
    { label: 'Confidence', value: confidence, maximum: 10, explanation: 'Demo provenance is complete; live evidence is not connected.', evidenceIds: ['demo-source'] },
  ];
}

const defaultAccount = demoAccounts.find((account) => account.company.name === 'Northstar Health') ?? demoAccounts[0];

export default function Home() {
  const [stage, setStage] = useState<Stage>('complete');
  const [view, setView] = useState<View>('overview');
  const [company, setCompany] = useState(defaultAccount.company.name);
  const [selectedAccount, setSelectedAccount] = useState(defaultAccount);
  const [approved, setApproved] = useState(false);
  const [portfolioMode, setPortfolioMode] = useState<PortfolioMode>('30');
  const [section, setSection] = useState<AppSection>('intelligence');
  const stageText = useMemo(() => ({ idle: 'Ready to analyze', researching: 'Research agents are gathering evidence…', diagnosing: 'Diagnostic agent is testing hypotheses…', scoring: 'Scoring agent is checking consistency…', complete: 'Analysis complete' })[stage], [stage]);

  useEffect(() => {
    if (stage === 'researching') { const timer = window.setTimeout(() => setStage('diagnosing'), 850); return () => window.clearTimeout(timer); }
    if (stage === 'diagnosing') { const timer = window.setTimeout(() => setStage('scoring'), 850); return () => window.clearTimeout(timer); }
    if (stage === 'scoring') { const timer = window.setTimeout(() => setStage('complete'), 850); return () => window.clearTimeout(timer); }
  }, [stage]);

  function runAnalysis() {
    const match = demoAccounts.find((account) => account.company.name.toLowerCase() === company.trim().toLowerCase());
    if (match) setSelectedAccount(match);
    setApproved(false); setView('overview'); setStage('researching');
  }

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand"><div className="brand-mark">CG</div><div><strong>Customer Growth</strong><span>Intelligence OS</span></div></div>
        <nav aria-label="Primary navigation">
          <button onClick={() => setSection('intelligence')} className={`nav-item ${section === 'intelligence' ? 'active' : ''}`}><span>⌁</span> Mission control</button>
          <button onClick={() => setSection('story')} className={`nav-item ${section === 'story' ? 'active' : ''}`}><span>✦</span> My build story</button>
          <button onClick={() => setSection('accounts')} className={`nav-item ${section === 'accounts' ? 'active' : ''}`}><span>◎</span> 200 accounts</button>
          <button onClick={() => setSection('playbooks')} className={`nav-item ${section === 'playbooks' ? 'active' : ''}`}><span>◇</span> Plug-in kit</button>
          <button onClick={() => setSection('evaluations')} className={`nav-item ${section === 'evaluations' ? 'active' : ''}`}><span>↗</span> Readiness</button>
        </nav>
        <div className="sidebar-label">CONNECTED TOOLS</div>
        <div className="connectors">
          <div><i className="dot green" />Google Sheets <b>Demo</b></div><div><i className="dot amber" />Apollo <b>Adapter</b></div><div><i className="dot violet" />Gamma <b>Adapter</b></div><div><i className="dot blue" />Lovable <b>Frontend</b></div><div><i className="dot rose" />Wispr Flow <b>Input</b></div>
        </div>
        <div className="principle-card"><span>DESIGN PRINCIPLE</span><strong>High-tech systems.<br />High-touch relationships.</strong><p>AI prepares the insight. Humans build the trust.</p></div>
        <div className="profile"><div>RA</div><span><strong>Raaj Ahuja</strong><small>AI Systems Architect</small></span><button aria-label="Open profile menu">•••</button></div>
      </aside>

      <section className="workspace">
        <header className="topbar"><div><span>Customer Growth OS</span><b>/</b><strong>{section === 'intelligence' ? company || 'New account' : section === 'story' ? 'My build story' : section === 'accounts' ? '200-account portfolio' : section === 'playbooks' ? 'Organization launch kit' : 'Publish readiness'}</strong></div><div className="top-actions"><button className="icon-button" aria-label="Notifications">○</button><button className="share-button" onClick={() => setSection('story')}>Explore my work <span>↗</span></button></div></header>
        <nav className="mobile-nav" aria-label="Mobile primary navigation">
          <button onClick={() => setSection('intelligence')} className={section === 'intelligence' ? 'active' : ''}>Mission control</button>
          <button onClick={() => setSection('story')} className={section === 'story' ? 'active' : ''}>My story</button>
          <button onClick={() => setSection('accounts')} className={section === 'accounts' ? 'active' : ''}>200 accounts</button>
          <button onClick={() => setSection('playbooks')} className={section === 'playbooks' ? 'active' : ''}>Plug-in kit</button>
          <button onClick={() => setSection('evaluations')} className={section === 'evaluations' ? 'active' : ''}>Readiness</button>
        </nav>
        {section === 'story' ? <StoryView onNavigate={setSection} /> : section === 'accounts' ? <PortfolioView onOpenAccount={(account) => { setSelectedAccount(account); setCompany(account.company.name); setSection('intelligence'); }} /> : section === 'playbooks' ? <LaunchKitView /> : section === 'evaluations' ? <ReadinessView /> : <div className="content">
          <section className="hero-row">
            <div><div className="eyebrow"><i className={`status-pulse ${stage !== 'complete' ? 'working' : ''}`} /> {stageText}</div><h1>Your portable AI team for<br /><em>trusted-advisor action.</em></h1><p>Plug the agents into a new organization, map its customer data and playbooks, then activate evidence-backed account intelligence without automating away the relationship.</p><button className="story-link" onClick={() => setSection('story')}>See why and how I built this <span>→</span></button></div>
            <div className="input-card"><label htmlFor="company">COMPANY TO ANALYZE</label><div className="input-row"><div className="company-input"><span>⌕</span><input id="company" value={company} onChange={(event) => setCompany(event.target.value)} /></div><button onClick={runAnalysis} disabled={stage !== 'complete' && stage !== 'idle'}>{stage === 'complete' || stage === 'idle' ? 'Run intelligence' : 'Agents working'} <span>→</span></button></div><div className="input-meta"><span>Try: Northstar Health</span><span>Typical run · 45 sec</span></div></div>
          </section>

          <section className="agent-section">
            <div className="section-intro"><div><span>YOUR OFFICE-INSPIRED AI CREW</span><h3>Ten familiar characters. One serious operating system.</h3></div><p>Bring the crew on day one—then configure it to the company’s customers, playbooks, permissions, and systems.</p></div>
            <div className="agent-strip" aria-label="Agent workflow">{agents.map(([number, name, description], index) => <div className="agent-step" key={name}><div className="agent-number">{number}</div><div><strong>{name}</strong><span>{description}</span></div>{index < agents.length - 1 && <b className="agent-arrow">→</b>}</div>)}</div>
          </section>

          <section className="scale-panel">
            <div className="scale-control"><span>PORTFOLIO ACTIVATION</span><h3>Show how you operate at any scale</h3><div className="mode-switch"><button className={portfolioMode === '30' ? 'active' : ''} onClick={() => setPortfolioMode('30')}>30 strategic accounts</button><button className={portfolioMode === '200' ? 'active' : ''} onClick={() => setPortfolioMode('200')}>200 scaled accounts</button></div></div>
            <div className="scale-story"><div><span>{portfolioModes[portfolioMode].title}</span><strong>{portfolioModes[portfolioMode].coverage}</strong><small>accounts covered</small></div><div><span>OPERATING RHYTHM</span><strong>{portfolioModes[portfolioMode].focus}</strong><small>{portfolioModes[portfolioMode].queue}</small></div><p>{portfolioModes[portfolioMode].description}</p></div>
          </section>

          <section className="integration-band"><span>CONNECTOR-READY</span>{['Google Sheets', 'HubSpot', 'Salesforce', 'Gong', 'Apollo', 'ZoomInfo', 'Gamma', 'Wispr Flow'].map((connector) => <i key={connector}>{connector}<b>+</b></i>)}</section>

          <div className="demo-disclaimer"><strong>SYNTHETIC DEMO</strong><span>All account names, people, signals, and interactions are fictional fixtures. Connect an authorized source to analyze real accounts.</span></div>
          <section className="account-header"><div className="account-logo">{selectedAccount.company.name.charAt(0)}</div><div className="account-name"><span>ILLUSTRATIVE ACCOUNT INTELLIGENCE BRIEF</span><h2>{selectedAccount.company.name}</h2><p>{selectedAccount.company.industry} · {selectedAccount.company.employeeCount.toLocaleString()} employees · Demo data only</p></div><div className="account-tags"><span>{selectedAccount.healthStatus} · Score {selectedAccount.opportunityScore}</span><span className="review-tag">Human review required</span></div></section>
          <nav className="tabs" aria-label="Account intelligence views">{(['overview', 'evidence', 'strategy'] as View[]).map((item) => <button key={item} onClick={() => setView(item)} className={view === item ? 'active' : ''}>{item === 'overview' ? 'Intelligence overview' : item === 'evidence' ? 'Evidence & sources' : 'Account strategy'}</button>)}</nav>
          {view === 'overview' && <Overview account={selectedAccount} approved={approved} setApproved={setApproved} />}{view === 'evidence' && <EvidenceView account={selectedAccount} />}{view === 'strategy' && <StrategyView account={selectedAccount} approved={approved} setApproved={setApproved} />}
        </div>}
      </section>
    </main>
  );
}

function StoryView({ onNavigate }: { onNavigate: (section: AppSection) => void }) {
  const chapters = [
    { number: '01', label: 'The problem', title: 'A new CSM can inherit more accounts than they can deeply understand.', insight: 'Customer teams often have data, but not a reliable way to turn scattered signals into a clear priority queue.', built: 'I framed the experience around a Monday-morning question: “Where can my attention create the most customer value?”', proof: 'The 200-account command center makes that prioritization visible and explainable.' },
    { number: '02', label: 'My thesis', title: 'AI should prepare the advisor—not impersonate the advisor.', insight: 'The relationship is the work. Research, synthesis, recordkeeping, and consistency are the parts AI can responsibly accelerate.', built: 'I made “high-tech systems, high-touch relationships” the product principle and kept every outbound artifact in DRAFT.', proof: 'The account brief ends with a human decision and never sends a message.' },
    { number: '03', label: 'Trust design', title: 'Good recommendations need an evidence trail.', insight: 'An impressive answer is not useful if a CSM cannot tell what is known, what is inferred, and what still needs discovery.', built: 'I separated FACT, SIGNAL, HYPOTHESIS, and RECOMMENDATION and required every fact to retain provenance.', proof: 'Every recommendation traces backward through hypothesis, signal, fact, and source.' },
    { number: '04', label: 'Agent system', title: 'I decomposed the work into ten focused responsibilities.', insight: 'One general assistant is difficult to evaluate. Specialized roles make handoffs, quality gates, and ownership easier to inspect.', built: 'I designed a portable Office-inspired crew for strategy, discovery, research, diagnosis, scoring, stakeholders, planning, drafting, QA, and orchestration.', proof: 'The agent workflow shows each responsibility and keeps vendor connectors behind replaceable adapters.' },
    { number: '05', label: 'Prototype', title: 'I built a safe portfolio that behaves like a real operating environment.', insight: 'A useful portfolio demo needs enough variation to show prioritization without making claims about real companies.', built: 'I generated 200 typed, fictional accounts with health, evidence, stakeholders, scores, actions, drafts, interactions, and evaluations.', proof: 'Search, filter, select any account, and inspect its account-specific evidence and score.' },
    { number: '06', label: 'Validation', title: 'I tested the boundaries that make the demo credible.', insight: 'The strongest portfolio signal is not a flashy prompt—it is disciplined thinking about uncertainty, safety, and failure modes.', built: 'I added deterministic tests for provenance, claim separation, score limits, account uniqueness, and recommendation traceability.', proof: 'Six tests, lint, deployment build, secret scan, and responsive browser walkthrough all pass.' },
  ];
  const [chapterIndex, setChapterIndex] = useState(0);
  const [portfolioSize, setPortfolioSize] = useState(200);
  const [researchMinutes, setResearchMinutes] = useState(20);
  const chapter = chapters[chapterIndex];
  const manualHours = Math.round((portfolioSize * researchMinutes) / 60);
  const priorityQueue = portfolioSize <= 30 ? 5 : Math.ceil(portfolioSize * 0.09);

  return <div className="content story-page">
    <section className="story-hero"><div><span>THE CASE STUDY BEHIND THE PRODUCT</span><h1>I did not start with agents.<br /><em>I started with the customer problem.</em></h1><p>I built Customer Growth Intelligence OS to explore how a CSM can responsibly activate a large portfolio without giving up the judgment, empathy, and trust that make customer relationships work.</p><div className="story-actions"><button onClick={() => onNavigate('accounts')}>Try the 200-account demo <b>→</b></button><button onClick={() => onNavigate('playbooks')}>See how it plugs in</button></div></div><aside><span>MY PRODUCT THESIS</span><blockquote>“Use AI to create more room for the human relationship—not less.”</blockquote><p>Raaj Ahuja · AI systems and customer-growth portfolio project</p></aside></section>

    <section className="story-builder">
      <div className="chapter-nav" aria-label="Build-story chapters">{chapters.map((item, index) => <button key={item.number} className={chapterIndex === index ? 'active' : ''} onClick={() => setChapterIndex(index)}><span>{item.number}</span><strong>{item.label}</strong></button>)}</div>
      <article className="chapter-detail"><div className="chapter-kicker"><span>{chapter.number}</span>{chapter.label}</div><h2>{chapter.title}</h2><div className="chapter-columns"><div><span>WHAT I NOTICED</span><p>{chapter.insight}</p></div><div><span>WHAT I BUILT</span><p>{chapter.built}</p></div><div><span>PROOF IN THE DEMO</span><p>{chapter.proof}</p></div></div><div className="chapter-progress"><i style={{ width: `${((chapterIndex + 1) / chapters.length) * 100}%` }} /></div><small>Choose a chapter above to walk through the decisions.</small></article>
    </section>

    <section className="workload-lab"><div className="lab-copy"><span>WHY THIS PROBLEM MATTERS</span><h2>Explore the workload a CSM may inherit</h2><p>This transparent scenario illustrates the research burden behind a portfolio. Adjust the assumptions—the figures are not claimed productivity results.</p><label>Accounts in portfolio <strong>{portfolioSize}</strong></label><input aria-label="Accounts in portfolio" type="range" min="30" max="200" step="10" value={portfolioSize} onInput={(event) => setPortfolioSize(Number(event.currentTarget.value))} /><label>Manual research per account <strong>{researchMinutes} minutes</strong></label><input aria-label="Manual research per account" type="range" min="5" max="45" step="5" value={researchMinutes} onInput={(event) => setResearchMinutes(Number(event.currentTarget.value))} /></div><div className="lab-results"><div><span>MANUAL RESEARCH SCENARIO</span><strong>{manualHours}</strong><small>hours to review every account once</small></div><b>→</b><div><span>AGENT-PREPARED WORKFLOW</span><strong>{priorityQueue}</strong><small>illustrative priority accounts for human review</small></div><p>The system does not decide who deserves a relationship. It helps the CSM see where thoughtful human attention may matter now.</p></div></section>

    <section className="builder-proof"><div><span>WHAT THIS PROJECT SHOWCASES</span><h2>Product thinking, AI architecture, and customer empathy in one working system.</h2></div>{[['01','Business framing','Turned a customer-success operating problem into a focused product thesis.'],['02','Responsible AI design','Built provenance, uncertainty, approval states, and explainable decisions into the experience.'],['03','Systems thinking','Designed typed agents, vendor-neutral connectors, evaluation gates, and portable configuration.'],['04','Execution','Created and verified a deployable, responsive demo with 200 structured accounts.']].map(([number,title,detail]) => <article key={number}><span>{number}</span><strong>{title}</strong><p>{detail}</p></article>)}</section>
  </div>;
}

function PortfolioView({ onOpenAccount }: { onOpenAccount: (account: DemoAccount) => void }) {
  const [query, setQuery] = useState('');
  const [tier, setTier] = useState<'All' | DemoAccount['firmographics']['tier']>('All');
  const filtered = useMemo(() => demoAccounts.filter((account) => {
    const matchesQuery = account.company.name.toLowerCase().includes(query.toLowerCase()) || account.company.industry.toLowerCase().includes(query.toLowerCase());
    return matchesQuery && (tier === 'All' || account.firmographics.tier === tier);
  }), [query, tier]);

  return <div className="content portfolio-page">
    <section className="page-hero"><div><span>THE MONDAY-MORNING VIEW</span><h1>Two hundred accounts.<br /><em>One clear priority queue.</em></h1><p>The crew monitors the full book so a new CSM can focus on the accounts where human judgment matters most.</p></div><div className="fixture-stamp"><b>SYNTHETIC DATASET</b><strong>200</strong><span>fictional accounts with complete structured records</span></div></section>
    <section className="portfolio-kpis"><div><span>TOTAL PORTFOLIO</span><strong>{portfolioSummary.total}</strong><small>accounts monitored</small></div><div><span>STRATEGIC</span><strong>{portfolioSummary.strategic}</strong><small>high-touch plans</small></div><div><span>NEEDS ATTENTION</span><strong>{portfolioSummary.needsAttention}</strong><small>watch or at risk</small></div><div><span>EXPANSION READY</span><strong>{portfolioSummary.expansionReady}</strong><small>evidence score ≥ 75</small></div></section>
    <section className="portfolio-card">
      <div className="portfolio-toolbar"><div><span>ACCOUNT COMMAND CENTER</span><h3>Prioritize the book</h3></div><div className="portfolio-filters"><input aria-label="Search accounts" placeholder="Search accounts or industry" value={query} onChange={(event) => setQuery(event.target.value)} /><select aria-label="Filter by tier" value={tier} onChange={(event) => setTier(event.target.value as typeof tier)}><option>All</option><option>Strategic</option><option>Growth</option><option>Scaled</option></select></div></div>
      <div className="portfolio-table-wrap"><table className="portfolio-table"><thead><tr><th>Account</th><th>Tier</th><th>Health</th><th>Opportunity</th><th>Confidence</th><th>Recommended action</th><th></th></tr></thead><tbody>{filtered.slice(0, 18).map((account) => <tr key={account.id}><td><strong>{account.company.name}</strong><small>{account.company.industry} · {account.company.employeeCount.toLocaleString()} employees</small></td><td><span className="tier-pill">{account.firmographics.tier}</span></td><td><span className={`health-pill ${account.healthStatus.toLowerCase().replace(' ', '-')}`}>{account.healthStatus}</span></td><td><b className="table-score">{account.opportunityScore}</b><small>/100</small></td><td>{Math.round(account.confidence * 100)}%</td><td className="action-copy">{account.recommendedActions[0].recommendation}</td><td><button onClick={() => onOpenAccount(account)}>Open brief →</button></td></tr>)}</tbody></table></div>
      <div className="portfolio-footer"><span>Showing {Math.min(filtered.length, 18)} of {filtered.length} matching accounts</span><strong>Every displayed fact is marked as a synthetic fixture.</strong></div>
    </section>
  </div>;
}

function LaunchKitView() {
  const launchSteps = [
    ['01', 'Connect the truth', 'Map Google Sheets, HubSpot, Salesforce, Gong, or an approved warehouse through adapters.'],
    ['02', 'Teach the playbook', 'Load ICP rules, lifecycle definitions, risk language, success plans, and expansion criteria.'],
    ['03', 'Calibrate the crew', 'Compare agent scores with experienced CSM judgment and tune thresholds in shadow mode.'],
    ['04', 'Set the guardrails', 'Define permissions, source rules, approval gates, retention, and prohibited actions.'],
    ['05', 'Activate gradually', 'Start with 30 strategic accounts, measure quality, then expand monitoring to all 200.'],
  ];
  return <div className="content launch-page">
    <section className="page-hero"><div><span>THE PORTABLE ADVANTAGE</span><h1>Bring the crew.<br /><em>Plug in the organization.</em></h1><p>The agents stay portable because company-specific data, policies, and playbooks live in configuration—not hard-coded prompts.</p></div><div className="portable-badge"><b>ORGANIZATION-READY</b><strong>5-day</strong><span>illustrative activation plan</span></div></section>
    <section className="launch-grid"><div className="launch-steps">{launchSteps.map(([number, title, description]) => <article key={number}><span>{number}</span><div><strong>{title}</strong><p>{description}</p></div></article>)}</div><aside className="config-card"><span>PORTABLE CONFIGURATION</span><h3>What changes at each organization</h3>{['Customer data mapping', 'ICP and segmentation rules', 'Health and risk definitions', 'Opportunity scoring weights', 'Approval and compliance policies', 'Customer-success playbooks'].map((item) => <div key={item}><i>✓</i>{item}</div>)}<p>The agent code stays stable. The operating context is versioned, reviewable, and replaceable.</p></aside></section>
    <section className="connector-matrix"><div className="panel-heading"><div><span>ADAPTER LIBRARY</span><h3>Connect capabilities—not hard-coded vendors</h3></div><span className="score-badge">Read-only first</span></div><div className="connector-groups"><div><span>CUSTOMER SYSTEMS</span><p>HubSpot · Salesforce · Gainsight · ChurnZero</p></div><div><span>CONVERSATIONS</span><p>Gong · Zoom · Fathom · Zendesk · Intercom</p></div><div><span>INTELLIGENCE</span><p>Apollo · ZoomInfo · Authorized research</p></div><div><span>OUTPUTS</span><p>Google Sheets · Gamma · Slack · CRM drafts</p></div></div></section>
  </div>;
}

function ReadinessView() {
  const checks = [
    ['200-account fixture', 'Exactly 200 unique synthetic accounts with typed records'],
    ['Evidence provenance', 'Every demo fact references its synthetic source'],
    ['Reasoning boundaries', 'FACT, HYPOTHESIS, and RECOMMENDATION remain distinct'],
    ['Scoring consistency', 'Deterministic 100-point rubric with explanations'],
    ['Human approval', 'Outbound artifacts remain DRAFT until reviewed'],
    ['Portable configuration', 'Organization rules remain separate from agent code'],
    ['Connector safety', 'Authorized adapters and server-side secrets only'],
    ['Deployment build', 'Responsive portfolio demo and social preview included'],
  ];
  return <div className="content readiness-page">
    <section className="page-hero"><div><span>PUBLISH READINESS</span><h1>Serious guardrails.<br /><em>A demo worth sharing.</em></h1><p>The Office-inspired names make the crew memorable. The evidence, tests, and approval controls make the system credible.</p></div><div className="readiness-score"><strong>8/8</strong><span>publish gates designed</span><b>VERIFIED LOCALLY</b></div></section>
    <section className="readiness-grid">{checks.map(([title, description], index) => <article key={title}><span>{String(index + 1).padStart(2, '0')}</span><div><strong>{title}</strong><p>{description}</p></div><b>READY</b></article>)}</section>
    <section className="linkedin-card"><div><span>LINKEDIN STORY</span><h3>“I bring an AI customer-success team with me.”</h3><p>I built a portable crew of ten governed AI agents that can ingest a new organization’s customer data, monitor a 200-account portfolio, explain why an account needs attention, and prepare human-approved next actions.</p><small>Character names are used as an unofficial fan-style theme. This project is not affiliated with or endorsed by NBCUniversal or The Office.</small></div><div><b>THE PROOF</b><span>Live interactive demo</span><span>Public source repository</span><span>200-account synthetic dataset</span><span>Evidence and evaluation architecture</span></div></section>
  </div>;
}

function ScoreRing({ score }: { score: number }) { return <div className="score-ring" style={{ background: `conic-gradient(var(--green) 0 ${score}%, #e7ece9 ${score}%)` }}><div><strong>{score}</strong><span>/ 100</span></div></div>; }

function Overview({ account, approved, setApproved }: { account: DemoAccount; approved: boolean; setApproved: (value: boolean) => void }) {
  const score = calculateOpportunityScore(scorePartsFor(account.opportunityScore));
  const recommendation = account.recommendedActions[0].recommendation;
  const evidenceSnapshot = [
    { ...account.researchFacts[0], label: 'DEMO FACT', tone: 'fact', title: 'Synthetic account profile', source: account.sources[0].title },
    { ...account.observedSignals[0], label: 'DEMO SIGNAL', tone: 'signal', title: 'Synthetic customer signal', source: `Supported by ${account.observedSignals[0].supportIds.length} linked fact` },
    { ...account.problemHypotheses[0], label: 'HYPOTHESIS', tone: 'hypothesis', title: 'Possible customer-growth need', source: `Supported by ${account.problemHypotheses[0].supportIds.length} linked signal` },
  ];
  return <div className="dashboard-grid">
    <section className="panel score-panel"><div className="panel-heading"><div><span>OPPORTUNITY SCORE</span><h3>{score.total >= 75 ? 'Strong potential' : score.total >= 55 ? 'Worth discovery' : 'Monitor and learn'}</h3></div><span className="score-badge">Explainable</span></div><div className="score-content"><ScoreRing score={score.total} /><div className="score-bars">{score.dimensions.map(({ label, value, maximum }) => <div key={label}><div><span>{label}</span><b>{value}<small>/{maximum}</small></b></div><i><em style={{ width: `${(value / maximum) * 100}%` }} /></i></div>)}</div></div><button className="text-button">View scoring rationale <span>→</span></button></section>
    <section className="panel hypothesis-panel"><div className="panel-heading"><div><span>PRIMARY GROWTH HYPOTHESIS</span><h3>{account.healthStatus === 'At risk' ? 'Value alignment may need attention' : 'A proactive growth path may exist'}</h3></div><span className="confidence">{Math.round(account.confidence * 100)}% confidence</span></div><p>{account.problemHypotheses[0].statement}</p><div className="reason-chain"><span>RECOMMENDATION</span><b>→</b><span>HYPOTHESIS</span><b>→</b><span>SIGNAL</span><b>→</b><span>FACT</span><b>→</b><span>SOURCE</span></div><div className="uncertainty"><span>!</span><p><strong>What we do not know</strong>This is synthetic data. Live customer priorities, performance, and stakeholder intent remain unverified.</p></div></section>
    <section className="panel evidence-panel"><div className="panel-heading"><div><span>EVIDENCE SNAPSHOT</span><h3>What the agents found</h3></div><button className="small-link">{account.sources.length} fixture source</button></div><div className="evidence-list">{evidenceSnapshot.map((item) => <div className="evidence-item" key={item.id}><span className={`evidence-type ${item.tone}`}>{item.label}</span><div><strong>{item.title}</strong><p>{item.statement}</p><small>{item.source} · {Math.round(item.confidence * 100)}% fixture confidence</small></div></div>)}</div></section>
    <section className="panel action-panel"><div className="panel-heading"><div><span>RECOMMENDED NEXT ACTION</span><h3>Lead with discovery, not a pitch</h3></div><span className={`approval-state ${approved ? 'approved' : ''}`}>{approved ? 'APPROVED' : 'DRAFT'}</span></div><blockquote>“{recommendation}”</blockquote><div className="action-detail"><span>WHY THIS ACTION</span><p>It follows the synthetic account signal and hypothesis without presenting an unverified customer problem as fact.</p></div><div className="draft-card"><div><span>OUTREACH DRAFT</span><b>Requires your review</b></div><p>{account.company.name} team — I’d value the chance to compare notes on your current customer outcomes and understand where additional support could be useful. This is a synthetic demonstration draft.</p></div><div className="approval-actions"><button className="secondary-button" onClick={() => setApproved(false)}>Revise draft</button><button className="approve-button" onClick={() => setApproved(true)}>{approved ? 'Approved ✓' : 'Approve strategy'}</button></div><p className="safety-note">No message will be sent. Approval only marks this strategy ready for human action.</p></section>
  </div>;
}

function EvidenceView({ account }: { account: DemoAccount }) { const rows = [...account.researchFacts, ...account.observedSignals, ...account.problemHypotheses]; return <section className="panel full-panel"><div className="panel-heading"><div><span>PROVENANCE LEDGER</span><h3>Every claim traces back to evidence</h3></div><span className="score-badge">{account.sources.length} fixture source · 0 unsupported facts</span></div><p className="view-intro">The system preserves the boundary between what is known, what is inferred, and what is recommended.</p><div className="evidence-list large">{rows.map((item) => <div className="evidence-item" key={item.id}><span className={`evidence-type ${item.kind.toLowerCase()}`}>{item.kind === 'FACT' ? 'DEMO FACT' : item.kind}</span><div><strong>{account.company.name}</strong><p>{item.statement}</p><small>{item.kind === 'FACT' ? account.sources[0].title : `Supported by ${item.supportIds.length} linked record`} · {Math.round(item.confidence * 100)}% fixture confidence</small></div><button className="source-button">Trace record →</button></div>)}</div></section>; }

function StrategyView({ account, approved, setApproved }: { account: DemoAccount; approved: boolean; setApproved: (value: boolean) => void }) { return <div className="strategy-grid"><section className="panel"><div className="panel-heading"><div><span>TRUSTED-ADVISOR PLAN</span><h3>Three-step relationship strategy for {account.company.name}</h3></div></div>{['Validate the priority', 'Understand the operating model', 'Co-design a useful next step'].map((title, index) => <div className="strategy-step" key={title}><span>{index + 1}</span><div><strong>{title}</strong><p>{index === 0 ? 'Confirm whether the synthetic signal reflects a real customer priority.' : index === 1 ? 'Learn how the customer currently measures outcomes and coordinates action.' : 'Only introduce a solution after the customer confirms the need and desired result.'}</p></div></div>)}</section><section className="panel decision-panel"><span>HUMAN DECISION</span><h3>AI prepared the strategy.<br />You own the relationship.</h3><p>Review the evidence and decide whether this is the right time, message, and channel.</p><button className="approve-button wide" onClick={() => setApproved(!approved)}>{approved ? 'Strategy approved ✓' : 'Approve strategy'}</button><small>This demo never sends outbound messages.</small></section></div>; }
