import type {
  Capability,
  CaseStudy,
  IndustryProfile,
  TechEcosystemItem,
} from "@/types/solution";

export const capabilities: Capability[] = [
  {
    id: "applied-ai",
    title: "Applied AI & Agent Engineering",
    summary:
      "Voice agents, chatbots, RAG knowledge search, and structured document extraction built with deterministic validation and clear human-in-the-loop controls.",
    iconName: "BrainCircuit",
    bentoSpan: "wide",
    highlights: [
      "Retrieval-augmented generation (RAG) with inline citations",
      "Structured extraction & validation from unstructured documents",
      "Guardrailed voice and chat flows with seamless handoff",
      "Automated evaluation harnesses to prevent regressions",
    ],
    technologies: ["TypeScript", "Python", "REST APIs", "JSON Schema", "Zod"],
    isDraft: true,
  },
  {
    id: "data-engineering",
    title: "Data Pipelines & Forecasting",
    summary:
      "Clean ingestion, KPI modeling, and interpretable forecasting pipelines so decisions rest on trustworthy numbers.",
    iconName: "Database",
    bentoSpan: "default",
    highlights: [
      "Automated ETL from spreadsheets, ERPs, and databases",
      "Single-source-of-truth metric definitions",
      "Demand forecasting & anomaly detection",
      "Automated weekly narrative summaries",
    ],
    technologies: ["PostgreSQL", "SQL", "Python", "Parquet", "BI Portals"],
    isDraft: true,
  },
  {
    id: "fullstack-platforms",
    title: "Modern Web & Internal Portals",
    summary:
      "Fast, accessible Next.js applications, customer dashboards, and internal review consoles engineered for longevity.",
    iconName: "Cpu",
    bentoSpan: "default",
    highlights: [
      "Next.js App Router, React & strict TypeScript",
      "Design-token driven UI systems",
      "Accessible, mobile-first layouts",
      "Performance & SEO fundamentals built in",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    isDraft: false,
  },
  {
    id: "cloud-integration",
    title: "Systems Integration & Cloud Ops",
    summary:
      "Connect CRMs, ERPs, calendars, and internal APIs cleanly while keeping operating and hosting costs predictable.",
    iconName: "Cloud",
    bentoSpan: "wide",
    highlights: [
      "Webhook, REST API, and batch sync orchestration",
      "Containerized deployments and CI/CD pipelines",
      "Cost-aware architectures with zero unnecessary SaaS bloat",
      "Structured logging, health checks, and runbooks",
    ],
    technologies: ["Docker", "Node.js", "GitHub Actions", "Nginx", "Linux"],
    isDraft: false,
  },
  {
    id: "security-governance",
    title: "Security, Privacy & QA",
    summary:
      "Defense-in-depth defaults, strict input validation, and transparent audit boundaries from day one.",
    iconName: "Lock",
    bentoSpan: "default",
    highlights: [
      "Server-side schema validation with Zod",
      "Security headers & least-privilege design",
      "Zero hardcoded secrets or unsafe logging",
      "Clear governance & handover checklists",
    ],
    technologies: ["OWASP Basics", "Security Headers", "Zod", "RBAC"],
    isDraft: false,
  },
  {
    id: "delivery-model",
    title: "Iterative Delivery & Enablement",
    summary:
      "Compact, transparent sprints with weekly inspectable demos—so you validate value early and own everything delivered.",
    iconName: "GitBranch",
    bentoSpan: "default",
    highlights: [
      "Discovery workshop with concrete scope & KPIs",
      "Inspectable prototype inside the first 10 business days",
      "Full source-code & schema ownership",
      "Post-launch runbooks & team training",
    ],
    technologies: ["Agile Sprints", "Weekly Demos", "Runbooks", "Handover"],
    isDraft: false,
  },
];

export const industries: IndustryProfile[] = [
  {
    id: "finance-banking",
    name: "Finance & Banking",
    summary:
      "Streamline KYC checks, invoice reconciliation, and audit-ready reporting while maintaining strict governance.",
    iconName: "Landmark",
    challenges: [
      "High volume of PDF statements, invoices, and compliance packs",
      "Strict traceability and audit requirements",
      "Manual reconciliation across legacy ERP systems",
    ],
    outcomes: [
      "Faster document turnaround with verifiable source links",
      "Consistent validation rules across teams",
      "Clear exception queues for compliance review",
    ],
    recommendedSlugs: [
      "intelligent-document-automation",
      "rag-enterprise-knowledge-search",
      "predictive-analytics-forecasting",
    ],
    isDraft: true,
  },
  {
    id: "manufacturing",
    name: "Manufacturing",
    summary:
      "Connect supplier purchase orders, shop-floor SOPs, and demand forecasts into unified operational visibility.",
    iconName: "Factory",
    challenges: [
      "Disconnected vendor POs, GRNs, and inspection logs",
      "Reactive inventory planning causing delays or dead stock",
      "Time-consuming weekly plant performance reporting",
    ],
    outcomes: [
      "Automated PO and invoice matching workflows",
      "Improved material demand visibility across lines",
      "Instant cited answers from technical manuals",
    ],
    recommendedSlugs: [
      "intelligent-document-automation",
      "rag-enterprise-knowledge-search",
      "predictive-analytics-forecasting",
    ],
    isDraft: true,
  },
  {
    id: "healthcare",
    name: "Healthcare & Diagnostics",
    summary:
      "Support patient service and clinical ops teams with voice appointment reminders, policy search, and privacy-first design.",
    iconName: "HeartPulse",
    challenges: [
      "High call volume for appointment confirmations and FAQs",
      "Staff searching lengthy SOPs and payer guidelines",
      "Strict sensitivity around patient data boundaries",
    ],
    outcomes: [
      "Automated reminders & structured intake flows",
      "Instant, cited answers to operational & policy questions",
      "Privacy-first design with role-scoped access",
    ],
    recommendedSlugs: [
      "ai-calling-voice-agents",
      "ai-chatbots-customer-support",
      "rag-enterprise-knowledge-search",
    ],
    isDraft: true,
  },
  {
    id: "retail-ecommerce",
    name: "Retail & E-Commerce",
    summary:
      "Deliver responsive customer self-service, smarter replenishment forecasts, and streamlined back-office operations.",
    iconName: "ShoppingBag",
    challenges: [
      "Seasonal spikes overwhelming support queues",
      "Stockouts and overstocks across multi-channel catalogs",
      "Fragmented order, return, and vendor data",
    ],
    outcomes: [
      "Faster resolution for repetitive order & policy queries",
      "Data-driven replenishment recommendations",
      "Clear channel and margin tracking",
    ],
    recommendedSlugs: [
      "ai-chatbots-customer-support",
      "ai-calling-voice-agents",
      "predictive-analytics-forecasting",
    ],
    isDraft: true,
  },
  {
    id: "logistics",
    name: "Logistics & Supply Chain",
    summary:
      "Automate waybill, manifest, and customs paperwork while surfacing shipment exceptions proactively.",
    iconName: "Truck",
    challenges: [
      "Inconsistent carrier document formats across routes",
      "Manual status updates between operations and clients",
      "Delayed visibility into bottlenecks and SLA risks",
    ],
    outcomes: [
      "Automated parsing of shipping documents and bills",
      "Proactive exception triage and routing",
      "Unified operational tracking across partners",
    ],
    recommendedSlugs: [
      "intelligent-document-automation",
      "ai-workflow-automation",
    ],
    isDraft: true,
  },
  {
    id: "enterprise-saas",
    name: "Enterprise SaaS & IT",
    summary:
      "Accelerate customer onboarding, internal engineering support, and product analytics with maintainable tooling.",
    iconName: "Building2",
    challenges: [
      "Support teams answering repeated configuration questions",
      "Manual lead qualification and CRM hygiene",
      "Engineering hours lost on ad-hoc internal scripts",
    ],
    outcomes: [
      "Citation-backed product and internal knowledge search",
      "Automated ticket routing and onboarding checklists",
      "Clean, testable internal web portals",
    ],
    recommendedSlugs: [
      "ai-chatbots-customer-support",
      "rag-enterprise-knowledge-search",
      "ai-workflow-automation",
    ],
    isDraft: true,
  },
];

/**
 * NOTE: Case studies below are illustrative draft scenarios demonstrating
 * solution patterns. Replace with approved client case studies before launch.
 */
export const caseStudies: CaseStudy[] = [
  {
    id: "ap-invoice-automation",
    title: "Accounts Payable Workflow & Document Automation",
    clientType: "Illustrative Scenario · Industrial Distributor",
    industry: "Logistics & Supply Chain",
    solutionSlug: "intelligent-document-automation",
    challenge:
      "Finance staff manually enter high volumes of recurring supplier invoices from PDFs and email scans, causing delayed approvals and line-item mismatches.",
    solution:
      "CLAAPS designed a structured extraction and validation pipeline that parses headers, tax breakdowns, and line items, checks POs, and exports clean batches to accounting.",
    impact: [
      { label: "Time saved (draft)", value: "TBD" },
      { label: "Error drop (draft)", value: "TBD" },
      { label: "Rollout scope", value: "Pilot" },
    ],
    duration: "Illustrative",
    isIllustrative: true,
  },
  {
    id: "internal-sop-assistant",
    title: "Citation-Backed RAG Operations Knowledge Hub",
    clientType: "Illustrative Scenario · Multi-Site Services Team",
    industry: "Enterprise SaaS & IT",
    solutionSlug: "rag-enterprise-knowledge-search",
    challenge:
      "Field and support engineers spent significant time searching hundreds of versioned PDF manuals and policy spreadsheets, leading to inconsistent guidance.",
    solution:
      "A private knowledge search hub indexed over approved SOPs with hybrid search, mandatory inline citations, and a straightforward refresh workflow for ops leads.",
    impact: [
      { label: "Lookup speed (draft)", value: "TBD" },
      { label: "Deflection (draft)", value: "TBD" },
      { label: "Rollout scope", value: "Pilot" },
    ],
    duration: "Illustrative",
    isIllustrative: true,
  },
  {
    id: "demand-inventory-bi",
    title: "Inventory Forecasting & Executive BI Portal",
    clientType: "Illustrative Scenario · Regional Retail Group",
    industry: "Retail & E-Commerce",
    solutionSlug: "predictive-analytics-forecasting",
    challenge:
      "Weekly replenishment relied on manually stitched spreadsheets across many SKUs, frequently causing both excess stock and missed sales on fast movers.",
    solution:
      "Unified historical sales and lead-time data into a clean web portal with weekly demand forecasts, reorder alerts, and executive variance briefings.",
    impact: [
      { label: "Stockouts (draft)", value: "TBD" },
      { label: "Reporting (draft)", value: "TBD" },
      { label: "Rollout scope", value: "Pilot" },
    ],
    duration: "Illustrative",
    isIllustrative: true,
  },
];

export const techEcosystem: TechEcosystemItem[] = [
  { name: "Next.js & React", group: "Web Platform" },
  { name: "TypeScript", group: "Language" },
  { name: "Tailwind CSS", group: "Design System" },
  { name: "Framer Motion", group: "Motion" },
  { name: "Zod", group: "Validation" },
  { name: "Python", group: "AI & Data" },
  { name: "PostgreSQL / SQL", group: "Storage" },
  { name: "REST & Webhooks", group: "Integration" },
  { name: "Docker & Linux", group: "Deployment" },
  { name: "GitHub Actions", group: "CI/CD" },
];
