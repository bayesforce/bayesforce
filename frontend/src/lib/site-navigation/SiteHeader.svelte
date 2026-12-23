<script lang="ts">
  import { tick } from 'svelte';
  import { navigationGroups } from './navigation';

  let header: HTMLElement;
  let mobile = $state(false);
  let open = $state<string | null>(null);

  function close() {
    open = null;
    mobile = false;
  }

  function escape(event: KeyboardEvent) {
    if (event.key !== 'Escape' || (!open && !mobile)) return;
    const trigger = open
      ? header.querySelector<HTMLButtonElement>(`[data-group="${open}"]`)
      : header.querySelector<HTMLButtonElement>('.mobile-toggle');
    if (open) open = null;
    else mobile = false;
    trigger?.focus();
  }

  async function openWithKeyboard(event: KeyboardEvent, label: string) {
    if (event.key !== 'ArrowDown') return;
    event.preventDefault();
    open = label;
    await tick();
    header.querySelector<HTMLAnchorElement>(`#navigation-${label} a`)?.focus();
  }

  $effect(() => {
    const desktop = window.matchMedia('(min-width: 64rem)');
    desktop.addEventListener('change', close);
    return () => desktop.removeEventListener('change', close);
  });

  $effect(() => {
    if (!open && !mobile) return;
    const outside = (event: PointerEvent | FocusEvent) => {
      if (event.target instanceof Node && !header.contains(event.target)) close();
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
    };
  });
</script>

<svelte:window onkeydown={escape} />

<a class="skip-link" href="#main-content">Skip to content</a>

