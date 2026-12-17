<script lang="ts">
  import '@bayesforce/ui/styles.css';
  import { Button } from '@bayesforce/ui';

  const platforms = [
    {
      name: 'Closer',
      description: 'Manage sales pipelines, qualify opportunities, and coordinate follow-ups.'
    },
    {
      name: 'Mender',
      description: 'Resolve customer issues and coordinate support workflows from request to resolution.'
    },
    {
      name: 'Financer',
      description: 'Support financial recordkeeping, purchasing workflows, and financial planning.'
    },
    {
      name: 'Seeker',
      description: 'Explore business data, investigate anomalies, and turn findings into decisions.'
    },
    {
      name: 'Investor',
      description: 'Research markets, evaluate investment opportunities, and organize investment analysis.'
    }
  ];
</script>

<svelte:head>
  <title>Bayesforce — AI for business operations | Coming soon</title>
  <meta
    name="description"
    content="Bayesforce is developing AI software for sales, customer support, finance, business intelligence, and investment research. Target launch: January 1, 2027."
  />
  <link rel="canonical" href="https://bayesforce.com/" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Bayesforce" />
  <meta property="og:title" content="Bayesforce — AI for business operations" />
  <meta
    property="og:description"
    content="AI for business operations, alongside practical AI learning for teams. Target launch: January 1, 2027."
  />
  <meta property="og:url" content="https://bayesforce.com/" />
  <meta name="twitter:card" content="summary" />
</svelte:head>

