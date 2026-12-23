<script lang="ts">
  import type { AssetBrief } from './product-content';

  let { asset, prominent = false }: { asset: AssetBrief; prominent?: boolean } = $props();
</script>

<div class="asset-placeholder" class:prominent role="note" aria-label={`Planned ${asset.format}`}>
  <span class="label">Visual to design</span>
  <strong>{asset.format}</strong>
  <p>{asset.description}</p>
</div>

<style>
  .asset-placeholder {
    display: flex;
    flex-direction: column;
    justify-content: center;
    min-height: 22rem;
    padding: clamp(1.5rem, 4vw, 3rem);
    border: 2px dotted #aeb1ad;
    background: #fafaf8;
    color: var(--bf-graphite);
  }
  .label { margin-bottom: 1rem; color: var(--bf-accent-text); font-size: var(--bf-type-support); font-weight: 600; }
  strong { max-width: 24ch; font-size: var(--bf-type-title); font-weight: 500; line-height: 1.25; }
  p { max-width: 54ch; margin: 1rem 0 0; color: var(--bf-slate-gray); font-size: var(--bf-type-body); line-height: 1.6; }
  .prominent { min-height: min(47vw, 36rem); background: #fff; }
  .prominent strong { font-size: var(--bf-type-section); }
  .prominent p { font-size: var(--bf-type-lead); }
  @media (max-width: 48rem) {
    .asset-placeholder { min-height: 17rem; }
    .prominent { min-height: 21rem; }
  }
</style>
