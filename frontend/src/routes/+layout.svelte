<script lang="ts">
  import '#lib/styles/theme.css';
  import SiteHeader from '#lib/site-navigation/SiteHeader.svelte';
  import SiteFooter from '#lib/site-navigation/SiteFooter.svelte';
  import instrumentSans from '@fontsource-variable/instrument-sans/files/instrument-sans-latin-wght-normal.woff2?url';

  let { children } = $props();
</script>

<svelte:head>
  <link rel="preload" href={instrumentSans} as="font" type="font/woff2" crossorigin="anonymous" />
</svelte:head>

<div id="site-top" class="site-frame">
  <SiteHeader />
  <main id="main-content" tabindex="-1">
    {@render children()}
  </main>
  <SiteFooter />
</div>

<style>
  .site-frame { display: flex; flex-direction: column; min-height: 100dvh; }
  main { flex: 1; }
</style>
