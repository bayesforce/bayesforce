export type ProductName = 'Closer' | 'Mender' | 'Financer' | 'Seeker' | 'Investor';

export interface AssetBrief {
  format: string;
  description: string;
}

interface SectionBase {
  id: string;
  navigation: string;
}

export interface StorySection extends SectionBase {
  kind: 'story';
  heading: string;
  lead: string;
  detail?: string;
  asset: AssetBrief;
  placement: 'right' | 'left';
  tone?: 'white' | 'ivory' | 'graphite';
}

export interface PortfolioSection extends SectionBase {
  kind: 'portfolio';
  heading: string;
  introduction: string;
  items: readonly {
    title: string;
    outcome: string;
    detail: string;
    asset: AssetBrief;
  }[];
}

export interface ProofSection extends SectionBase {
  kind: 'proof';
  heading: string;
  introduction: string;
  points: readonly { title: string; detail: string }[];
  tone?: 'ivory' | 'graphite';
}

export interface ConnectionsSection extends SectionBase {
  kind: 'connections';
  heading: string;
  introduction: string;
  sources: readonly string[];
  result: string;
  asset: AssetBrief;
}

export type ProductSection = StorySection | PortfolioSection | ProofSection | ConnectionsSection;

export interface ProductContent {
  hero: {
    heading: string;
    emphasis: string;
    description: string;
  };
  preview: AssetBrief;
  sections: readonly ProductSection[];
  closing: {
    heading: string;
    description: string;
    prompts: readonly { title: string; detail: string }[];
  };
  metaDescription: string;
}

