# Frontend Engineering Contract

Stack: Svelte with TypeScript.

The repository [AGENTS.md](../AGENTS.md) applies throughout this subtree. The rules below are frontend-specific.

## Structure

- Shared components and design tokens belong in `../../bayesforce-ui/` (`@bayesforce/ui`). Keep page-specific composition and styles here.
- Keep route/page entry points focused on composition and routing.
- Prefer Svelte's component-scoped styles for local styling.
- Keep network logic out of presentational components.
- Handle the loading, empty, error, success, disabled, and permission states relevant to implemented interactive features. Do not fabricate runtime states or client-side behavior for static content.

## Design quality

- Never use tiny text or exaggerated headlines merely to manufacture whitespace.
- Keep metadata at least 12px, use restrained letter spacing, and scale headings consistently across viewport sizes. Preserve the approved wordmark, Instrument Sans typography, and Signal Red / Graphite / Warm White palette.
- Avoid generic slogans, repetitive antithesis, ornamental numbering/dots/arrows, gratuitous animations, and meaningless charts.
- Use meaningful domain-specific content and visuals.
- Every visible control must have a real purpose, working action, and understandable affordance. Avoid dead links, fake interactions, and empty placeholder sections.
- Follow WCAG 2.2 AA principles: use semantic HTML, ensure keyboard accessibility with visible focus indicators, maintain readable contrast, and respect reduced-motion preferences.
- Do not use em-dashes in content, or punctuations that humans rarely use.

## Search and AI Discoverability

- Render each public article at a stable, crawlable URL with its primary content in the initial HTML, using prerendering or server rendering even when content comes from an API. Do not depend on browser-side fetching or user interaction to expose indexable content.
- Include unique titles/descriptions, canonical URLs, semantic structure, and relevant structured data matching visible content. Keep published pages discoverable through ordinary links and sitemaps, handle indexing/status codes correctly, and preserve page-load performance.
- Describe product purpose, intended users, capabilities, limitations, and availability in clear, factual, visible text that people and AI agents can accurately interpret and cite. Serve both the same public facts.

## Verification

- Review material UI changes at mobile and desktop sizes for hierarchy, alignment, overflow, readability, and working interactions.
