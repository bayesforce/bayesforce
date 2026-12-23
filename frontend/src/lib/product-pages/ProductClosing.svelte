<script lang="ts">
  import type { ProductContent } from './product-content';

  let { closing }: { closing: ProductContent['closing'] } = $props();
</script>

<section id="get-started" aria-labelledby="closing-heading">
  <div class="inner">
    <div class="introduction">
      <h2 id="closing-heading">{closing.heading}</h2>
      <div class="invitation">
        <p>{closing.description}</p>
        <a href="/connect">Schedule a call</a>
      </div>
    </div>
    <dl>
      {#each closing.prompts as prompt}
        <div><dt>{prompt.title}</dt><dd>{prompt.detail}</dd></div>
      {/each}
    </dl>
  </div>
</section>

<style>
  section { padding-block: var(--product-section-space); border-top: 1px solid var(--bf-border-gray); background: var(--bf-surface-ivory); scroll-margin-top: 2rem; }
  .inner { width: var(--product-width); margin-inline: auto; }
  .introduction { display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr); gap: clamp(2rem, 7vw, 7rem); align-items: center; }
  h2 { max-width: 22ch; margin: 0; font-size: var(--bf-type-section); font-weight: 500; line-height: 1.15; letter-spacing: -0.025em; text-wrap: balance; }
  .invitation p { max-width: 42ch; margin: 0; color: var(--bf-slate-gray); font-size: var(--bf-type-lead); line-height: 1.65; }
  a { display: inline-flex; align-items: center; justify-content: center; min-height: 2.75rem; padding: 0.75rem 1.5rem; margin-top: 1.5rem; border: 1px solid var(--bf-signal-red); background: var(--bf-signal-red); color: #fff; font-size: var(--bf-type-body); font-weight: 500; }
  a:hover { background: var(--bf-accent-text); border-color: var(--bf-accent-text); }
  dl { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 2rem; margin: 3rem 0 0; padding-top: 2rem; border-top: 1px solid var(--bf-border-gray); }
  dt { font-size: var(--bf-type-body); font-weight: 550; }
  dd { max-width: 34ch; margin: 0.625rem 0 0; color: var(--bf-slate-gray); font-size: var(--bf-type-support); line-height: 1.6; }
  @media (max-width: 48rem) {
    .introduction, dl { grid-template-columns: 1fr; }
    .introduction { gap: 1.5rem; }
    dl { gap: 1.5rem; margin-top: 2rem; }
  }
</style>
