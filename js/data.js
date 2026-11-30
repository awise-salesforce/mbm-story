// Single source of truth for page content. Customer-facing wording only.
export const REQUIREMENTS = [
  { id: 'E1', group: 'Ecommerce', text: 'Unified Customer 360 profile', label: 'Salesforce' },
  { id: 'E2', group: 'Ecommerce', text: 'Behavioural tracking: views, searches, cart', label: 'Salesforce' },
  { id: 'E3', group: 'Ecommerce', text: 'Personalised recommendations, cross-sell', label: 'Salesforce' },
  { id: 'E4', group: 'Ecommerce', text: 'Segmentation on purchase behaviour & value', label: 'Salesforce' },
  { id: 'E5', group: 'Ecommerce', text: 'B2B account management & ABM', label: 'Salesforce' },
  { id: 'E6', group: 'Ecommerce', text: 'Loyalty, retention & re-engagement', label: 'Salesforce' },
  { id: 'E7', group: 'Ecommerce', text: 'Campaign-to-order revenue attribution', label: 'Salesforce' },
  { id: 'E8', group: 'Ecommerce', text: 'SAP Commerce, OMS, POS/iVend, S/4HANA', label: 'Phase 2' },
  { id: 'E9', group: 'Ecommerce', text: 'Abandoned cart & checkout recovery', label: 'Salesforce' },
  { id: 'E10', group: 'Ecommerce', text: 'Service cases in the customer profile', label: 'Phase 2' },
  { id: 'M1', group: 'Marketing', text: 'Social media management (6 networks)', label: 'Partner' },
  { id: 'M2', group: 'Marketing', text: 'Email & WhatsApp engagement', label: 'Salesforce' },
  { id: 'M3', group: 'Marketing', text: 'Lead capture, scoring & nurturing', label: 'Salesforce' },
  { id: 'M4', group: 'Marketing', text: 'Automated journeys on behaviour', label: 'Salesforce' },
  { id: 'M5', group: 'Marketing', text: 'Analytics, attribution & marketing ROI', label: 'Salesforce' },
  { id: 'M6', group: 'Marketing', text: 'Google Analytics, Google Ads, WordPress', label: 'Salesforce' },
  { id: 'X1', group: 'Additional requirements', text: 'SEO', label: 'Partner' },
  { id: 'X2', group: 'Additional requirements', text: 'AEO (AI engine optimisation)', label: 'Salesforce' },
  { id: 'X4', group: 'Additional requirements', text: 'Exhibition lead capture & routing', label: 'Salesforce' },
  { id: 'X3', group: 'Follow-up', text: 'WordPress / website management', label: 'To discuss', uncounted: true },
];

