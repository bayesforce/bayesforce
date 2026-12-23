# Bayesforce Landing Page Design

Make the work visible. A visitor should naturally understand which workflow Bayesforce helps with, what happens to a real business record, and where to go next.

Use approved Bayesforce tokens, components, and brand assets first. Databricks and PrismForce screenshots are composition references, not templates; never copy their identity, copy, or layouts.

## Page composition

- **Lead with the job.** Write a specific H1, a short lead that names the workflow or audience, and one primary action that is available today. When a preview substantiates the promise, give it room near the hero. The Lakebase example shows how a product view can ground the opening claim early in the page. [Databricks Lakebase hero](screenshots/databricks/lakebase-hero.jpg)
- **Map the suite to work people recognize.** Introduce Closer through sales, Mender through customer support, Seeker through business intelligence, Financer through finance operations, and Investor through investment research. Give ThinkLab its own entry as Bayesforce's practical AI learning platform. Start with readable product rows. When several products have distinct previews, consider a manual selector that updates the description, preview, and destination together. Keep product links available independently of the selector. [Databricks product showcase](screenshots/databricks/product-showcase.jpg)
- **Give each section one job.** Move from proposition to workflow, evidence, and a relevant next step. Use aligned edges and bounded text. Try an asymmetric copy-and-image row for a feature, a full-width view for a dense demo, or a ruled list for product discovery. On mobile, keep each explanation with its evidence and preserve the reading order. Add section navigation when the page is long enough to benefit from it.
- **Rhythm: Vary scale, density, and composition intentionally.** Avoid repeated eyebrow, headline–two-column templates, giant empty areas, and decorative layouts without substance.

## Visual system

Use **Instrument Sans Variable** for headings and text, the approved **Instrument Sans** wordmark artwork, and monospace for code or literal technical values. Use one H1, H2s for sections, and H3s for features within a section. Start headings around weight 500–550 with restrained tracking and 1.15–1.3 line height. For prose, start at 1.5–1.75 line height and keep paragraphs to roughly 60–70 characters per line on wide screens.

| Type role | Wide screens | Narrow screens |
| --- | --- | --- |
| Hero heading | 64 px | 40 px |
| Section heading | 44 px | 32 px |
| Feature heading | 24 px | 24 px |
| Lead | 20 px | 20 px |
| Body | 18 px | 18 px |
| Labels and captions | 16 px | 16 px |

Use this discrete scale for product pages rather than intermediate font sizes. Keep explanatory labels, captions, and controls at least 16px. If essential screenshot text is too small at the rendered size, recrop the visual and put the explanation in HTML.

| Color | Role |
| --- | --- |
| Soft White `#fdfdfc` | Primary page background, default reading surface, and light text on graphite |
| Graphite `#202124` | Primary text and occasional inverse sections |
| Signal Red `#e52329` | Brand marks and selective emphasis |
| Accent Red `#c51b21` | Accent text and links on light surfaces |
| Slate Gray `#62666c` | Supporting text on light surfaces |
| Ivory `#f0efeb` and Border Gray `#e2e1dd` | Quiet grouping and dividers |
| Soft Red `#f7aaa6` | Secondary fill for two-tone category pictograms |

Use Soft White from `@bayesforce/ui` as the primary background. The library currently exposes this color as `--bf-warm-white: #fdfdfc`; use that token for consistency.

Keep most surfaces neutral. Pair status and chart colors with labels, and check contrast in each theme and interactive state. Start with spacing steps of 8, 12, 16, 24, 32, 48, 64, and 96 px. Use the smaller steps to group related elements and larger gaps between sections. Favor quiet borders and modest corners. Use consistent 24 px stroke icons for controls and original two-tone pictograms beside category labels. [Website theme tokens](../../frontend/src/lib/styles/theme.css) · [Bayesforce wordmark](../../frontend/static/brand/bayesforce-wordmark.svg)

## Product evidence

Pair one feature claim with one useful product state. Once Closer, Mender, Seeker, Financer, and Investor are ready, capture each product in a representative workflow using safe demo data. Until then, describe availability plainly. Label any example workflow or prototype where it appears and keep launch actions tied to real destinations.

1. **Pick the moment that proves the claim.** Crop to the record, the evidence behind a recommendation, and the decision or result. Keep enough surrounding UI to identify the task. A detail inset can help when a source or approval needs a closer look.
2. **Explain how it works beside the crop.** Use a task-shaped heading, a short paragraph covering the input, decision, and outcome, and a caption that directs the eye to the relevant detail. For a future Closer preview, that might mean showing an opportunity beside the account activity behind a proposed follow-up, then explaining what the rep reviews before sending it.
3. **Design the crop for where it will appear.** Check key fields at the rendered size, make a tighter mobile crop when needed, and offer enlargement for dense UI. Give images dimensions and useful alt text. Keep the claim, evidence summary, and action readable in HTML.

In IntelliPrism, the wide capture shows how an interface excerpt and its explanation sit together. The close-up puts candidate evaluation and a supporting assistant in the same frame. For Bayesforce, use that relationship to show a record and its supporting evidence together, with the decision visible at the scale the page can support. [IntelliPrism feature section](screenshots/prismforce/intelliprism-feature-section.jpg) · [IntelliPrism detail crop](screenshots/prismforce/intelliprism-feature-crop.png)

## Scrollytelling

Use ordinary scrolling to reveal product workflow examples. Follow one record through meaningful stages such as opening it, checking evidence, reviewing an action, and seeing the result. Keep each example visible without a tab selection. The current central frame contains a dotted design brief for the future walkthrough. When it is built, add accessible manual controls and a text equivalent. A single well-framed image is enough for a single decision.

## Shared UI and quality guardrails

Share semantic tokens and reusable controls through the Svelte library, `@bayesforce/ui`, as patterns settle. Start with buttons, links, selectors, and preview frames that recur. Carry focus behavior and responsive states with the component. Keep each page's content, composition, routing, and product logic with the page or feature that owns them.

- **Use concrete copy and substantiated claims.** Name the task, record, and outcome. Remove interchangeable slogans, invented proof, misleading product states, and placeholder sections.
- **Make every element earn its space.** Remove ornamental badges, numbering, arrows, filler charts, and motion that adds no explanation. Give each visible control a working action and a clear label.
- **Check the page at desktop and mobile sizes.** Verify hierarchy, text and crop readability, contrast, keyboard navigation, visible focus, touch targets, and reduced-motion behavior. Use semantic HTML so the story and destinations are available independently of previews or animation.
