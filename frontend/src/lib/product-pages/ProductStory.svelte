<script lang="ts">
  import AssetPlaceholder from './AssetPlaceholder.svelte';
  import type { StorySection } from './product-content';

  let { section }: { section: StorySection } = $props();
</script>

<section id={section.id} class:ivory={section.tone === 'ivory'} class:graphite={section.tone === 'graphite'} aria-labelledby={`${section.id}-heading`}>
  <div class="inner" class:reverse={section.placement === 'left'}>
    <div class="copy">
      <h2 id={`${section.id}-heading`}>{section.heading}</h2>
      <p class="lead">{section.lead}</p>
      {#if section.detail}<p class="detail">{section.detail}</p>{/if}
    </div>
    <AssetPlaceholder asset={section.asset} />
  </div>
</section>

<style>
  section { padding-block: var(--product-section-space); scroll-margin-top: 2rem; }
  section.ivory { background: var(--bf-surface-ivory); }
  section.graphite { background: var(--bf-graphite); color: var(--bf-warm-white); }
  .inner { display: grid; grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr); gap: clamp(3rem, 7vw, 7rem); align-items: center; width: var(--product-width); margin-inline: auto; }
  .inner.reverse { grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr); }
  .inner.reverse .copy { order: 2; }
  h2 { max-width: 18ch; margin: 0; font-size: var(--bf-type-section); font-weight: 500; line-height: 1.15; letter-spacing: -0.025em; text-wrap: balance; }
  p { max-width: 47ch; margin: 0; line-height: 1.6; }
  .lead { margin-top: 1.5rem; font-size: var(--bf-type-lead); }
  .detail { margin-top: 1.25rem; color: var(--bf-slate-gray); font-size: var(--bf-type-body); }
  .graphite .detail { color: #c4c5c7; }
  @media (max-width: 48rem) {
    .inner, .inner.reverse { grid-template-columns: 1fr; gap: 2rem; }
    .inner.reverse .copy { order: 0; }
  }
</style>
