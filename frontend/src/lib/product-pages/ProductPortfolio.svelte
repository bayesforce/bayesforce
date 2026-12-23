<script lang="ts">
  import AssetPlaceholder from './AssetPlaceholder.svelte';
  import type { PortfolioSection } from './product-content';

  let { section }: { section: PortfolioSection } = $props();
</script>

<section id={section.id} aria-labelledby={`${section.id}-heading`}>
  <div class="inner">
    <div class="introduction">
      <h2 id={`${section.id}-heading`}>{section.heading}</h2>
      <p>{section.introduction}</p>
    </div>
    <div class="portfolio">
      {#each section.items as item}
        <article>
          <h3>{item.title}</h3>
          <p class="outcome">{item.outcome}</p>
          <p class="detail">{item.detail}</p>
          <AssetPlaceholder asset={item.asset} />
        </article>
      {/each}
    </div>
  </div>
</section>

<style>
  section { padding-block: var(--product-section-space); scroll-margin-top: 2rem; }
  .inner { width: var(--product-width); margin-inline: auto; }
  .introduction { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr); gap: 3rem; align-items: end; margin-bottom: 3rem; }
  h2 { max-width: 20ch; margin: 0; font-size: var(--bf-type-section); font-weight: 500; line-height: 1.15; letter-spacing: -0.025em; text-wrap: balance; }
  .introduction p { max-width: 42ch; margin: 0; color: var(--bf-slate-gray); font-size: var(--bf-type-lead); line-height: 1.6; }
  .portfolio { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.5rem; }
  article { display: flex; flex-direction: column; padding: clamp(1.5rem, 3vw, 2.5rem); border: 1px solid var(--bf-border-gray); background: var(--bf-surface-ivory); }
  h3 { margin: 0; font-size: var(--bf-type-title); font-weight: 500; line-height: 1.3; }
  p { max-width: 42ch; margin: 0; line-height: 1.55; }
  .outcome { margin-top: 1rem; font-size: var(--bf-type-lead); }
  .detail { margin: 0.75rem 0 2rem; color: var(--bf-slate-gray); font-size: var(--bf-type-body); }
  article :global(.asset-placeholder) { min-height: 15rem; margin-top: auto; }
  @media (max-width: 48rem) {
    .introduction, .portfolio { grid-template-columns: 1fr; }
    .introduction { gap: 1.5rem; margin-bottom: 2rem; }
  }
</style>