<header bind:this={header}>
  <div class="header-inner">
    <a class="brand" href="/" aria-label="Bayesforce home" onclick={close}>
      <img src="/brand/bayesforce-wordmark.svg" alt="Bayesforce" width="148" height="29" />
    </a>

    <div id="site-navigation" class="navigation" class:mobile-open={mobile}>
      <nav aria-label="Primary navigation">
        {#each navigationGroups as group}
          <div class="nav-group">
            <button
              class="nav-trigger"
              class:active={open === group.label}
              data-group={group.label}
              aria-expanded={open === group.label}
              aria-controls={`navigation-${group.label}`}
              onclick={() => open = open === group.label ? null : group.label}
              onkeydown={(event) => openWithKeyboard(event, group.label)}
            >
              {group.label}<span class="chevron" aria-hidden="true"></span>
            </button>
            <div id={`navigation-${group.label}`} class="dropdown" hidden={open !== group.label}>
              <ul>
                {#each group.links as link}
                  <li>
                    <a href={link.href} onclick={close}>
                      <span class="link-label">{link.label}</span>
                      <span class="link-description">{link.description}</span>
                    </a>
                  </li>
                {/each}
              </ul>
            </div>
          </div>
        {/each}
        <a class="thinklab-link" href="/thinklab" onclick={close}>ThinkLab</a>
      </nav>

      <div class="actions">
        <a class="button primary" href="/connect" onclick={close}>Schedule a call</a>
        <a class="button secondary" href="https://thinklab.bayesforce.com">Enter ThinkLab</a>
      </div>
    </div>

    <button
      class="mobile-toggle"
      aria-expanded={mobile}
      aria-controls="site-navigation"
      aria-label={mobile ? 'Close navigation' : 'Open navigation'}
      onclick={() => { mobile = !mobile; open = null; }}
    >
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
        {#if mobile}<path d="m6 6 12 12M6 18 18 6" />
        {:else}<path d="M4 8h16M4 16h16" />{/if}
      </svg>
    </button>
  </div>
</header>

<style>
  header { position: relative; z-index: 20; border-bottom: 1px solid var(--bf-border-gray); background: var(--bf-warm-white); }
  .header-inner { max-width: 100rem; min-height: 4rem; margin-inline: auto; padding: 0.5rem clamp(1rem, 1.7vw, 2rem); display: flex; align-items: center; gap: clamp(2rem, 3.6vw, 3.25rem); }
  .brand { display: flex; flex-shrink: 0; }
  .brand img { display: block; width: 9.25rem; height: auto; }
  .navigation { display: flex; flex: 1; align-items: center; justify-content: space-between; gap: 1.5rem; }
  nav, .actions { display: flex; align-items: center; }
  nav { gap: 1.5rem; }
  .nav-group { position: relative; }
  button { font: inherit; color: inherit; cursor: pointer; }
  .nav-trigger, .thinklab-link { display: flex; align-items: center; justify-content: center; min-height: 2.75rem; padding: 0.5rem 0; gap: 0.5rem; border: 0; background: none; font-size: var(--bf-type-support); font-weight: 450; line-height: 1.25; white-space: nowrap; }
  .nav-trigger:hover, .nav-trigger.active, .thinklab-link:hover { color: var(--bf-accent-text); }
  .nav-trigger.active { text-decoration: underline; text-underline-offset: 0.5rem; text-decoration-thickness: 1px; }
  .chevron { display: none; width: 0.3125rem; height: 0.3125rem; border-right: 1.5px solid; border-bottom: 1.5px solid; transform: translateY(-0.125rem) rotate(45deg); }
  .active .chevron { transform: translateY(0.125rem) rotate(225deg); }
  .dropdown { position: absolute; top: calc(100% + 0.625rem); left: -1rem; width: 32rem; padding: 0.5rem; border: 1px solid var(--bf-border-gray); border-radius: 0.125rem; background: var(--bf-warm-white); box-shadow: 0 0.75rem 2rem #2021240d; }
  ul { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); margin: 0; padding: 0; list-style: none; }
  li a { display: flex; flex-direction: column; gap: 0.25rem; padding: 0.875rem 1rem; border-radius: 0.375rem; }
  li a:hover, li a:focus-visible { background: var(--bf-surface-ivory); }
  .link-label { font-size: var(--bf-type-body); font-weight: 600; }
  .link-description { color: #62666c; font-size: var(--bf-type-support); }
  .actions { gap: 1.25rem; }
  .button { display: inline-flex; align-items: center; justify-content: center; min-height: 2.5rem; padding: 0.625rem 1rem; border: 1px solid transparent; border-radius: 0; font-size: var(--bf-type-support); font-weight: 500; line-height: 1.25; white-space: nowrap; }
  .primary { color: #fff; background: var(--bf-signal-red); border-color: var(--bf-signal-red); }
  .primary:hover { background: var(--bf-accent-text); border-color: var(--bf-accent-text); }
  .secondary { padding-inline: 0; font-weight: 450; }
  .secondary:hover { color: var(--bf-accent-text); }
  .mobile-toggle { display: none; align-items: center; justify-content: center; width: 2.75rem; height: 2.75rem; padding: 0; border: 0; border-radius: 0.25rem; background: none; }
  .mobile-toggle:hover { background: var(--bf-surface-ivory); }
  .skip-link { position: absolute; top: 0.5rem; left: 0.5rem; z-index: 30; padding: 0.75rem 1rem; background: var(--bf-graphite); color: var(--bf-warm-white); transform: translateY(-200%); }
  .skip-link:focus { transform: translateY(0); }

  @media (max-width: 63.999rem) {
    .header-inner { justify-content: space-between; }
    .mobile-toggle { display: flex; }
    .navigation { display: none; position: absolute; top: 100%; left: 0; right: 0; max-height: calc(100dvh - 4rem); overflow-y: auto; padding: 0.75rem 1rem 1rem; border-bottom: 1px solid var(--bf-border-gray); background: var(--bf-warm-white); box-shadow: 0 0.75rem 1.5rem #20212408; }
    .navigation.mobile-open { display: block; }
    nav { display: block; }
    .nav-trigger, .thinklab-link { justify-content: space-between; width: 100%; min-height: 3rem; padding-inline: 0.5rem; font-size: var(--bf-type-support); }
    .chevron { display: block; }
    .dropdown { position: static; width: 100%; margin-block: 0.25rem 0.5rem; padding: 0.25rem; border: 0; border-radius: 0; box-shadow: none; }
    li a { padding: 0.75rem; }
    .actions { margin-top: 0.75rem; padding-top: 1rem; border-top: 1px solid var(--bf-border-gray); flex-wrap: wrap; }
    .button { flex: 1; min-height: 2.75rem; }
  }

  @media (max-width: 30rem) {
    ul { grid-template-columns: 1fr; }
  }
</style>
