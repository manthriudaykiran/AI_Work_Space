export const BRAND = {
  name: 'AI Work First',
  founder: 'Uday Kiran',
  role: 'Practical AI Coach',
  headline: 'Your first AI task, done with you.',
  // Replace with your live Calendly / Cal.com booking link when ready.
  // When left empty or set to 'FILL_IN', clicking "Book a Call" opens the built-in discovery call scheduler modal.
  bookCallUrl: 'FILL_IN',
  whatsappNumber: '918074141026',
  whatsappUrl: 'https://wa.me/918074141026',
  email: 'mudaykiran.8801@gmail.com',
  pricing: {
    setup: '₹15,000',
    monthly: '₹4,000',
  },
  images: {
    heroCoaching: '/src/assets/images/hero_coaching_workspace_1796268898884.jpg',
    founderPortrait: '/src/assets/images/founder_uday_portrait_1796268902818.jpg',
    calmDesk: '/src/assets/images/workflow_calm_desk_1796268900191.jpg',
    frameworkVisual: '/src/assets/images/framework_visual_editorial_1796268902083.jpg',
  },
} as const;

export function hasExternalBookingUrl(): boolean {
  const url = BRAND.bookCallUrl.trim();
  return url.length > 0 && url !== 'FILL_IN' && /^https?:\/\//i.test(url);
}

export function buildWhatsAppHref(message: string): string {
  return `${BRAND.whatsappUrl}?text=${encodeURIComponent(message)}`;
}

export interface ProblemItem {
  index: string;
  title: string;
  description: string;
  reframe: string;
}

export const PROBLEMS: ProblemItem[] = [
  {
    index: '01.',
    title: 'Too many AI tools, zero clarity on where to start',
    description:
      'Every week a new video announces ten "must-learn" tools. You save bookmarks, watch clips at night, and still open Monday morning doing everything the old manual way.',
    reframe: 'We ignore the noise and start with one real task from your own desk.',
  },
  {
    index: '02.',
    title: 'Technical English jargon makes simple concepts feel intimidating',
    description:
      'Most AI courses speak to software engineers using complex terminology. If you are a non-technical professional or beginner who thinks naturally in Telugu, tutorials feel distant and rushed.',
    reframe: 'Every concept is explained calmly in clear Telugu and everyday English.',
  },
  {
    index: '03.',
    title: 'Fear that useful automation requires writing code',
    description:
      'You know AI could help with repetitive emails, reports, spreadsheets, or follow-ups, but the moment you see words like APIs or scripts, you close the tab.',
    reframe: 'Everything we build together uses plain language and no-code workflows.',
  },
  {
    index: '04.',
    title: 'Generic chat replies that still need heavy rewriting',
    description:
      'Typing a quick question into an AI chat gives stiff, generic text that does not sound like you or match your company format—so using AI feels slower than doing it yourself.',
    reframe: 'We structure reusable prompts and templates tailored to your actual tone and format.',
  },
];

export interface WorkflowComparison {
  id: string;
  label: string;
  roleContext: string;
  beforeTitle: string;
  beforeSteps: string[];
  afterTitle: string;
  afterSteps: string[];
  takeaway: string;
}

export const BEFORE_AFTER_WORKFLOWS: WorkflowComparison[] = [
  {
    id: 'emails',
    label: 'Client & Office Emails',
    roleContext: 'Operations, Admin, Sales & Team Leads',
    beforeTitle: 'Drafting and rewriting every reply from scratch',
    beforeSteps: [
      'Stare at a blank reply box trying to phrase polite, clear professional English.',
      'Re-read the same email thread three times to make sure no point is missed.',
      'Spend energy checking grammar and tone for routine follow-ups and status updates.',
    ],
    afterTitle: 'Speak or jot rough notes, get a crisp draft in your tone',
    afterSteps: [
      'Drop your rough bullet points (even in mixed Telugu–English) into your saved workspace.',
      'Your custom prompt structures a clear, polite email matching your workplace style.',
      'Review in plain sight, make a quick personal tweak, and send with confidence.',
    ],
    takeaway: 'You stay completely in control of the message—without starting from a blank page.',
  },
  {
    id: 'reports',
    label: 'Weekly Reports & Notes',
    roleContext: 'Managers, Coordinators & Small Business Owners',
    beforeTitle: 'Scattered WhatsApp messages, notes, and late-evening summaries',
    beforeSteps: [
      'Hunt across notebooks, chats, and call notes to piece together what happened this week.',
      'Manually format tables, highlights, blockers, and next steps every Friday.',
      'Delay sending updates because organising the raw information feels exhausting.',
    ],
    afterTitle: 'One repeatable workflow turns rough notes into clean structured updates',
    afterSteps: [
      'Paste raw meeting points or voice-note transcripts into your configured template.',
      'Automatically separate decisions, action owners, pending items, and concise highlights.',
      'Keep a consistent, executive-ready structure week after week without manual reformatting.',
    ],
    takeaway: 'Consistency stops depending on willpower—the structure is already built for you.',
  },
  {
    id: 'sheets',
    label: 'Spreadsheets & Data Prep',
    roleContext: 'Accounts, HR, Back-Office & Analysts',
    beforeTitle: 'Copy-pasting rows and guessing complex formulas',
    beforeSteps: [
      'Search forums for the right Excel or Google Sheets formula whenever a report changes.',
      'Manually clean inconsistent names, dates, or categories row by row.',
      'Hesitate to summarise large tables because pivot setups feel intimidating.',
    ],
    afterTitle: 'Plain-language instructions handle formulas, cleanup, and summaries',
    afterSteps: [
      'Describe what you need in everyday language and get verified step-by-step formulas.',
      'Use a repeatable checklist and no-code workflow to clean recurring exports safely.',
      'Generate clear plain-language summaries of numbers so you can explain insights calmly.',
    ],
    takeaway: 'No coding background needed—just clear instructions applied to your actual sheets.',
  },
  {
    id: 'learning',
    label: 'Learning & Research',
    roleContext: 'Job Seekers, Curious Learners & Career Switchers',
    beforeTitle: 'Reading long PDFs and articles without retaining what matters',
    beforeSteps: [
      'Open ten tabs to understand a new work topic, policy document, or interview subject.',
      'Get stuck on dense English paragraphs and lose momentum halfway through.',
      'Collect information passively without turning it into practical work samples.',
    ],
    afterTitle: 'Structured study & practical output in clear, simple explanations',
    afterSteps: [
      'Break long documents into simple Telugu-friendly explanations and practical examples.',
      'Turn concepts into concrete checklists, mock scenarios, or work-ready drafts.',
      'Build a personal reference system you actually revisit when real tasks come up.',
    ],
    takeaway: 'Move from passively consuming content to actively applying what you read.',
  },
];

