import type { Solution, SolutionCategory } from "@/types/solution";

export const SOLUTION_CATEGORIES: SolutionCategory[] = [
  "AI Calling / Voice Agents",
  "AI Chatbots",
  "RAG & Enterprise Knowledge Search",
  "AI Workflow Automation",
  "Predictive Analytics",
];

/**
 * NOTE: Entries below are draft / illustrative catalogue templates.
 * Replace metrics, timelines, and copy with approved client data as needed.
 */
export const solutions: Solution[] = [
  {
    slug: "ai-calling-voice-agents",
    title: "AI Calling & Voice Agents",
    shortTitle: "Voice Agents",
    category: "AI Calling / Voice Agents",
    summary:
      "Automated inbound and outbound voice workflows for appointment reminders, lead qualification, and structured call intake with human handoff.",
    description:
      "Handle routine phone calls reliably around the clock. CLAAPS Voice Agents greet callers naturally, collect structured intent data, log summaries to your CRM, and escalate complex conversations smoothly to your team.",
    problem:
      "Support and sales desks miss inbound calls during peak hours and spend hours making repetitive confirmation, follow-up, and intake calls.",
    approach:
      "We design scripted + guardrail-protected voice flows connected to your calendar, ticketing system, or CRM—with full call transcripts, opt-out compliance, and instant warm-transfer rules.",
    iconName: "PhoneCall",
    imageSrc: "/images/solutions/voice-agents.jpg",
    imageAlt: "Business telephone against a dark slate background representing AI calling and voice agents",
    status: "Draft",
    isDraft: true,
    industries: ["Healthcare & Diagnostics", "Retail & E-Commerce", "Finance & Banking"],
    capabilities: [
      "Inbound FAQ handling & structured call routing",
      "Appointment confirmation & rescheduling flows",
      "Outbound lead qualification with CRM sync",
      "Live transcript summaries & human escalation",
    ],
    deliverables: [
      "Call flow script & safety guardrail specification",
      "Voice agent orchestration & webhook integration",
      "Call logging & QA evaluation dashboard",
      "Compliance & fallback routing runbook",
    ],
    metrics: [
      { label: "Illustrative call deflection", value: "TBD (pilot)" },
      { label: "Response wait time", value: "Target: low latency" },
      { label: "Draft rollout target", value: "Scoped per team" },
    ],
    timeline: "4–6 weeks",
  },
  {
    slug: "ai-chatbots-customer-support",
    title: "AI Chatbots & Support Assistants",
    shortTitle: "AI Chatbots",
    category: "AI Chatbots",
    summary:
      "Brand-aligned web and messaging assistants that answer customer questions, capture qualified leads, and escalate seamlessly to agents.",
    description:
      "Deploy responsive, on-brand conversational assistants across your website and internal portals. Grounded in approved FAQs and service policies, our chatbots give clear answers without hallucinating promises.",
    problem:
      "Visitors leave websites when they cannot quickly find service details, pricing guidance, or order status—while support teams answer the same questions repeatedly.",
    approach:
      "We pair deterministic FAQ routing and retrieval guardrails with clean UI widgets, lead-capture forms, and transparent handoff links to your support team.",
    iconName: "Bot",
    imageSrc: "/images/solutions/ai-chatbots.jpg",
    imageAlt: "Modern bright laptop and monitor desk workspace representing AI chatbots and support assistants",
    status: "Draft",
    isDraft: true,
    industries: ["Enterprise SaaS & IT", "Retail & E-Commerce", "Healthcare & Diagnostics"],
    capabilities: [
      "24/7 website FAQ & product guidance",
      "Guided lead qualification & demo scheduling",
      "Tone & policy guardrails with fallback messaging",
      "Ticket/email escalation for complex requests",
    ],
    deliverables: [
      "Embeddable accessible chat widget",
      "Curated intent & FAQ knowledge base",
      "Escalation & lead-capture API route",
      "Conversation review & update playbook",
    ],
    metrics: [
      { label: "Illustrative tier-1 deflection", value: "TBD (pilot)" },
      { label: "First response time", value: "Automated" },
      { label: "Draft rollout target", value: "Scoped per team" },
    ],
    timeline: "2–4 weeks",
  },
  {
    slug: "rag-enterprise-knowledge-search",
    title: "RAG & Enterprise Knowledge Search",
    shortTitle: "Knowledge Search",
    category: "RAG & Enterprise Knowledge Search",
    summary:
      "Private, citation-backed search and Q&A grounded in your internal SOPs, manuals, contracts, and policy repositories.",
    description:
      "Give employees instant, verifiable answers directly from approved internal documents—complete with inline source citations, access scoping, and straightforward content updates.",
    problem:
      "Institutional knowledge is fragmented across PDFs, wikis, shared drives, and spreadsheets, slowing onboarding and causing inconsistent answers across teams.",
    approach:
      "We implement clean document chunking, hybrid keyword + semantic search, role-based filtering, and automated citation checks so every answer traces back to an approved source.",
    iconName: "SearchCheck",
    imageSrc: "/images/solutions/rag-knowledge-search.jpg",
    imageAlt: "Enterprise data center server racks with fiber optic cabling representing RAG knowledge search",
    status: "Draft",
    isDraft: true,
    industries: ["Enterprise SaaS & IT", "Finance & Banking", "Manufacturing"],
    capabilities: [
      "Hybrid keyword + semantic document retrieval",
      "Inline citations linking to exact source passages",
      "Role-aware access scoping & data boundaries",
      "Evaluation harness for retrieval accuracy",
    ],
    deliverables: [
      "Ingestion, chunking & indexing pipeline",
      "Internal search & citation Q&A interface",
      "Golden evaluation dataset & regression tests",
      "Admin workflow for refreshing documents",
    ],
    metrics: [
      { label: "Illustrative lookup speedup", value: "TBD (pilot)" },
      { label: "Source traceability", value: "Citation-backed" },
      { label: "Draft rollout target", value: "Scoped per team" },
    ],
    timeline: "4–6 weeks",
  },
  {
    slug: "ai-workflow-automation",
    title: "AI Workflow Automation",
    shortTitle: "Workflow Automation",
    category: "AI Workflow Automation",
    summary:
      "Automate multi-step back-office workflows across email, CRMs, spreadsheets, and internal APIs with approvals and audit logs.",
    description:
      "Eliminate repetitive copy-paste operations between disconnected apps. CLAAPS orchestrates ticket triage, vendor onboarding, approvals, and scheduled reporting with transparent human-in-the-loop checkpoints.",
    problem:
      "Skilled operations staff spend hours each week acting as manual glue between inboxes, trackers, CRMs, and ERP tables—creating delays and avoidable errors.",
    approach:
      "We map your workflow end-to-end, separate deterministic business rules from AI judgment steps, and ship resilient automations with retry logic and full audit histories.",
    iconName: "Workflow",
    imageSrc: "/images/solutions/workflow-automation.jpg",
    imageAlt: "Engineering team collaborating on laptops around a table representing AI workflow automation",
    status: "Draft",
    isDraft: true,
    industries: ["Logistics & Supply Chain", "Enterprise SaaS & IT", "Retail & E-Commerce"],
    capabilities: [
      "Automated email, form & ticket triage",
      "Human approval gates for sensitive actions",
      "API, webhook & CSV batch orchestration",
      "Error alerting & replayable execution logs",
    ],
    deliverables: [
      "Workflow blueprint & ROI estimation sheet",
      "Production automation pipelines & connectors",
      "Monitoring alerts & rollback runbook",
      "Team enablement & handover guide",
    ],
    metrics: [
      { label: "Illustrative cycle reduction", value: "TBD (pilot)" },
      { label: "Audit trail coverage", value: "Logged" },
      { label: "Draft rollout target", value: "Scoped per team" },
    ],
    timeline: "3–5 weeks",
  },
  {
    slug: "intelligent-document-automation",
    title: "Document Parsing & Data Extraction",
    shortTitle: "Document AI",
    category: "AI Workflow Automation",
    summary:
      "Extract, validate, and route structured records from invoices, purchase orders, KYC packs, and shipping manifests.",
    description:
      "Convert messy PDFs and scanned forms into schema-validated JSON or CSV records ready for your accounting or ERP system—with confidence scoring and fast exception review.",
    problem:
      "Finance and logistics teams manually key hundreds of recurring supplier invoices, receipts, and bills of lading into back-office software each week.",
    approach:
      "We pair structured layout parsing with Zod-validated extraction schemas, duplicate detection, and a clean review queue for low-confidence exceptions.",
    iconName: "FileText",
    imageSrc: "/images/solutions/document-parsing.jpg",
    imageAlt: "Close-up of a pen signing a structured business contract representing document parsing and data extraction",
    status: "Illustrative",
    isDraft: true,
    industries: ["Finance & Banking", "Logistics & Supply Chain", "Manufacturing"],
    capabilities: [
      "Multi-page PDF, scan & table field extraction",
      "Cross-field tax, total & PO matching checks",
      "Structured CSV, JSON & webhook exports",
      "Human-in-the-loop exception review UI",
    ],
    deliverables: [
      "Document extraction schema & validation rules",
      "Processing pipeline & review dashboard",
      "Export connectors & audit logging",
      "Accuracy benchmark report",
    ],
    metrics: [
      { label: "Illustrative entry reduction", value: "TBD (pilot)" },
      { label: "Validation coverage", value: "Schema-strict" },
      { label: "Draft rollout target", value: "Scoped per team" },
    ],
    timeline: "4–6 weeks",
  },
  {
    slug: "predictive-analytics-forecasting",
    title: "Predictive Analytics & Forecasting",
    shortTitle: "Predictive Analytics",
    category: "Predictive Analytics",
    summary:
      "Turn historical sales, inventory, and operations data into demand forecasts, churn risk flags, and executive KPI portals.",
    description:
      "Move beyond rear-view spreadsheets. Our analytics pipelines surface upcoming demand shifts, stockout risks, and operational anomalies in clear, decision-ready web dashboards.",
    problem:
      "Leadership teams rely on fragmented weekly spreadsheets and lagging summaries, causing reactive replenishment and missed revenue signals.",
    approach:
      "We unify data sources into clean metric layers, benchmark interpretable forecasting models, and deliver lightweight dashboards paired with variance summaries.",
    iconName: "TrendingUp",
    imageSrc: "/images/solutions/predictive-analytics.jpg",
    imageAlt: "Laptop screen displaying real-time analytics charts and performance metrics representing predictive forecasting",
    status: "Draft",
    isDraft: true,
    industries: ["Retail & E-Commerce", "Manufacturing", "Finance & Banking"],
    capabilities: [
      "Demand & inventory replenishment forecasting",
      "Customer churn & retention risk scoring",
      "Operational KPI anomaly detection",
      "Automated weekly executive briefings",
    ],
    deliverables: [
      "Cleaned analytical dataset & ETL scripts",
      "Benchmarked forecasting model suite",
      "Interactive KPI & scenario web portal",
      "Refresh schedule & drift monitoring notes",
    ],
    metrics: [
      { label: "Illustrative error drop", value: "TBD (pilot)" },
      { label: "Reporting freshness", value: "Scheduled / Live" },
      { label: "Draft rollout target", value: "Scoped per team" },
    ],
    timeline: "6–8 weeks",
  },
];

export function getSolutionBySlug(slug: string): Solution | undefined {
  return solutions.find((item) => item.slug === slug);
}

export function getSolutionCategories(): SolutionCategory[] {
  return SOLUTION_CATEGORIES;
}
