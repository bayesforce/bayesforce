<script lang="ts">
  import AssetPlaceholder from './AssetPlaceholder.svelte';
  import type { ConnectionsSection } from './product-content';

  let { section }: { section: ConnectionsSection } = $props();
</script>

<section id={section.id} aria-labelledby={`${section.id}-heading`}>
  <div class="inner">
    <div class="introduction">
      <h2 id={`${section.id}-heading`}>{section.heading}</h2>
      <p>{section.introduction}</p>
    </div>
    <div class="body">
      <div class="sources">
        <h3>Context to bring together</h3>
        <ul>{#each section.sources as source}<li>{source}</li>{/each}</ul>
        <p class="result">{section.result}</p>
      </div>
      <AssetPlaceholder asset={section.asset} />
    </div>
    <p class="scope">Illustrative scope. Sources, permissions, and handoffs are defined with each team.</p>
  </div>
</section>

<style>
  section { padding-block: var(--product-section-space); scroll-margin-top: 2rem; }
  .inner { width: var(--product-width); margin-inline: auto; }
  .introduction { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr); gap: 3rem; align-items: end; margin-bottom: 3rem; }
  h2 { max-width: 23ch; margin: 0; font-size: var(--bf-type-section); font-weight: 500; line-height: 1.15; letter-spacing: -0.025em; text-wrap: balance; }
  .introduction p { max-width: 42ch; margin: 0; color: var(--bf-slate-gray); font-size: var(--bf-type-lead); line-height: 1.6; }
  .body { display: grid; grid-template-columns: minmax(0, 0.7fr) minmax(0, 1.3fr); gap: clamp(2rem, 5vw, 5rem); align-items: center; }
  h3 { margin: 0 0 1rem; font-size: var(--bf-type-title); font-weight: 500; }
  ul { margin: 0; padding: 0; list-style: none; border-top: 1px solid var(--bf-border-gray); }
  li { padding: 0.875rem 0; border-bottom: 1px solid var(--bf-border-gray); font-size: var(--bf-type-body); line-height: 1.5; }
  .result { max-width: 34ch; margin: 2rem 0 0; color: var(--bf-slate-gray); font-size: var(--bf-type-body); line-height: 1.6; }
  .scope { margin: 1.25rem 0 0; color: var(--bf-slate-gray); font-size: var(--bf-type-support); line-height: 1.5; }
  @media (max-width: 48rem) {
    .introduction, .body { grid-template-columns: 1fr; }
    .introduction { gap: 1.5rem; margin-bottom: 2rem; }
    .body { gap: 2rem; }
    .result { margin-top: 1.25rem; }
  }
</style>
