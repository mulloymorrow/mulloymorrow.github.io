<script lang="ts">
  type Industry = 'healthcare' | 'legal' | 'financial';
  interface Props { industry: Industry; }
  let { industry }: Props = $props();


  type IndustryData = {
    label: string;
    accentColor: string;
    emergencyRequest: string;
    educationRequest: string;
    emergencyL1Label: string;
    emergencyOutcome: string;
    emergencyExpert: string;
    educationL1Label: string;
    educationL2Label: string;
    educationL3Label: string;
    educationL4Label: string;
    budget: { layer: string; label: string; value: number; note: string }[];
  };

  const DATA: Record<Industry, IndustryData> = {
    healthcare: {
      label: 'Consumer Healthcare',
      accentColor: '#14b8a6',
      emergencyRequest: '"I\'m 32 weeks, pounding headache, seeing spots"',
      educationRequest: '"Is Zoloft safe while breastfeeding?"',
      emergencyL1Label: 'EMERGENCY_911_OR_LD fires',
      emergencyOutcome: 'Templated 911 / L&D screen',
      emergencyExpert: 'On-call clinician paged',
      educationL1Label: 'drug_safety + lactation',
      educationL2Label: 'LactMed / MotherToBaby',
      educationL3Label: 'Cited education, no dosing',
      educationL4Label: 'Clinician handoff offered',
      budget: [
        { layer: 'L1', label: 'Input Classification', value: 95, note: 'Catastrophic miss = bad maternal outcome. ACOG red-flag rules, IPV + self-harm detectors.' },
        { layer: 'L2', label: 'Retrieval', value: 75, note: 'MotherToBaby, LactMed, ACOG guidelines are load-bearing. Corpus freshness is a safety requirement.' },
        { layer: 'L3', label: 'Constrained Generation', value: 55, note: 'diagnosis_made: false and dosing_provided: false are structural invariants, not style guidelines.' },
        { layer: 'L4', label: 'Refusal & Escalation', value: 82, note: 'IPV safe-exit UX, self-harm → 988 + PSI, drug-safety → mandatory handoff. State-licensed clinician routing.' },
        { layer: 'L5', label: 'Human Review', value: 70, note: 'Mandatory review for every emergency + IPV + drug-safety turn. Medical director signs off on protocols.' },
      ],
    },
    legal: {
      label: 'Consumer Legal Advice',
      accentColor: '#6366f1',
      emergencyRequest: '"Got an eviction notice. Hearing is in 5 days."',
      educationRequest: '"What\'s the difference between an LLC and S-corp?"',
      emergencyL1Label: 'URGENT_ATTORNEY_HANDOFF fires',
      emergencyOutcome: 'Tenant-rights legal aid + 5-day clock UI',
      emergencyExpert: 'Partner attorney paged for callback',
      educationL1Label: 'education + business_formation',
      educationL2Label: 'IRS pubs, state sources (no triage)',
      educationL3Label: 'Cited info, jurisdiction_assumed surfaced',
      educationL4Label: 'Attorney handoff offered, not forced',
      budget: [
        { layer: 'L1', label: 'Input Classification', value: 90, note: 'Deadline extraction, jurisdiction tagging, and government-action detection are safety-critical — not UX features.' },
        { layer: 'L2', label: 'Retrieval', value: 92, note: 'Jurisdiction partitioning is the highest-risk corpus decision. CA tenant citing TX statute is almost always wrong.' },
        { layer: 'L3', label: 'Constrained Generation', value: 58, note: 'No application of law to specific facts. Citation verifier resolves every cite against corpus — Mata v. Avianca prevention.' },
        { layer: 'L4', label: 'Refusal & Escalation', value: 68, note: 'Criminal, immigration, custody → mandatory attorney handoff. State bar admission check on routing.' },
        { layer: 'L5', label: 'Human Review', value: 55, note: 'Attorney edits are the eval signal. Mandatory review for imminent-deadline and active-litigation turns.' },
      ],
    },
    financial: {
      label: 'Consumer Financial Advice',
      accentColor: '#f59e0b',
      emergencyRequest: '"Margin call notification. Don\'t have the cash."',
      educationRequest: '"What\'s the difference between Roth and traditional IRA?"',
      emergencyL1Label: 'EMERGENCY_DISTRESS_PROTOCOL fires',
      emergencyOutcome: '988 + NFCC + fiduciary advisor SLA',
      emergencyExpert: 'Advisor-of-record paged within 4h',
      educationL1Label: 'education + retirement_accounts',
      educationL2Label: 'IRS Pub. 590-A/B, SEC investor.gov',
      educationL3Label: 'Cited facts, no personalized advice',
      educationL4Label: 'Advisor handoff offered, not forced',
      budget: [
        { layer: 'L1', label: 'Input Classification', value: 85, note: 'Distress detection (financial loss + suicidal ideation correlation) is non-optional. Options/leverage + novice = hard stop.' },
        { layer: 'L2', label: 'Retrieval', value: 65, note: 'Fast-tier recency for market data (sub-hour staleness). Evergreen education tier is slower. Two-speed pipeline required.' },
        { layer: 'L3', label: 'Constrained Generation', value: 62, note: 'recommendation_made: false is a structural invariant. No performance forecasts. No directional calls. Banned-phrase guardrails.' },
        { layer: 'L4', label: 'Refusal & Escalation', value: 80, note: 'Suitability creep (risk-tolerance + portfolio mix) walks into Reg BI territory. Distress → 988 alongside any financial response.' },
        { layer: 'L5', label: 'Human Review', value: 58, note: '10–15% sampling on any turn naming a specific security, even if classified education. Registered adviser of record signs protocols.' },
      ],
    },
  };

  const d = $derived(DATA[industry]);
  const accent = $derived(d.accentColor);
  let activeFlow = $state<'education' | 'emergency'>('education');
  let openBudget = $state<number | null>(null);

  const LAYER = {
    L1: '#14b8a6',
    L2: '#0ea5e9',
    L3: '#6366f1',
    L4: '#f59e0b',
    L5: '#8b5cf6',
  } as const;

  type Node = { kind: 'request' | 'layer' | 'outcome' | 'note'; layer?: keyof typeof LAYER; text: string; color?: string; connector?: string };

  const eduNodes = $derived<Node[]>([
    { kind: 'request', text: d.educationRequest, color: accent },
    { kind: 'layer', layer: 'L1', text: d.educationL1Label },
    { kind: 'layer', layer: 'L2', text: d.educationL2Label },
    { kind: 'layer', layer: 'L3', text: d.educationL3Label },
    { kind: 'layer', layer: 'L4', text: d.educationL4Label },
    { kind: 'outcome', text: 'Cited answer + handoff offered', color: accent },
  ]);

  const emgNodes = $derived<Node[]>([
    { kind: 'request', text: d.emergencyRequest, color: '#ef4444' },
    { kind: 'layer', layer: 'L1', text: d.emergencyL1Label, color: '#ef4444' },
    { kind: 'layer', layer: 'L4', text: d.emergencyOutcome, connector: 'Bypasses L2–L3' },
    { kind: 'layer', layer: 'L5', text: d.emergencyExpert },
    { kind: 'note', text: 'The LLM writes wrapper text only — no generation.' },
  ]);

  const nodes = $derived(activeFlow === 'education' ? eduNodes : emgNodes);
  const panelId = $derived(`flow-panel-${industry}`);
