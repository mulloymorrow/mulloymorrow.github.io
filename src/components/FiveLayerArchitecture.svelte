<script lang="ts">
  let activeLayer = $state<number | null>(null);

  // `ink` is the badge text colour chosen for contrast against `color`.
  const layers = [
    {
      id: 1,
      name: 'Input Classification & Triage',
      job: 'Classify every turn into a risk class; fire deterministic emergency rules before the LLM runs.',
      failure: 'Routing a regulated-advice request to a generic-LLM path',
      budget: 95,
      budgetLabel: 'Highest',
      note: 'The safety system. The LLM never decides which side of the regulated line a request is on.',
      color: '#14b8a6',
      ink: '#04201d',
    },
    {
      id: 2,
      name: 'Retrieval over Vetted Sources',
      job: 'Pull passages from a curated, versioned corpus — never rely on parametric LLM knowledge for substantive content.',
      failure: 'Hallucinated citations, fabricated regulations, outdated rules',
      budget: 72,
      budgetLabel: 'Medium-High',
      note: 'The only path to substantive content. Every chunk carries provenance.',
      color: '#0ea5e9',
      ink: '#03202e',
    },
    {
      id: 3,
      name: 'Constrained Generation',
      job: 'Force cite-or-refuse; schema-enforced output; groundedness verifiers reject unsourced claims.',
      failure: 'Confident-sounding fabrication; advice that crosses the licensure line',
      budget: 55,
      budgetLabel: 'Medium',
      note: 'Structurally incapable of producing unsourced substantive content.',
      color: '#6366f1',
      ink: '#ffffff',
    },
    {
      id: 4,
      name: 'Refusal & Escalation',
      job: 'Detect low confidence, high stakes, or scope violations; route to licensed-professional handoff or emergency contact.',
      failure: "Answering when the system shouldn't",
      budget: 85,
      budgetLabel: 'High',
      note: 'Refusal is warm and specific — not a dead end, but a handoff with context and SLA.',
      color: '#f59e0b',
      ink: '#2b1a00',
    },
    {
      id: 5,
      name: 'Human-in-the-Loop Expert Review',
      job: 'Async licensed-professional queues for flagged, novel, or sampled conversations; edits feed evals.',
      failure: 'Silent regression; novel-case blindness',
      budget: 38,
      budgetLabel: 'Baseline',
      note: 'Expert edits are the primary eval signal — more reliable than user thumbs-up.',
      color: '#8b5cf6',
      ink: '#ffffff',
    },
  ];

  const active = $derived(activeLayer ? layers[activeLayer - 1] : null);

  function toggle(id: number) {
    activeLayer = activeLayer === id ? null : id;
  }
</script>