<div class="site-shell">
  <a class="skip-link" href="#main-content">Skip to content</a>

  <header class="site-header">
    <div class="brand-lockup">
      <img src="/brand/bayesforce-wordmark.svg" alt="Bayesforce" width="202" height="43" />
      <p>AI Capability Engineering</p>
    </div>
    <nav aria-label="Page navigation">
      <a class="text-link" href="#products">Explore the products</a>
    </nav>
  </header>

  <main id="main-content" tabindex="-1">
    <section class="introduction" aria-labelledby="intro-title">
      <div class="intro-copy">
        <p class="eyebrow">Coming soon</p>
        <h1 id="intro-title">AI for the work<br /> that moves a business.</h1>
        <p class="intro-description">
          Bayesforce is developing AI software for sales, customer support, finance, business
          intelligence, and investment research.
        </p>
        <p class="approach">
          Our products are designed around the record, the evidence behind a decision, and the
          person responsible for what happens next.
        </p>
        <div class="intro-action">
          <Button onclick={() => document.getElementById('products')?.scrollIntoView()}>
            Explore products
          </Button>
        </div>
      </div>

      <aside class="launch-note" aria-labelledby="launch-title">
        <h2 id="launch-title">Target launch</h2>
        <p class="launch-date"><time datetime="2027-01-01">1 January 2027</time></p>
        <p class="launch-detail">
          This date is tentative. We’ll share availability and product details here as releases are
          ready.
        </p>
      </aside>
    </section>

    <section class="approach-section" aria-labelledby="approach-title">
      <div class="approach-heading">
        <p class="group-label">Our approach</p>
        <h2 id="approach-title">From a business record to a reviewed action.</h2>
      </div>
      <div class="approach-stages">
        <div>
          <h3>Start with the record</h3>
          <p>Work begins with an opportunity, request, transaction, dataset, or investment idea.</p>
        </div>
        <div>
          <h3>Bring the evidence together</h3>
          <p>Relevant context helps explain a recommendation and where it came from.</p>
        </div>
        <div>
          <h3>Keep people in the loop</h3>
          <p>The person responsible can review the proposed action and decide what comes next.</p>
        </div>
      </div>
    </section>

    <section class="products" id="products" aria-labelledby="products-title">
      <div class="section-heading">
        <h2 id="products-title">Products in development</h2>
        <p>Five products in development, each centered on a different kind of work. ThinkLab supports the people learning to use AI at work.</p>
      </div>

      <div class="product-layout">
        <div class="operations">
            <h3 class="group-label" id="operations-title">Business operations</h3>
          <ul class="platform-list" aria-labelledby="operations-title">
            {#each platforms as platform}
              <li>
                <h4>{platform.name}</h4>
                <p>{platform.description}</p>
              </li>
            {/each}
          </ul>
        </div>

        <aside class="learning" aria-labelledby="learning-title">
          <p class="group-label">Learning &amp; development</p>
          <h3 id="learning-title">ThinkLab</h3>
          <p class="learning-intro">Practical AI learning for business teams.</p>
          <p>
            Courses and guided practice to help employees understand AI and apply it in their
            day-to-day roles.
          </p>
          <p class="learning-context">A Bayesforce learning platform.</p>
        </aside>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <p>© {new Date().getFullYear()} Bayesforce</p>
  </footer>
</div>

<style>
  .site-shell {
    max-width: 82rem;
    margin-inline: auto;
    padding-inline: clamp(1.5rem, 4.5vw, 4.5rem);
  }

  .skip-link {
    position: absolute;
    top: 1rem;
    left: 1rem;
    z-index: 10;
    padding: 0.75rem 1.25rem;
    background: var(--bf-graphite);
    color: var(--bf-warm-white);
    transform: translateY(-200%);
  }

  .skip-link:focus {
    transform: translateY(0);
  }

  .site-header {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: center;
    gap: 2rem;
    min-height: 8.25rem;
    padding-block: 1.5rem;
    border-bottom: 1px solid var(--bf-border-gray);
  }

  .brand-lockup {
    display: grid;
    justify-items: start;
    gap: 0.625rem;
  }

  .brand-lockup img {
    width: 12.625rem;
    height: auto;
  }

  .brand-lockup p {
    color: var(--bf-slate-gray);
    font-size: 0.875rem;
    line-height: 1.5;
  }

  .text-link {
    display: inline-flex;
    align-items: center;
    min-height: 2.75rem;
    font-size: 0.9375rem;
    font-weight: 550;
    white-space: nowrap;
    text-decoration-thickness: 1px;
    text-underline-offset: 0.4rem;
    text-decoration-color: #a4a39f;
  }

  .text-link:hover {
    text-decoration-color: var(--bf-accent-text);
    color: var(--bf-accent-text);
  }

  main:focus {
    outline: none;
  }

  .introduction {
    display: grid;
    grid-template-columns: minmax(0, 2.15fr) minmax(0, 1fr);
    align-items: start;
    gap: clamp(3rem, 6vw, 5.5rem);
    padding-block: clamp(3rem, 6vw, 5.5rem) clamp(3.5rem, 6.5vw, 6rem);
  }

  .eyebrow {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    margin-bottom: 1.75rem;
    color: var(--bf-slate-gray);
    font-size: 0.875rem;
    font-weight: 550;
  }

  .eyebrow::before {
    content: '';
    flex: 0 0 1.5rem;
    height: 2px;
    background: var(--bf-signal-red);
  }

  h1 {
    font-size: clamp(2.125rem, 4.5vw, 3.75rem);
    line-height: 1.16;
    font-weight: 500;
    letter-spacing: -0.035em;
  }

  .intro-description,
  .approach {
    max-width: 36rem;
    font-size: 1.0625rem;
    line-height: 1.75;
    color: var(--bf-slate-gray);
  }

  .intro-description {
    margin-top: 1.75rem;
    color: var(--bf-graphite);
  }

  .approach {
    margin-top: 1rem;
  }

  .intro-action {
    margin-top: 2rem;
  }

  .launch-note {
    margin-top: 3.2rem;
    padding-left: 1.75rem;
    border-left: 2px solid var(--bf-signal-red);
  }

  .launch-note h2 {
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 1.5;
    color: var(--bf-slate-gray);
  }

  .launch-date {
    margin-top: 0.625rem;
    font-size: clamp(1.5rem, 2.2vw, 1.875rem);
    line-height: 1.3;
    font-weight: 500;
    letter-spacing: -0.015em;
  }

  .launch-detail {
    max-width: 17rem;
    margin-top: 1rem;
    color: var(--bf-slate-gray);
    font-size: 0.875rem;
    line-height: 1.7;
  }

  .products {
    border-top: 1px solid var(--bf-border-gray);
    padding-block: clamp(2.5rem, 4vw, 3.5rem) 4rem;
    scroll-margin-top: 1rem;
  }

  .approach-section {
    display: grid;
    grid-template-columns: minmax(0, 0.95fr) minmax(0, 2.15fr);
    gap: clamp(3rem, 6vw, 5.5rem);
    padding-block: clamp(2.5rem, 5vw, 4.5rem);
    border-top: 1px solid var(--bf-border-gray);
  }

  .approach-heading h2 {
    max-width: 23rem;
    margin-top: 1rem;
    font-size: clamp(1.625rem, 2.7vw, 2rem);
    font-weight: 500;
    line-height: 1.3;
  }

  .approach-stages {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1.5rem;
  }

  .approach-stages > div {
    border-top: 2px solid var(--bf-signal-red);
    padding-top: 1.25rem;
  }

  .approach-stages h3 {
    font-size: 1.125rem;
    line-height: 1.4;
    font-weight: 550;
  }

  .approach-stages p {
    margin-top: 0.75rem;
    color: var(--bf-slate-gray);
    font-size: 1rem;
    line-height: 1.7;
  }

  .section-heading h2 {
    font-size: clamp(1.625rem, 2.7vw, 2rem);
    font-weight: 500;
    letter-spacing: -0.02em;
    line-height: 1.3;
    text-wrap: balance;
  }

  .section-heading > p {
    margin-top: 0.875rem;
    color: var(--bf-slate-gray);
    font-size: 1rem;
    line-height: 1.7;
    max-width: 40rem;
  }

  .product-layout {
    display: grid;
    grid-template-columns: minmax(0, 2.15fr) minmax(0, 1fr);
    align-items: start;
    gap: clamp(3rem, 6vw, 5.5rem);
    margin-top: 3rem;
  }

  .group-label {
    font-size: 0.875rem;
    font-weight: 550;
    line-height: 1.5;
    color: var(--bf-slate-gray);
  }

  .platform-list {
    list-style: none;
    margin: 1.25rem 0 0;
    padding: 0;
  }

  .platform-list li {
    display: grid;
    grid-template-columns: minmax(6.5rem, 0.8fr) minmax(0, 2.4fr);
    align-items: baseline;
    gap: 1.5rem;
    padding-block: 1.5rem;
    border-top: 1px solid var(--bf-border-gray);
  }

  .platform-list li:last-child {
    border-bottom: 1px solid var(--bf-border-gray);
  }

  .platform-list h4 {
    font-size: 1.25rem;
    font-weight: 550;
    line-height: 1.4;
    letter-spacing: -0.01em;
  }

  .platform-list p {
    color: var(--bf-slate-gray);
    font-size: 1rem;
    line-height: 1.7;
  }

  .learning {
    padding-left: 1.75rem;
    border-left: 1px solid #c6c5c0;
  }

  .learning h3 {
    margin-top: 1.25rem;
    font-size: 1.75rem;
    font-weight: 500;
    line-height: 1.3;
    letter-spacing: -0.02em;
  }

  .learning > p:not(.group-label) {
    margin-top: 1.25rem;
    font-size: 1rem;
    line-height: 1.7;
    color: var(--bf-slate-gray);
  }

  .learning > p.learning-intro {
    margin-top: 0.875rem;
    color: var(--bf-graphite);
    font-size: 1.125rem;
    line-height: 1.5;
  }

  .learning > p.learning-context {
    font-size: 0.875rem;
  }

  .site-footer {
    padding-block: 1.75rem;
    border-top: 1px solid var(--bf-border-gray);
    color: var(--bf-slate-gray);
    font-size: 0.875rem;
    line-height: 1.5;
  }

  @media (max-width: 60rem) {
    .introduction,
    .product-layout,
    .approach-section {
      grid-template-columns: minmax(0, 1fr);
      gap: 2.5rem;
    }

    .intro-description,
    .approach {
      max-width: 38rem;
    }

    .launch-note {
      margin-top: 0;
      padding-left: 1.5rem;
    }

    .launch-detail {
      max-width: 32rem;
    }

    .learning {
      padding: 0;
      border-left: 0;
      max-width: 38rem;
    }
  }

  @media (max-width: 35rem) {
    .approach-stages {
      grid-template-columns: minmax(0, 1fr);
      gap: 1.5rem;
    }
    .site-header {
      min-height: 7.5rem;
      gap: 1rem;
    }

    .brand-lockup img {
      width: 10.5rem;
    }

    .text-link {
      font-size: 0.875rem;
      line-height: 1.5;
    }

    .introduction {
      padding-block: 2.75rem 3rem;
    }

    .platform-list li {
      grid-template-columns: minmax(0, 1fr);
      gap: 0.5rem;
      padding-block: 1.25rem;
    }

    .product-layout {
      margin-top: 2.25rem;
    }

    .products {
      padding-bottom: 3rem;
    }
  }
</style>
