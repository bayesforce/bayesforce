# Product-page asset handoff

The page copy and asset briefs live in `frontend/src/lib/product-pages/product-content.ts`. This is a dated handoff for the design team. Every dotted box on the five live pages corresponds to an item below. The boxes are intentionally descriptive; they do not represent shipped product UI.

## Production rules

- Use realistic, clearly fictional example records. Keep customer names, financial amounts, and securities invented and labeled as sample data.
- Preserve the story told by the surrounding page copy. One visual should prove one point. Avoid decorative dashboards, floating charts, and unsupported logos or performance figures.
- Prepare a desktop composition and a mobile crop for every interface still. Essential labels must remain readable at the rendered size; put key explanations in HTML.
- The interactive walkthrough will be designed later: around 10–12 meaningful steps, manual advance and replay, a focus target, text equivalent, and optional voice. Do not autoplay audio.
- The large preview frame is the first asset priority for each product. Story visuals come next; connection graphics can follow once source scope is agreed.

## Asset slots

### Closer

| Placement | Format | Brief |
| --- | --- | --- |
| Large product frame | Interactive product walkthrough | A buyer signal becomes an account brief, a discovery conversation, and an owned next step. Plan a 10–12 step Closer tour with manual controls and a text alternative. |
| Start with a reason to reach out. | Account research interface | Show one target account with a timely signal, fit evidence, source links, and a short reason for priority. Keep the suggested outreach outside the frame. |
| Let the next conversation begin where the last one ended. | Opportunity timeline | Show a discovery call excerpt beside stakeholder roles, open questions, and a dated customer commitment. Use realistic but fictional account data. |
| Keep the path to agreement visible. | Deal progression view | Show an opportunity with evaluation milestones, decision makers, outstanding requirements, next owner, and due date. Avoid a decorative funnel chart. |
| How it fits | System relationship graphic | Show customer records and interactions feeding one Closer opportunity view, with an approved handoff back to the CRM. Use category labels rather than unverified connector logos. |

### Mender

| Placement | Format | Brief |
| --- | --- | --- |
| Large product frame | Interactive case walkthrough | Follow one customer request from intake through investigation, an authorized action, and confirmation. Plan a 10–12 step Mender tour with manual controls and a text alternative. |
| See the issue behind the ticket. | Case investigation screen | Show a customer message next to the affected account or order, a relevant system event, past case evidence, and a proposed diagnostic path. |
| Carry the request through the work it requires. | Service fulfillment sequence | Show a requested account change with identity check, policy decision, human approval, execution status, and post-action verification. |
| Give the customer an update that reflects the work. | Case timeline and customer update | Show a support timeline with an internal handoff, a pending dependency, an owner, and a customer-facing update generated from the verified case state. |
| How it fits | Case context map | Show one request linked to the helpdesk, a customer record, diagnostic evidence, and an authorized service system. Make the verification return path visible. |

### Financer

| Placement | Format | Brief |
| --- | --- | --- |
| Large product frame | Interactive finance walkthrough | Start from a financial record and follow its review, approval, downstream handoff, and source-linked result. Plan a 10–12 step Financer tour with manual controls and a text alternative. |
| Procure to pay | Invoice review screen | Show an invoice beside the purchase order, exception reason, approval route, and payment handoff. |
| Order to cash | Revenue and cash sequence | Show a customer agreement beside the bill, collection state, and reconciled receipt. |
| Record to report | Close workpaper screen | Show a reconciliation with source ledger entry, exception, reviewer, and sign-off status. |
| Planning and analysis | Planning scenario view | Show actuals, two named assumptions, scenario differences, and the resulting forecast with calculation basis. |
| Let the next team inherit the full context. | Cross-workflow trace | Show one source record moving between two finance workflows. Include the original document, a review decision, the receiving team, and the authoritative system at each step. |
| How it fits | Finance system architecture graphic | Show Financer connecting four workstreams above existing systems, with separate approval boundaries and clear returns to the systems of record. Avoid unsupported connector logos. |

### Seeker

| Placement | Format | Brief |
| --- | --- | --- |
| Large product frame | Interactive analytics walkthrough | Ask a business question, inspect a metric and its sources, then follow an unexpected change into an investigation. Plan a 10–12 step Seeker tour with manual controls and a text alternative. |
| Start with the question the business is actually asking. | Question-to-answer interface | Show a question about conversion, the agreed metric definition, a breakdown, the calculation, and source links in one readable Seeker view. |
| Investigate the change nobody asked about yet. | Change investigation view | Show a metric moving outside its expected range, followed by freshness checks, affected segments, and competing explanations. Do not imply that correlation proves cause. |
| Give the next decision its context. | Decision brief | Show a short finding with the metric, source references, affected segment, confidence limits, and a proposed follow-up question. |
| How it fits | Analytics context graphic | Show approved data sources and business definitions converging on one analysis, then an answer with citations and an explicit limitation. Avoid decorative data streams. |

### Investor

| Placement | Format | Brief |
| --- | --- | --- |
| Large product frame | Interactive research walkthrough | Follow a macro or industry development into a company question, compare evidence, and revise a thesis. Plan a 10–12 step Investor tour with manual controls and a text alternative. |
| Follow a theme from the world to the company. | Research context map | Show one dated event linked to an economic condition, an affected sector, a demand signal, and two companies with different exposure. Mark uncertain links as questions. |
| Bring the company evidence into the same view. | Company research workpaper | Show a company claim beside filing excerpts, a time series, management commentary, and the analyst’s own note. Use fictional securities and clearly labeled sample data. |
| Ask what could change your mind. | Thesis review interface | Show a thesis card with supporting evidence, counterevidence, assumptions, unresolved questions, and a dated analyst revision. Do not show an automated trade recommendation. |
| How it fits | Research source architecture graphic | Show the source layers feeding a dated research workpaper, with citation trails and an analyst review point. Do not imply live access to every feed or guaranteed returns. |