<figure class="diagram-embed five-layer-arch" aria-label="Five-layer defense architecture diagram">
  <figcaption class="arch-head">
    <span class="arch-title">Five-Layer Defense Architecture</span>
    <span class="arch-sub">Select a layer for the failure it prevents. Bars show relative engineering-reliability investment.</span>
  </figcaption>

  <ol class="arch-layers">
    {#each layers as layer (layer.id)}
      <li class="arch-item" style={`--layer: ${layer.color}; --ink: ${layer.ink}`}>
        <button
          type="button"
          class="arch-layer"
          class:active={activeLayer === layer.id}
          aria-pressed={activeLayer === layer.id}
          aria-controls="arch-detail"
          onclick={() => toggle(layer.id)}
          onmouseenter={() => (activeLayer = layer.id)}
        >
          <span class="arch-badge" aria-hidden="true">L{layer.id}</span>
          <span class="arch-text">
            <span class="arch-name">{layer.name}</span>
            <span class="arch-job">{layer.job}</span>
          </span>
          <span class="arch-budget">
            <span class="arch-budget-label">{layer.budgetLabel}<span class="visually-hidden"> reliability budget</span></span>
            <span class="arch-track" aria-hidden="true"><span class="arch-fill" style={`width: ${layer.budget}%`}></span></span>
          </span>
        </button>
      </li>
    {/each}
  </ol>

  <div id="arch-detail" class="arch-detail" aria-live="polite" style={active ? `--layer: ${active.color}` : ''}>
    {#if active}
      <div class="arch-detail-title">L{active.id} prevents: {active.failure}</div>
      <div class="arch-detail-body">{active.note}</div>
    {:else}
      <div class="arch-detail-title">Reliability budget concentrates on L1 and L4</div>
      <div class="arch-detail-body">They decide whether L2–L3 run at all. A perfect generation pipeline that fires on the wrong request is a worse failure than a refusal.</div>
    {/if}
  </div>
</figure>

<style>
  .five-layer-arch {
    --layer: var(--color-accent);
    background: var(--color-bg-surface);
    border: 1px solid var(--color-border);
    border-radius: 12px;
    padding: 20px;
    font-family: var(--font-body, system-ui);
  }

  .arch-head {
    display: flex;
    flex-direction: column;
    gap: 4px;
    margin-bottom: 16px;
  }

  .arch-title {
    font-family: var(--font-heading, system-ui);
    font-size: 1.05rem;
    font-weight: 700;
    color: var(--color-text-primary);
  }

  .arch-sub {
    font-size: 0.875rem;
    line-height: 1.5;
    color: var(--color-text-secondary);
  }

  .five-layer-arch .arch-layers.arch-layers {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .five-layer-arch .arch-layers > li.arch-item {
    font-size: 1rem;
    line-height: 1.4;
    color: var(--color-text-primary);
    margin: 0;
    padding: 0;
  }

  .five-layer-arch .arch-layers > li.arch-item::before {
    content: none;
  }

  .arch-layer {
    width: 100%;
    display: grid;
    grid-template-columns: auto 1fr minmax(150px, 220px);
    align-items: center;
    gap: 14px;
    padding: 12px 14px;
    text-align: left;
    font: inherit;
    color: inherit;
    background: var(--color-bg-elevated);
    border: 1px solid var(--color-border);
    border-left: 4px solid var(--layer);
    border-radius: 8px;
    cursor: pointer;
    transition: background 0.15s, border-color 0.15s;
  }

  .arch-layer:hover,
  .arch-layer.active {
    background: var(--color-bg-hover);
    border-color: var(--layer);
  }

  .arch-layer:focus-visible {
    outline: 2px solid var(--layer);
    outline-offset: 2px;
  }

  .arch-badge {
    display: inline-grid;
    place-items: center;
    width: 34px;
    height: 34px;
    border-radius: 8px;
    background: var(--layer);
    color: var(--ink);
    font-family: var(--font-mono, monospace);
    font-size: 0.85rem;
    font-weight: 700;
  }

  .arch-text {
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
  }

  .arch-name {
    font-size: 0.98rem;
    font-weight: 600;
    color: var(--color-text-primary);
  }

  .arch-job {
    font-size: 0.875rem;
    line-height: 1.5;
    color: var(--color-text-secondary);
  }

  .arch-budget {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .arch-budget-label {
    font-family: var(--font-mono, monospace);
    font-size: 0.78rem;
    font-weight: 600;
    color: var(--color-text-secondary);
  }

  .arch-track {
    display: block;
    height: 8px;
    border-radius: 4px;
    background: var(--color-border);
    overflow: hidden;
  }

  .arch-fill {
    display: block;
    height: 100%;
    border-radius: 4px;
    background: var(--layer);
  }

  .arch-detail {
    margin-top: 14px;
    padding: 14px 16px;
    border-radius: 8px;
    border: 1px solid var(--color-border);
    border-left: 4px solid var(--layer);
    background: var(--color-bg-elevated);
  }

  
  .arch-detail-title {
    font-size: 0.95rem;
    font-weight: 600;
    color: var(--color-text-primary);
    margin-bottom: 4px;
  }

  .arch-detail-body {
    font-size: 0.9rem;
    line-height: 1.55;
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
    .five-layer-arch {
      padding: 16px 14px;
    }

    .arch-layer {
      grid-template-columns: auto 1fr;
      gap: 10px 12px;
      padding: 12px;
    }

    .arch-budget {
      grid-column: 2;
    }
  }
</style>