export const ACTS = [
  {
    id: 'act0', kicker: 'Opening', title: 'A campaign from a one-line brief',
    summary: 'A marketer writes one line. An AI agent builds the campaign plan, an AI content agent writes the email, and the marketer approves it.',
    steps: [
      'Instruction: "Launch areb smart locks to Riyadh homeowners who bought door hardware in the last 6 months. Goal: 600 email clicks."',
      'The agent builds the plan (goal, budget, timing, channel) on an audience already in the platform: 259 Riyadh door-hardware buyers.',
      'The content agent writes the launch email on the Masdar brand, then translates it into Arabic.',
      'Two email variants are tested against each other, and sends shift to the winner. The marketer reviews and approves.',
    ],
    wows: ['Agentic campaign creation', 'AI-written, on-brand email in English and Arabic'],
    reqs: ['M4', 'M2', 'E4'],
  },
  {
    id: 'act1', kicker: 'B2C', persona: 'Faisal, a villa owner in Riyadh', title: 'From an abandoned cart to a loyal customer',
    summary: 'Faisal browses smart locks on masdaronline.com, leaves, and is brought back with a personal WhatsApp message.',
    steps: [
      'Faisal browses areb smart locks and leaves the SAR 735 model in his cart.',
      'His browsing joins his existing customer record in one profile.',
      'An abandoned-cart email shows the lock he left and a matching video intercom.',
      'He doesn\'t open it, so a WhatsApp message follows, sent in Arabic, with branch pick-up.',
      'He replies "Can I collect it tomorrow?" and the agent holds both at his branch, then answers his question about Tamara instalments.',
      'After purchase: set-up tips and a review request, not more sales messages. One flow orchestrates every step.',
    ],
    wows: ['Adaptive website: the page rebuilds itself around what Faisal says he is doing', 'Two-way WhatsApp conversation'],
    reqs: ['E2', 'E1', 'E9', 'E3', 'M2', 'M4', 'E6'],
  },
  {
    id: 'act2', kicker: 'B2B', persona: 'Al-Bina Contracting, met at an exhibition', title: 'From an exhibition stand to revenue',
    summary: 'A contractor scans a QR code at the Masdar stand. The lead reaches the right sales team in seconds, not days.',
    steps: [
      'The site manager scans a QR code at the stand and picks interests: steel, timber, fasteners.',
      'A lead is created in Sales Cloud and routed automatically: contractor + Riyadh → Riyadh construction sales. The rep is alerted.',
      'Later, he visits the Business Customers page. An AI agent gives him a tailored pitch on bulk pricing and credit accounts and books a meeting with the rep.',
      'He requests a quotation. The lead becomes an opportunity and Al-Bina becomes a Business account.',
      'Marketing targets the wider Al-Bina team across business units: fasteners and door hardware for the same project.',
      'A dashboard shows exhibition → leads → pipeline → revenue.',
    ],
    wows: ['AI agent on your website that presents and books meetings', 'Ready-made B2B marketing dashboards'],
    reqs: ['X4', 'M3', 'M4', 'E5', 'E7', 'M5'],
  },
  {
    id: 'act3', kicker: 'The connected moment', title: 'Faisal is Al-Bina’s site manager',
    summary: 'One profile, two relationships: he is both a homeowner and a trade contact, which separate tools cannot see.',
    steps: [
      'His mobile number links the two: the same number he uses on WhatsApp and gave at the exhibition stand.',
      'Marketing doesn’t send him homeowner promotions in the middle of a live trade deal.',
      'Sales works the Al-Bina relationship; what reps can see of the personal side is your choice, set by role and consent.',
    ],
    wows: ['One profile across web, WhatsApp and sales', 'Customer insights on the sales record', 'Smart suppression during a trade deal'],
    reqs: ['E1'],
  },
  {
    id: 'act4', kicker: 'Day to day', title: 'Running marketing from one place',
    summary: 'What your marketing team sees every day, with partners shown as partners.',
    steps: [
      'Social publishing and engagement for your 25+ accounts: handled by Sprout Social, our partner, which connects to Salesforce (not part of the live demo).',
      'Paid media and cross-channel performance with Marketing Intelligence.',
      'Campaign, pipeline and account-based dashboards.',
      'AI engine optimisation (AEO), so you appear in AI answers. SEO stays with a specialist partner tool.',
    ],
    wows: ['Cross-channel ROI in one view', 'Ready-made marketing dashboards', 'Be found in AI answers'],
    reqs: ['M1', 'M5', 'M6', 'X2', 'X1'],
  },
  {
    id: 'act5', kicker: 'Later: phase 2', title: 'When the ERP is unified',
    summary: 'The same platform takes in more data, with no need to start again.',
    steps: [
      'Branch purchases (POS/iVend), service cases and full order history join the same profile.',
      'Faisal’s in-store purchase shows up and recommendations get sharper.',
    ],
    wows: ['Same platform, more data', 'Online and in-store in one profile'],
    reqs: ['E1', 'E8', 'E10'],
  },
];

export const ADDONS = [
  { id: 'addon-em', title: 'Event Management', summary: 'Run the whole exhibition in Salesforce: invitations, registration, check-in and follow-up.' },
  { id: 'addon-ada', title: 'Account research agent', summary: 'Ask an AI agent about an account: who is engaged, who is silent, and who is missing from the conversation.' },
];