// Proposed product direction. The dotted boxes reserve assets; they do not depict shipped UI.
export const productContent: Record<ProductName, ProductContent> = {
  Closer: {
    hero: {
      heading: 'Give every promising opportunity',
      emphasis: 'a clear next move.',
      description: 'Closer brings buyer signals, conversations, and commitments into one working view, so sales teams can pursue accounts with a reason to act.'
    },
    preview: {
      format: 'Interactive product walkthrough',
      description: 'A buyer signal becomes an account brief, a discovery conversation, and an owned next step. Plan a 10–12 step Closer tour with manual controls and a text alternative.'
    },
    sections: [
      {
        kind: 'story', id: 'right-buyers', navigation: 'Find the buyer',
        heading: 'Start with a reason to reach out.',
        lead: 'Give the team a concrete reason to prioritize an account before the first outreach.',
        detail: 'Bring account fit, recent changes, and buyer engagement together. A rep can check the signal and its source before deciding whether an account deserves attention.',
        placement: 'right',
        asset: { format: 'Account research interface', description: 'Show one target account with a timely signal, fit evidence, source links, and a short reason for priority. Keep the suggested outreach outside the frame.' }
      },
      {
        kind: 'story', id: 'shared-context', navigation: 'Keep the context',
        heading: 'Let the next conversation begin where the last one ended.',
        lead: 'Discovery notes, customer questions, and the people involved should travel with the opportunity.',
        detail: 'The team can see what the buyer said, what remains unresolved, and which stakeholder needs to be involved before the deal moves forward.',
        placement: 'left', tone: 'ivory',
        asset: { format: 'Opportunity timeline', description: 'Show a discovery call excerpt beside stakeholder roles, open questions, and a dated customer commitment. Use realistic but fictional account data.' }
      },
      {
        kind: 'story', id: 'next-action', navigation: 'Own the next step',
        heading: 'Keep the path to agreement visible.',
        lead: 'When an evaluation spans several people and systems, the useful outcome is an agreed action with a clear owner.',
        detail: 'Requirements, commercial decisions, and handoffs stay in view as the team works toward that agreement.',
        placement: 'right',
        asset: { format: 'Deal progression view', description: 'Show an opportunity with evaluation milestones, decision makers, outstanding requirements, next owner, and due date. Avoid a decorative funnel chart.' }
      },
      {
        kind: 'proof', id: 'grounded', navigation: 'What holds up',
        heading: 'The recommendation should come with its reason.',
        introduction: 'A useful sales view makes the buyer evidence and the team’s commitments easy to inspect.',
        points: [
          { title: 'Buyer context', detail: 'See the signals and conversations behind an account priority.' },
          { title: 'Shared commitments', detail: 'Keep what the customer and the team agreed in the same record.' },
          { title: 'Human ownership', detail: 'Give a named person the next action, especially when terms or outreach need approval.' }
        ],
        tone: 'ivory'
      },
      {
        kind: 'connections', id: 'connections', navigation: 'How it fits',
        heading: 'Work from the customer context you already have.',
        introduction: 'The starting point is the account, conversation, and commercial record. The integration scope depends on your sales process.',
        sources: ['CRM accounts and opportunities', 'Calls, email, and meeting notes', 'Proposals and commercial requirements'],
        result: 'The opportunity record remains reviewable as the work moves forward.',
        asset: { format: 'System relationship graphic', description: 'Show customer records and interactions feeding one Closer opportunity view, with an approved handoff back to the CRM. Use category labels rather than unverified connector logos.' }
      }
    ],
    closing: {
      heading: 'Bring one opportunity that feels harder to move than it should.',
      description: 'We can trace the buyer context, the missing decision, and the next handoff together.',
      prompts: [
        { title: 'An account', detail: 'A prospect or open opportunity your team knows well.' },
        { title: 'The current path', detail: 'Where discovery, evaluation, or ownership gets lost.' },
        { title: 'A useful next move', detail: 'What would make the team more confident about progressing it.' }
      ]
    },
    metaDescription: 'Closer is being shaped for sales teams to connect buyer signals, customer conversations, and the next agreed action.'
  },
  Mender: {
    hero: {
      heading: 'Bring customer requests',
      emphasis: 'to a verified finish.',
      description: 'Mender connects the case, the customer, and the systems needed to resolve an issue or fulfill a request. The team can see what changed before the case closes.'
    },
    preview: {
      format: 'Interactive case walkthrough',
      description: 'Follow one customer request from intake through investigation, an authorized action, and confirmation. Plan a 10–12 step Mender tour with manual controls and a text alternative.'
    },
    sections: [
      {
        kind: 'story', id: 'understand-issue', navigation: 'Understand the issue',
        heading: 'See the issue behind the ticket.',
        lead: 'The customer describes the symptom. The support team still has to find the affected record, the relevant history, and the likely point of failure.',
        detail: 'Product knowledge, past cases, and live system evidence come into the same investigation, so the response can be checked against what is happening.',
        placement: 'right',
        asset: { format: 'Case investigation screen', description: 'Show a customer message next to the affected account or order, a relevant system event, past case evidence, and a proposed diagnostic path.' }
      },
      {
        kind: 'proof', id: 'verified-outcome', navigation: 'Verify the outcome',
        heading: 'A case is complete when the outcome is checked.',
        introduction: 'The record should show what was requested, what was authorized, and what the system confirmed.',
        points: [
          { title: 'Customer identity', detail: 'Establish the account and the affected object before acting.' },
          { title: 'Authority and policy', detail: 'Keep permission checks separate from a suggested action.' },
          { title: 'Confirmed state', detail: 'Check the result in the authoritative system before closing the case.' }
        ],
        tone: 'graphite'
      },
      {
        kind: 'story', id: 'fulfill-request', navigation: 'Complete the request',
        heading: 'Carry the request through the work it requires.',
        lead: 'Some cases call for an explanation. Others need a policy check, a change in a service system, or help from another team.',
        detail: 'Keep the request and its approval attached to each step. If the work pauses or only partly completes, the next person should know exactly where it stands.',
        placement: 'left',
        asset: { format: 'Service fulfillment sequence', description: 'Show a requested account change with identity check, policy decision, human approval, execution status, and post-action verification.' }
      },
      {
        kind: 'story', id: 'customer-update', navigation: 'Keep them informed',
        heading: 'Give the customer an update that reflects the work.',
        lead: 'A clear status tells the customer what has been checked, what remains open, and who owns the next step.',
        detail: 'The case history can show who owns the next action, what the team is waiting for, and the evidence needed to confirm resolution.',
        placement: 'right', tone: 'ivory',
        asset: { format: 'Case timeline and customer update', description: 'Show a support timeline with an internal handoff, a pending dependency, an owner, and a customer-facing update generated from the verified case state.' }
      },
      {
        kind: 'connections', id: 'connections', navigation: 'How it fits',
        heading: 'Meet the customer where the request begins.',
        introduction: 'Helpdesk conversations, customer records, product evidence, and service systems each hold part of the answer.',
        sources: ['Helpdesk and customer channels', 'Account, order, and billing records', 'Product knowledge and system events'],
        result: 'The case carries its investigation and the confirmed outcome.',
        asset: { format: 'Case context map', description: 'Show one request linked to the helpdesk, a customer record, diagnostic evidence, and an authorized service system. Make the verification return path visible.' }
      }
    ],
    closing: {
      heading: 'Bring a customer request that crosses more than one system.',
      description: 'We can map what the team needs to know, who can act, and how the result should be verified.',
      prompts: [
        { title: 'The request', detail: 'An issue or service change your team handles regularly.' },
        { title: 'The handoffs', detail: 'The people and systems involved today.' },
        { title: 'The finish line', detail: 'What must be true before the customer can be told it is done.' }
      ]
    },
    metaDescription: 'Mender is being shaped for customer support teams to investigate issues, fulfill authorized requests, and verify outcomes.'
  },
  Financer: {
    hero: {
      heading: 'Keep financial work moving',
      emphasis: 'with the record intact.',
      description: 'Financer connects purchasing, cash, close, and planning to the evidence and approvals behind each decision. Finance teams retain distinct controls while context travels with the work.'
    },
    preview: {
      format: 'Interactive finance walkthrough',
      description: 'Start from a financial record and follow its review, approval, downstream handoff, and source-linked result. Plan a 10–12 step Financer tour with manual controls and a text alternative.'
    },
    sections: [
      {
        kind: 'portfolio', id: 'finance-workflows', navigation: 'Four finance paths',
        heading: 'Keep each finance workflow connected to the next.',
        introduction: 'Purchasing, collections, close, and planning have their own records and decision rights. Shared context helps the next team pick up the work.',
        items: [
          { title: 'Procure to pay', outcome: 'An invoice reaches payment with its purchase evidence attached.', detail: 'Match the request, investigate exceptions, and pass an approved obligation to the payment process.', asset: { format: 'Invoice review screen', description: 'Show an invoice beside the purchase order, exception reason, approval route, and payment handoff.' } },
          { title: 'Order to cash', outcome: 'Commercial terms stay visible through billing and collection.', detail: 'Carry the agreement into the invoice, receipt, and reconciliation record.', asset: { format: 'Revenue and cash sequence', description: 'Show a customer agreement beside the bill, collection state, and reconciled receipt.' } },
          { title: 'Record to report', outcome: 'A close item arrives at sign-off with its exceptions resolved.', detail: 'Keep reconciliations, supporting entries, and reviewers together through the period close.', asset: { format: 'Close workpaper screen', description: 'Show a reconciliation with source ledger entry, exception, reviewer, and sign-off status.' } },
          { title: 'Planning and analysis', outcome: 'A forecast shows the assumptions that shaped it.', detail: 'Connect actuals and scenarios to a planning view that the team can examine.', asset: { format: 'Planning scenario view', description: 'Show actuals, two named assumptions, scenario differences, and the resulting forecast with calculation basis.' } }
        ]
      },
      {
        kind: 'story', id: 'shared-handoff', navigation: 'Keep the handoff',
        heading: 'Let the next team inherit the full context.',
        lead: 'An invoice, a customer agreement, or a close exception can affect work well beyond the team that first handled it.',
        detail: 'The source record, decision, and owner should travel with the work. Each system of record remains authoritative for its own numbers and states.',
        placement: 'left', tone: 'ivory',
        asset: { format: 'Cross-workflow trace', description: 'Show one source record moving between two finance workflows. Include the original document, a review decision, the receiving team, and the authoritative system at each step.' }
      },
      {
        kind: 'proof', id: 'finance-controls', navigation: 'Keep control',
        heading: 'Know where every number and decision came from.',
        introduction: 'Financial explanations are useful when they remain tied to reproducible calculations, source records, and the right approval.',
        points: [
          { title: 'Reproducible math', detail: 'Calculations remain separate from generated explanations.' },
          { title: 'Defined authority', detail: 'Review and release stay with the people and systems responsible.' },
          { title: 'Traceable handoffs', detail: 'A receiving team can inspect the record behind the work.' }
        ],
        tone: 'graphite'
      },
      {
        kind: 'connections', id: 'connections', navigation: 'How it fits',
        heading: 'Connect the work around your existing finance systems.',
        introduction: 'The right starting point depends on where evidence is created, where decisions are approved, and which records must remain authoritative.',
        sources: ['ERP, procurement, and billing', 'Contracts, invoices, and bank records', 'Budgets, actuals, and planning models'],
        result: 'The next finance step retains its sources, reviewers, and handoff.',
        asset: { format: 'Finance system architecture graphic', description: 'Show Financer connecting four workstreams above existing systems, with separate approval boundaries and clear returns to the systems of record. Avoid unsupported connector logos.' }
      }
    ],
    closing: {
      heading: 'Bring the finance handoff that costs your team the most time.',
      description: 'We can work from the source record to the approval and identify a sensible first workflow to evaluate.',
      prompts: [
        { title: 'A source record', detail: 'An invoice, agreement, close item, or forecast input.' },
        { title: 'The control', detail: 'Who calculates, reviews, and authorizes the next step.' },
        { title: 'The handoff', detail: 'Where context is rebuilt or evidence gets lost today.' }
      ]
    },
    metaDescription: 'Financer is being shaped to connect purchasing, collections, close, and planning while preserving financial records and approvals.'
  },
  Seeker: {
    hero: {
      heading: 'Get to a business answer',
      emphasis: 'you can examine.',
      description: 'Seeker connects questions to the definitions and data behind the answer. It also gives analytics teams a way to investigate changes they did not think to ask about.'
    },
    preview: {
      format: 'Interactive analytics walkthrough',
      description: 'Ask a business question, inspect a metric and its sources, then follow an unexpected change into an investigation. Plan a 10–12 step Seeker tour with manual controls and a text alternative.'
    },
    sections: [
      {
        kind: 'story', id: 'ask-question', navigation: 'Ask a question',
        heading: 'Start with the question the business is actually asking.',
        lead: 'A useful answer depends on what the metric means, which records count, and how the calculation was made.',
        detail: 'The definition stays next to the result so the team can move from a question to an analysis it can inspect.',
        placement: 'right',
        asset: { format: 'Question-to-answer interface', description: 'Show a question about conversion, the agreed metric definition, a breakdown, the calculation, and source links in one readable Seeker view.' }
      },
      {
        kind: 'story', id: 'notice-change', navigation: 'Investigate change',
        heading: 'Investigate the change nobody asked about yet.',
        lead: 'A movement in a key measure calls for inquiry into the underlying business activity.',
        detail: 'Check data freshness, look across related business activity, and compare plausible explanations before deciding what needs attention.',
        placement: 'left', tone: 'ivory',
        asset: { format: 'Change investigation view', description: 'Show a metric moving outside its expected range, followed by freshness checks, affected segments, and competing explanations. Do not imply that correlation proves cause.' }
      },
      {
        kind: 'proof', id: 'trust-answer', navigation: 'Inspect the evidence',
        heading: 'A confident answer still needs a visible basis.',
        introduction: 'The question, calculation, and uncertainty should remain close enough to check together.',
        points: [
          { title: 'Defined meaning', detail: 'Use the agreed business definition and the right grain.' },
          { title: 'Reproducible result', detail: 'Let the team inspect the data and calculation behind the answer.' },
          { title: 'Honest limits', detail: 'Show gaps and competing explanations when the evidence is incomplete.' }
        ],
        tone: 'ivory'
      },
      {
        kind: 'story', id: 'share-finding', navigation: 'Share the finding',
        heading: 'Give the next decision its context.',
        lead: 'The useful output is an explanation that another person can question, check, and act on.',
        detail: 'Carry the observation, supporting analysis, and unanswered questions into a brief or follow-up investigation that another person can inspect.',
        placement: 'right',
        asset: { format: 'Decision brief', description: 'Show a short finding with the metric, source references, affected segment, confidence limits, and a proposed follow-up question.' }
      },
      {
        kind: 'connections', id: 'connections', navigation: 'How it fits',
        heading: 'Use the data and definitions your teams already rely on.',
        introduction: 'The source systems, metric definitions, and access rules shape what an answer can responsibly say.',
        sources: ['Analytical datasets and warehouses', 'CRM, product, billing, and support data', 'Semantic models and team definitions'],
        result: 'The answer or investigation brief retains its basis.',
        asset: { format: 'Analytics context graphic', description: 'Show approved data sources and business definitions converging on one analysis, then an answer with citations and an explicit limitation. Avoid decorative data streams.' }
      }
    ],
    closing: {
      heading: 'Bring the question your dashboards leave open.',
      description: 'We can trace the definition, the data, and the decision the answer is meant to support.',
      prompts: [
        { title: 'The question', detail: 'A business question or unexpected change worth examining.' },
        { title: 'The metric', detail: 'How your team defines it today.' },
        { title: 'The decision', detail: 'What someone needs to understand before acting.' }
      ]
    },
    metaDescription: 'Seeker is being shaped for analytics teams to answer business questions and investigate changes with definitions, calculations, and sources in view.'
  },
  Investor: {
    hero: {
      heading: 'Build an investment view',
      emphasis: 'with the wider world in focus.',
      description: 'Investor brings events, economic conditions, sectors, demand patterns, and company evidence into one research path so analysts can test a thesis against a changing context.'
    },
    preview: {
      format: 'Interactive research walkthrough',
      description: 'Follow a macro or industry development into a company question, compare evidence, and revise a thesis. Plan a 10–12 step Investor tour with manual controls and a text alternative.'
    },
    sections: [
      {
        kind: 'story', id: 'wider-context', navigation: 'Follow the theme',
        heading: 'Follow a theme from the world to the company.',
        lead: 'An event can alter costs, demand, policy, or financing conditions. The investment question is which businesses are actually exposed and how.',
        detail: 'Connect the economic observation to sector dynamics, consumption signals, and company evidence. Mark uncertain links as questions for the analyst.',
        placement: 'right',
        asset: { format: 'Research context map', description: 'Show one dated event linked to an economic condition, an affected sector, a demand signal, and two companies with different exposure. Mark uncertain links as questions.' }
      },
      {
        kind: 'story', id: 'company-evidence', navigation: 'Examine the company',
        heading: 'Bring the company evidence into the same view.',
        lead: 'A thesis becomes more useful when the analyst can compare the broad story with what filings, management statements, and operating data actually show.',
        detail: 'Keep source dates and definitions beside a claim. A change in guidance, segment growth, or margin should be traceable to the underlying material.',
        placement: 'left', tone: 'ivory',
        asset: { format: 'Company research workpaper', description: 'Show a company claim beside filing excerpts, a time series, management commentary, and the analyst’s own note. Use fictional securities and clearly labeled sample data.' }
      },
      {
        kind: 'story', id: 'test-thesis', navigation: 'Test the thesis',
        heading: 'Ask what could change your mind.',
        lead: 'The strongest research view makes room for evidence that runs against it.',
        detail: 'Compare supporting facts, alternative explanations, and open questions in the same review. The decision and level of conviction remain with the analyst.',
        placement: 'right', tone: 'graphite',
        asset: { format: 'Thesis review interface', description: 'Show a thesis card with supporting evidence, counterevidence, assumptions, unresolved questions, and a dated analyst revision. Do not show an automated trade recommendation.' }
      },
      {
        kind: 'proof', id: 'research-discipline', navigation: 'Keep the basis',
        heading: 'Keep the research trail as clear as the conclusion.',
        introduction: 'A view can change. The sources, assumptions, and reasoning that led there should remain available for review.',
        points: [
          { title: 'Sources in context', detail: 'Know the document, date, and claim behind a finding.' },
          { title: 'Competing views', detail: 'Record what would challenge the thesis.' },
          { title: 'Analyst judgment', detail: 'Leave interpretation and investment decisions with the analyst.' }
        ],
        tone: 'ivory'
      },
      {
        kind: 'connections', id: 'connections', navigation: 'How it fits',
        heading: 'Put more of the research context in reach.',
        introduction: 'A useful research path can draw on public information and approved team material while preserving the source of each observation.',
        sources: ['World news, policy, and economic data', 'Sector and consumption indicators', 'Company filings, fundamentals, and market context'],
        result: 'The thesis remains available to inspect and revise.',
        asset: { format: 'Research source architecture graphic', description: 'Show the source layers feeding a dated research workpaper, with citation trails and an analyst review point. Do not imply live access to every feed or guaranteed returns.' }
      }
    ],
    closing: {
      heading: 'Bring an investment question with more than one possible answer.',
      description: 'We can map the context, the evidence you trust, and the assumptions that deserve another look.',
      prompts: [
        { title: 'A theme', detail: 'An economic or industry development you are following.' },
        { title: 'The evidence', detail: 'The sources and company measures you use today.' },
        { title: 'The open question', detail: 'What would strengthen or challenge the view.' }
      ]
    },
    metaDescription: 'Investor is being shaped for investment analysts to connect world events, sectors, and company evidence while testing an investment thesis.'
  }
};