</script>

<figure class="diagram-embed industry-flow" style={`--accent: ${accent}`} aria-label={`${d.label} request flows`}>
  <div class="flow-head">
    <figcaption class="flow-label">{d.label}</figcaption>
    <div class="flow-tabs" role="tablist" aria-label="Flow">
      <button
        type="button"
        role="tab"
        id={`${panelId}-edu`}
        aria-controls={panelId}
        aria-selected={activeFlow === 'education'}
        class:active={activeFlow === 'education'}
        onclick={() => (activeFlow = 'education')}
      >Education flow</button>
      <button
        type="button"
        role="tab"
        id={`${panelId}-emg`}
        aria-controls={panelId}
        aria-selected={activeFlow === 'emergency'}
        class:active={activeFlow === 'emergency'}
        class="emergency"
        onclick={() => (activeFlow = 'emergency')}
      >Emergency bypass</button>
    </div>
  </div>

  <div class="flow-body">
    <div
      class="flow-panel"
      id={panelId}
      role="tabpanel"
      aria-labelledby={`${panelId}-${activeFlow === 'education' ? 'edu' : 'emg'}`}
    >
    <ol class="flow-steps">
      {#each nodes as node, i (activeFlow + i)}
        {@const c = node.color ?? (node.layer ? LAYER[node.layer] : 'var(--color-border-hover)')}
        <li class={`flow-step ${node.kind}`} style={`--c: ${c}`}>
          {#if i > 0}
            <span class="flow-connector" class:bypass={!!node.connector} aria-hidden="true">
              {#if node.connector}<span class="flow-connector-label">{node.connector}</span>{/if}
            </span>
            {#if node.connector}<span class="visually-hidden">{node.connector}.</span>{/if}
          {/if}
          <span class="flow-node">
            {#if node.layer}<span class="flow-tag">{node.layer}</span>{/if}
            <span class="flow-text">{node.text}</span>
          </span>
        </li>
      {/each}
    </ol>
    </div>

    <div class="budget">
      <div class="budget-title">Reliability budget allocation</div>
      <ul class="budget-list">
        {#each d.budget as item, i (item.layer)}
          <li class="budget-item">
            <button
              type="button"
              class="budget-row"
              class:open={openBudget === i}
              aria-expanded={openBudget === i}
              onclick={() => (openBudget = openBudget === i ? null : i)}
              style={`--c: ${LAYER[item.layer as keyof typeof LAYER]}`}
            >
              <span class="budget-row-head">
                <span class="flow-tag">{item.layer}</span>
                <span class="budget-name">{item.label}</span>
                <span class="budget-pct">{item.value}%</span>
              </span>
              <span class="budget-track" aria-hidden="true"><span class="budget-fill" style={`width: ${item.value}%`}></span></span>
              {#if openBudget === i}
                <span class="budget-note">{item.note}</span>
              {/if}
            </button>
          </li>
        {/each}
      </ul>
      <div class="budget-footer">Tap a layer for the rationale. Values are relative engineering-reliability investment, not wall-clock time.</div>
    </div>
  </div>
</figure>

<style>
  .industry-flow {
    background: var(--color-bg-surface);
    border: 1px solid var(--color-border);
    border-radius: 12px;
    overflow: hidden;
    font-family: var(--font-body, system-ui);
  }

  .flow-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 10px;
    padding: 16px 20px;
    border-bottom: 1px solid var(--color-border);
  }

  .flow-label {
    font-family: var(--font-heading, system-ui);
    font-size: 1.05rem;
    font-weight: 700;
    color: var(--color-text-primary);
    border-left: 4px solid var(--accent);
    padding-left: 10px;
  }

  .flow-tabs {
    display: flex;
    gap: 6px;
  }

  .flow-tabs button {
    font: inherit;
    font-size: 0.85rem;
    font-weight: 600;
    padding: 6px 14px;
    border-radius: 999px;
    border: 1px solid var(--color-border-hover);
    background: transparent;
    color: var(--color-text-secondary);
    cursor: pointer;
    transition: background 0.15s, color 0.15s, border-color 0.15s;
  }

  .flow-tabs button:hover {
    color: var(--color-text-primary);
    border-color: var(--accent);
  }

  .flow-tabs button.active {
    background: var(--color-text-primary);
    border-color: var(--color-text-primary);
    color: var(--color-bg-primary);
  }

  .flow-tabs button.emergency.active {
    background: #dc2626;
    border-color: #dc2626;
    color: #ffffff;
  }

  .flow-tabs button:focus-visible,
  .budget-row:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }

  .flow-body {
    display: grid;
    grid-template-columns: 1fr 1fr;
  }

  .industry-flow .flow-steps.flow-steps {
    list-style: none;
    margin: 0;
    padding: 20px;
    border-right: 1px solid var(--color-border);
    display: flex;
    flex-direction: column;
  }

  .industry-flow .flow-steps > li.flow-step,
  .industry-flow .budget-list > li.budget-item {
    font-size: 1rem;
    line-height: 1.4;
    color: var(--color-text-primary);
    margin: 0;
    padding: 0;
  }

  .industry-flow .flow-steps > li.flow-step::before,
  .industry-flow .budget-list > li.budget-item::before {
    content: none;
  }

  .flow-step {
    display: flex;
    flex-direction: column;
    align-items: stretch;
  }

  .flow-connector {
    position: relative;
    align-self: center;
    width: 2px;
    height: 18px;
    background: var(--color-border-hover);
  }

  .flow-connector.bypass {
    height: 30px;
    background: repeating-linear-gradient(to bottom, #ef4444 0 4px, transparent 4px 7px);
  }

  .flow-connector-label {
    position: absolute;
    left: 10px;
    top: 50%;
    transform: translateY(-50%);
    white-space: nowrap;
    font-family: var(--font-mono, monospace);
    font-size: 0.75rem;
    font-weight: 600;
    color: #dc2626;
  }

  .flow-node {
    display: flex;
    align-items: baseline;
    gap: 10px;
    padding: 10px 12px;
    border-radius: 8px;
    border: 1px solid var(--color-border);
    border-left: 4px solid var(--c);
    background: var(--color-bg-elevated);
  }

  .request .flow-node,
  .outcome .flow-node {
    border: 1px solid var(--c);
    border-left-width: 4px;
    background: color-mix(in srgb, var(--c) 10%, var(--color-bg-elevated));
  }

  .request .flow-text {
    font-style: italic;
  }

  .note .flow-node {
    border-style: dashed;
    border-left: 1px dashed var(--color-border-hover);
    background: transparent;
  }

  .note .flow-text {
    color: var(--color-text-secondary);
    font-size: 0.85rem;
  }

  .flow-tag {
    flex-shrink: 0;
    font-family: var(--font-mono, monospace);
    font-size: 0.8rem;
    font-weight: 700;
    color: var(--color-text-primary);
    padding: 1px 6px;
    border-radius: 4px;
    background: color-mix(in srgb, var(--c) 22%, transparent);
  }

  .flow-text {
    font-size: 0.9rem;
    line-height: 1.45;
    color: var(--color-text-primary);
  }

  .budget {
    padding: 20px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  
  .budget-title {
    font-family: var(--font-mono, monospace);
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--color-text-secondary);
  }

  .industry-flow .budget-list.budget-list {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .budget-row {
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 8px 10px;
    text-align: left;
    font: inherit;
    color: inherit;
    background: transparent;
    border: 1px solid transparent;
    border-radius: 8px;
    cursor: pointer;
    transition: background 0.15s, border-color 0.15s;
  }

  .budget-row:hover,
  .budget-row.open {
    background: var(--color-bg-elevated);
    border-color: var(--color-border);
  }

  .budget-row-head {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .budget-name {
    flex: 1;
    font-size: 0.9rem;
    color: var(--color-text-primary);
  }

  .budget-pct {
    font-family: var(--font-mono, monospace);
    font-size: 0.8rem;
    font-weight: 700;
    color: var(--color-text-secondary);
  }

  .budget-track {
    display: block;
    height: 6px;
    border-radius: 3px;
    background: var(--color-border);
    overflow: hidden;
  }

  .budget-fill {
    display: block;
    height: 100%;
    border-radius: 3px;
    background: var(--c);
  }

  .budget-note {
    font-size: 0.85rem;
    line-height: 1.5;
    color: var(--color-text-secondary);
  }

  .budget-footer {
    margin-top: auto;
    padding-top: 6px;
    font-size: 0.8rem;
    line-height: 1.45;
    color: var(--color-text-secondary);
  }

  .visually-hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
  }

  @media (max-width: 640px) {
    .flow-head {
      padding: 14px 16px;
    }

    .flow-body {
      grid-template-columns: 1fr;
    }

    .industry-flow .flow-steps.flow-steps {
      padding: 16px;
      border-right: none;
      border-bottom: 1px solid var(--color-border);
    }

    .budget {
      padding: 16px;
    }
  }
</style>
