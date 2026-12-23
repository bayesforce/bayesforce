# Product page story and shared footer

The page should answer the buyer's next question at each stage. More sections are useful only when they help the visitor understand the product, inspect its reasoning, assess fit, or choose a next step.

## What we learned from the references

[Databricks Lakebase](https://www.databricks.com/product/lakebase) distinguishes benefits, feature detail, use cases, and next steps, with product screens supporting the explanation. [Prismforce IntelliPrism](https://prismforce.com/products/intelliprism) connects a business problem to specific capabilities and visual examples. We also reviewed [133 public reference URLs](screenshots/competitors/README.md) across the five product areas. The [reference analysis](research/reference-analysis.md) records what each reference contributes and which pages were inaccessible. The [section scripts](research/product-storylines.md) explain the chosen product stories.

Bayesforce uses its own Instrument Sans typography, Soft White surfaces, Graphite, and selective red accents. Customer logos, performance figures, certifications, and supported integration logos require substantiation before appearing on the page.

## Section responsibilities

| Buyer question | Section | Design intent |
| --- | --- | --- |
| Is this relevant to my work? | Hero | Lead with the outcome, then explain the product, intended team, and task in one reading path. Center the wide-screen introduction over the full-width preview; use left alignment on narrow screens. |
| What will the product look like? | Walkthrough window | Reserve a large product frame, visible before scrolling and crossing from Soft White onto Graphite. A dotted brief describes the interactive walkthrough to design later. |
| What work becomes easier? | Workflow stories | Show the product's work in ordinary scroll order. Closer, Mender, Seeker, and Investor use different chapter sequences; Financer shows four workstreams together. Each chapter has a specific visual brief in a dotted box. |
| Can I inspect the result? | Evidence and oversight | Explain three product-specific review principles in a compact text band. No illustrative icons imply finished UI. |
| How will this fit my environment? | Connections | Name relevant source categories and the intended result. Reserve a dotted box for a tailored system graphic. Agree integration scope with the customer. |
| What happens if I get in touch? | Closing invitation | Explain the first conversation: the workflow, the systems, and a useful evaluation scope. Use an Ivory surface and one primary CTA. |
| Where else can I go? | Shared footer | Provide a stable Graphite navigation area for products, solutions, insights, contact, and ThinkLab. |

## Product-specific stories

- **Seeker:** Question-driven analysis and investigation of unexpected changes share business definitions, evidence, and verification. Explain the difference between an observation and a supported explanation.
- **Closer:** Customer discovery and qualification connect to opportunity progression through shared customer interaction context and verified commercial milestones.
- **Mender:** Diagnostic investigation and authorized service fulfillment share customer context, with explicit checks on authority and the actual outcome.
- **Financer:** Purchasing, collections, close, and planning share context while preserving distinct records, responsibilities, calculation rules, and approval boundaries.
- **Investor:** Research connects world events, economic conditions, sectors, consumption patterns, and companies. The analyst retains judgment over the thesis, assumptions, and open questions.

The first four stories come from `bayesforce_ref/docs/workflow-book/drafts/01-closer.md`, `03-mender.md`, `05-financer.md`, and `09-seeker.md`. Investor follows the founder's investment research thesis. These are product direction documents, not evidence that every described capability has shipped. Page copy must preserve that distinction.

## Visual hierarchy

Use the main walkthrough as the largest visual slot. Dotted borders hold explicit asset briefs until the design team supplies real screens, illustrations, or interactions. Vary the layout according to the task: three sales chapters for Closer; investigation, verification, fulfillment, and updates for Mender; four finance workstreams and a shared handoff for Financer; question, change, evidence, and brief for Seeker; world, company, thesis, and research discipline for Investor. Keep explanatory text at 16px or larger. The [asset handoff](research/asset-handoff.md) lists all 27 slots.

The closing invitation is light and the footer is Graphite. This makes conversion and site navigation read as separate tasks instead of one long dark section. Reserve Signal Red for primary actions and selected states; use Accent Red for readable text emphasis.

The footer belongs to the shared site layout. Its wordmark uses the approved vector paths with an inverse fill. All links have real destinations; legal and recruiting links should be added with their actual pages.

## Verification

Review long and short product names, all workflow stories, keyboard focus, narrow viewport wrapping, and mobile stacking. Internal route changes should preserve the shared header and footer. Keep the font preload and stable scrollbar gutter that prevent avoidable navigation shifts.
