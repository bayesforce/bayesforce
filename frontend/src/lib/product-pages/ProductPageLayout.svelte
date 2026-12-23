<script lang="ts">
  import { productContent, type ProductName } from './product-content';
  import AssetPlaceholder from './AssetPlaceholder.svelte';
  import ProductStory from './ProductStory.svelte';
  import ProductPortfolio from './ProductPortfolio.svelte';
  import ProductProof from './ProductProof.svelte';
  import ProductConnections from './ProductConnections.svelte';
  import ProductClosing from './ProductClosing.svelte';

  let { product }: { product: ProductName } = $props();
  const content = $derived(productContent[product]);
  const firstSectionId = $derived(content.sections[0].id);
</script>

<svelte:head>
  <meta name="description" content={content.metaDescription} />
</svelte:head>

<div class="product-page">
  <section class="product-hero page-width" aria-labelledby="product-heading">
    <h1 id="product-heading">{content.hero.heading} <span>{content.hero.emphasis}</span></h1>
    <div class="hero-copy">
      <p class="description">{content.hero.description}</p>
      <div class="actions">
        <a class="button primary" href="/connect">Schedule a call</a>
        <a class="button secondary" href={`#${firstSectionId}`}>Explore the work</a>
      </div>
    </div>
  </section>

  <div class="product-stage">
    <div class="page-width">
      <div id="product-preview" class="product-window">
        <AssetPlaceholder asset={content.preview} prominent />
      </div>
    </div>
  </div>

  {#each content.sections as section (section.id)}
    {#if section.kind === 'story'}
      <ProductStory {section} />
    {:else if section.kind === 'portfolio'}
      <ProductPortfolio {section} />
    {:else if section.kind === 'proof'}
      <ProductProof {section} />
    {:else}
      <ProductConnections {section} />
    {/if}
  {/each}

  <ProductClosing closing={content.closing} />
</div>

<style>
  .product-page { --product-width: min(76rem, calc(100% - clamp(2.5rem, 8vw, 8rem))); --product-section-space: clamp(4rem, 7vw, 6rem); }
  .page-width { width: var(--product-width); margin-inline: auto; }
  .product-hero { display: flex; flex-direction: column; align-items: center; padding-block: clamp(3rem, 5vw, 4rem) clamp(2.75rem, 4vw, 3.5rem); text-align: center; }
  h1 { max-width: 19ch; margin: 0; font-size: var(--bf-type-hero); font-weight: 500; line-height: 1.08; letter-spacing: -0.04em; text-wrap: balance; }
  h1 span { display: block; color: var(--bf-accent-text); }
  .hero-copy { max-width: 44rem; margin-top: 1.5rem; }
  .hero-copy p { margin: 0; line-height: 1.5; }
  .description { font-size: var(--bf-type-lead); }
  .actions { display: flex; justify-content: center; flex-wrap: wrap; gap: 0.75rem; margin-top: 1.75rem; }
  .button { display: inline-flex; align-items: center; justify-content: center; min-height: 2.75rem; padding: 0.75rem 1rem; border: 1px solid var(--bf-border-gray); font-size: var(--bf-type-support); font-weight: 500; line-height: 1.25; white-space: nowrap; }
  .primary { color: #fff; background: var(--bf-signal-red); border-color: var(--bf-signal-red); }
  .primary:hover { background: var(--bf-accent-text); border-color: var(--bf-accent-text); }
  .secondary:hover { background: var(--bf-surface-ivory); }
  .product-stage { position: relative; isolation: isolate; padding-bottom: clamp(2rem, 5vw, 4rem); }
  .product-stage::before { content: ''; position: absolute; z-index: -1; top: clamp(8rem, 24vw, 21rem); right: 0; bottom: 0; left: 0; background: var(--bf-graphite); }
  .product-window { padding: 1rem; border: 1px solid var(--bf-border-gray); border-radius: 0.5rem; background: #fff; box-shadow: 0 1.25rem 3rem -1rem #11121526; scroll-margin-top: 1.5rem; }
  @media (max-width: 70rem) { .product-stage::before { top: 30%; } }
  @media (max-width: 40rem) {
    .product-hero { align-items: stretch; padding-block: 2.25rem 2rem; text-align: left; }
    h1 { letter-spacing: -0.03em; }
    .hero-copy { margin-top: 1.5rem; }
    .actions { justify-content: flex-start; margin-top: 1.5rem; }
    .product-window { padding: 0.625rem; border-radius: 0.375rem; }
  }
</style>