export interface FrameworkStage {
  number: string;
  name: string;
  subtitle: string;
  description: string;
  whatHappens: string[];
}

export const FRAMEWORK_STAGES: FrameworkStage[] = [
  {
    number: '01.',
    name: 'Learn',
    subtitle: 'Your first real task, done side by side',
    description:
      'Instead of starting with theory slides, we look at the work sitting on your desk today. In clear Telugu and simple English, we complete your first AI-assisted task live together so you understand how and why it works.',
    whatHappens: [
      'Audit 2–3 recurring tasks that drain your weekly focus',
      'Learn how to talk to AI clearly without technical jargon',
      'Practice directly on your own documents, emails, or workflows',
    ],
  },
  {
    number: '02.',
    name: 'Build',
    subtitle: 'Your personalised no-code setup & automations',
    description:
      'Once the basics click, we turn one-off experiments into reliable systems. We organise reusable prompt libraries, custom assistants, and simple no-code automations tailored to the tools you already use.',
    whatHappens: [
      'Set up custom reusable workflows tailored to your job or business',
      'Connect everyday tools cleanly with zero programming required',
      'Document simple step-by-step guides so you can run everything independently',
    ],
  },
  {
    number: '03.',
    name: 'Earn',
    subtitle: 'Apply your new capability where it counts',
    description:
      'Practical skill compounds when you use it consistently. With ongoing monthly coaching, you keep refining workflows as tools evolve—helping you work with greater calm, reliability, and readiness for better opportunities.',
    whatHappens: [
      'Refine existing workflows and add new tasks as your needs grow',
      'Stay steady as AI tools change without chasing every passing trend',
      'Build practical confidence you can bring to your role, business, or independent projects',
    ],
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    question: 'Do I need any coding or technical background to join?',
    answer:
      'No. AI Work First is built specifically for non-technical professionals, beginners, and curious learners. If you can use email, WhatsApp, and a web browser, you have everything needed to start. Every workflow and automation we set up uses plain language and no-code tools.',
  },
  {
    question: 'Will the coaching sessions be conducted in Telugu?',
    answer:
      'Yes. All 1-on-1 sessions can be conducted comfortably in Telugu, or in a natural Telugu–English mix—whichever helps you think and ask questions freely. Work outputs (such as client emails, reports, or resumes) can be produced in clear professional English, Telugu, or both.',
  },
  {
    question: 'How does the ₹15,000 setup + ₹4,000/month pricing work?',
    answer:
      'The one-time ₹15,000 setup covers our foundational 1-on-1 discovery, hands-on coaching on your core tasks, and building your personalised no-code AI workspace and starter automations. The optional ₹4,000/month ongoing plan covers monthly coaching check-ins, workflow refinements, troubleshooting, and adding new practical use cases as your work evolves.',
  },
  {
    question: 'What happens during the initial "Book a Call" conversation?',
    answer:
      'It is a calm, straightforward 20-minute conversation with Uday Kiran—not a high-pressure sales pitch. You share what kind of work you do and where you feel stuck, we identify one concrete task where AI can realistically help, and we decide together whether coaching is a good fit for you.',
  },
  {
    question: 'Do I have to pay separately for AI software subscriptions?',
    answer:
      'Many useful workflows can start with free or entry-level plans of mainstream tools. Before recommending any paid third-party tool, we discuss whether it is genuinely necessary for your tasks so you never spend money on software you do not actually use.',
  },
  {
    question: 'Is ongoing monthly coaching mandatory, and can I pause later?',
    answer:
      'You are never locked into a long-term contract. The ₹4,000/month support is designed to keep you progressing steadily after setup, and you can pause or stop at the end of any billing month with a simple message on WhatsApp or email.',
  },
  {
    question: 'Do you guarantee a specific salary jump or freelance income?',
    answer:
      'No—and you should be cautious of anyone who makes guaranteed income promises. What I commit to is honest, hands-on coaching: doing your first real AI tasks with you, building clean workflows around your actual work, and supporting you patiently as you build practical skill.',
  },
];
