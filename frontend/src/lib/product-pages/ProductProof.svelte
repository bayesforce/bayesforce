<script lang="ts">
  import type { ProofSection } from './product-content';

  let { section }: { section: ProofSection } = $props();
</script>

<section id={section.id} class:graphite={section.tone === 'graphite'} aria-labelledby={`${section.id}-heading`}>
  <div class="inner">
    <div class="introduction">
      <h2 id={`${section.id}-heading`}>{section.heading}</h2>
      <p>{section.introduction}</p>
    </div>
    <div class="points">
      {#each section.points as point}
        <article>
          <h3>{point.title}</h3>
          <p>{point.detail}</p>
        </article>
      {/each}
    </div>
  </div>
</section>

<style>
  section { padding-block: var(--product-section-space); background: var(--bf-surface-ivory); scroll-margin-top: 2rem; }
  section.graphite { background: var(--bf-graphite); color: var(--bf-warm-white); }
  .inner { width: var(--product-width); margin-inline: auto; }
  .introduction { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr); gap: 3rem; align-items: end; margin-bottom: 3rem; }
  h2 { max-width: 23ch; margin: 0; font-size: var(--bf-type-section); font-weight: 500; line-height: 1.15; letter-spacing: -0.025em; text-wrap: balance; }
  .introduction p { max-width: 40ch; margin: 0; color: var(--bf-slate-gray); font-size: var(--bf-type-lead); line-height: 1.6; }
  .points { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); border-top: 1px solid var(--bf-border-gray); }
  article { padding: 1.75rem 2rem 0; border-right: 1px solid var(--bf-border-gray); }
  article:first-child { padding-left: 0; }
  article:last-child { padding-right: 0; border-right: 0; }
  h3 { margin: 0; font-size: var(--bf-type-title); font-weight: 500; line-height: 1.3; }
  article p { max-width: 32ch; margin: 0.75rem 0 0; color: var(--bf-slate-gray); font-size: var(--bf-type-body); line-height: 1.6; }
  .graphite .introduction p, .graphite article p { color: #c4c5c7; }
  .graphite .points, .graphite article { border-color: #45464a; }
  @media (max-width: 48rem) {
    .introduction, .points { grid-template-columns: 1fr; }
    .introduction { gap: 1.5rem; margin-bottom: 2rem; }
    article, article:first-child, article:last-child { padding: 1.5rem 0; border-right: 0; border-bottom: 1px solid var(--bf-border-gray); }
    article:last-child { border-bottom: 0; padding-bottom: 0; }
  }
</style>
