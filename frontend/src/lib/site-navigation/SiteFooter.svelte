<script lang="ts">
  import { navigationGroups } from './navigation';
</script>

<footer>
  <div class="footer-inner">
    <div class="footer-main">
      <div class="brand-column">
        <a class="brand" href="/" aria-label="Bayesforce home">
          <img src="/brand/bayesforce-wordmark-inverse.svg" alt="Bayesforce" width="184" height="36" />
        </a>
        <p class="company-description">AI software for the work <br />across your business.</p>
        <a class="contact-link" href="/connect">Start a conversation</a>
        <div class="learning">
          <p>Build your understanding of AI.</p>
          <a href="/thinklab">Explore ThinkLab</a>
          <span>A Bayesforce learning platform.</span>
        </div>
      </div>
      <nav class="footer-column" aria-label="Footer products">
        <h2>Products</h2>
        {#each navigationGroups[1].links as link}
          <a href={link.href}>{link.label}</a>
        {/each}
      </nav>
      <nav class="footer-column" aria-label="Footer solutions">
        <h2>Solutions</h2>
        {#each navigationGroups[0].links as link}
          <a href={link.href}>{link.label}</a>
        {/each}
      </nav>
      <nav class="footer-column" aria-label="Footer explore">
        <h2>Explore</h2>
        <a href="/">Home</a>
        {#each navigationGroups[2].links as link}
          <a href={link.href}>{link.label}</a>
        {/each}
        <a href="/thinklab">ThinkLab</a>
        <a href="https://thinklab.bayesforce.com">Enter ThinkLab</a>
        <a href="/connect">Schedule a call</a>
      </nav>
    </div>
    <div class="footer-bottom">
      <p>© {new Date().getFullYear()} Bayesforce. All rights reserved.</p>
      <p>AI Capability Engineering</p>
      <a href="#site-top">Back to top</a>
    </div>
  </div>
</footer>

<style>
  footer { padding-top: clamp(3rem, 6vw, 5rem); background: var(--bf-graphite); color: var(--bf-warm-white); }
  .footer-inner { width: calc(100% - clamp(2.5rem, 8vw, 8rem)); max-width: 76rem; margin-inline: auto; }
  .footer-main { display: grid; grid-template-columns: minmax(0, 1.7fr) repeat(3, minmax(0, 1fr)); gap: clamp(2rem, 4vw, 4rem); padding-bottom: 3.5rem; }
  .brand { display: inline-flex; min-height: 2.75rem; align-items: center; }
  .brand img { display: block; width: 11.5rem; max-width: 100%; height: auto; }
  .company-description { margin: 1.25rem 0 1rem; color: #d0d1d2; font-size: var(--bf-type-body); line-height: 1.65; }
  .contact-link { display: inline-flex; align-items: center; min-height: 2.75rem; font-size: var(--bf-type-support); text-decoration: underline; text-underline-offset: 0.35rem; }
  .learning { max-width: 16rem; margin-top: 1.75rem; padding-top: 1.25rem; border-top: 1px solid #45464a; }
  .learning p { margin: 0; color: #c4c5c7; font-size: var(--bf-type-support); line-height: 1.6; }
  .learning a { display: inline-flex; align-items: center; min-height: 2.75rem; font-size: var(--bf-type-support); }
  .learning span { display: block; color: #b5b7ba; font-size: var(--bf-type-support); line-height: 1.6; }
  .footer-column { display: flex; align-items: flex-start; flex-direction: column; }
  h2 { margin: 0 0 1rem; color: var(--bf-warm-white); font-size: var(--bf-type-support); font-weight: 550; line-height: 1.5; }
  .footer-column a { display: inline-flex; align-items: center; min-height: 2.75rem; color: #c4c5c7; font-size: var(--bf-type-support); line-height: 1.6; }
  a:hover { color: var(--bf-soft-red); }
  .footer-bottom { display: flex; align-items: center; gap: 2rem; padding-block: 1.25rem; border-top: 1px solid #45464a; color: #b5b7ba; font-size: var(--bf-type-support); }
  .footer-bottom p { margin: 0; line-height: 1.7; }
  .footer-bottom p:nth-child(2) { margin-left: auto; }
  .footer-bottom a { display: inline-flex; align-items: center; min-height: 2.75rem; }
  @media (max-width: 60rem) {
    .footer-main { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 2.5rem; }
    .brand-column { grid-column: 1 / -1; }
    .company-description br { display: none; }
    .learning { max-width: 24rem; }
  }
  @media (max-width: 35rem) {
    .footer-main { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 2rem 1rem; }
    .footer-bottom { align-items: flex-start; flex-wrap: wrap; gap: 0.75rem 1.5rem; }
    .footer-bottom p:first-child { width: 100%; }
    .footer-bottom p:nth-child(2) { margin: 0; }
    .footer-bottom a { margin-left: auto; min-height: 2rem; }
  }
</style>
