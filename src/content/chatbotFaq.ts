import type { ChatbotFaqItem } from "@/types/solution";

export const chatbotFaqs: ChatbotFaqItem[] = [
  {
    id: "ai-solutions-overview",
    question: "Which AI solutions does CLAAPS offer?",
    answer:
      "CLAAPS Technology & Services builds solutions across five core categories: AI Calling / Voice Agents, AI Chatbots, RAG & Enterprise Knowledge Search, AI Workflow Automation, and Predictive Analytics—tailored for measurable business outcomes.",
    category: "AI Solutions",
    relatedIds: ["voice-agents-overview", "rag-knowledge-search", "workflow-automation-overview"],
    keywords: ["solution", "ai", "offer", "service", "claaps", "what", "catalogue", "overview", "products"],
    followUpHref: "/ai-solutions",
    followUpLabel: "Explore AI Solutions",
  },
  {
    id: "ai-solutions-timeline",
    question: "How long does it take to deploy an AI solution?",
    answer:
      "We follow a 5-step delivery model (Discover → Design → Build → Integrate → Deploy & Improve). Most focused pilots take 3 to 6 weeks, with an inspectable prototype shared early in the build phase.",
    category: "AI Solutions",
    relatedIds: ["demo-request", "workflow-automation-overview", "ai-solutions-overview"],
    keywords: ["time", "timeline", "long", "weeks", "deploy", "duration", "schedule", "delivery", "launch"],
    followUpHref: "/capabilities",
    followUpLabel: "See our capabilities",
  },
  {
    id: "voice-agents-overview",
    question: "What can AI Calling / Voice Agents handle?",
    answer:
      "Our Voice Agents automate routine inbound and outbound calls such as appointment confirmations, FAQ handling, structured intake, and lead qualification—with live call summaries, CRM logging, and seamless escalation to human staff.",
    category: "Voice Agents",
    relatedIds: ["ai-solutions-overview", "security-privacy-data", "demo-request"],
    keywords: ["voice", "call", "calling", "phone", "inbound", "outbound", "appointment", "agent", "telephony"],
    followUpHref: "/ai-solutions/ai-calling-voice-agents",
    followUpLabel: "View Voice Agents",
  },
  {
    id: "rag-knowledge-search",
    question: "How does RAG & Enterprise Knowledge Search work?",
    answer:
      "RAG (Retrieval-Augmented Generation) indexes your approved SOPs, manuals, and internal documents so teams can ask questions in plain English and get accurate answers with inline source citations—while keeping strict access boundaries.",
    category: "RAG & Knowledge Search",
    relatedIds: ["security-privacy-data", "ai-solutions-overview", "demo-request"],
    keywords: ["rag", "knowledge", "search", "document", "sop", "manual", "citation", "internal", "retrieval", "pdf"],
    followUpHref: "/ai-solutions/rag-enterprise-knowledge-search",
    followUpLabel: "View RAG Knowledge Search",
  },
  {
    id: "workflow-automation-overview",
    question: "Which processes fit AI Workflow Automation best?",
    answer:
      "High-volume, rule-heavy processes work best: invoice and PO extraction, email/ticket triage, vendor onboarding, approval routing, and scheduled KPI reporting across email, CRMs, spreadsheets, and internal APIs.",
    category: "Workflow Automation",
    relatedIds: ["ai-solutions-timeline", "ai-solutions-overview", "demo-request"],
    keywords: ["workflow", "automation", "automate", "invoice", "ticket", "triage", "crm", "erp", "email", "document"],
    followUpHref: "/ai-solutions/ai-workflow-automation",
    followUpLabel: "View Workflow Automation",
  },
  {
    id: "demo-request",
    question: "How do I request a demo or scoped estimate?",
    answer:
      "Head to the Contact page and share a short overview of the workflow you want to improve. We will follow up to schedule a practical discovery session and outline a clear pilot scope.",
    category: "Demo Requests",
    relatedIds: ["ai-solutions-timeline", "security-privacy-data", "ai-solutions-overview"],
    keywords: ["demo", "request", "book", "call", "contact", "quote", "estimate", "price", "pricing", "cost", "talk", "hire"],
    followUpHref: "/contact",
    followUpLabel: "Request a Demo",
  },
  {
    id: "security-privacy-data",
    question: "How does CLAAPS protect data security and privacy?",
    answer:
      "We apply defense-in-depth defaults: server-side Zod validation, HTTP security headers, PII redaction patterns, role-scoped access boundaries, zero hardcoded secrets, and full client ownership of source code and schemas.",
    category: "Security & Privacy",
    relatedIds: ["rag-knowledge-search", "voice-agents-overview", "demo-request"],
    keywords: ["security", "privacy", "data", "safe", "pii", "gdpr", "compliance", "confidential", "lock-in", "secret", "redact"],
    followUpHref: "/about",
    followUpLabel: "Read our engineering principles",
  },
];

export const chatbotSuggestedIds = [
  "ai-solutions-overview",
  "voice-agents-overview",
  "rag-knowledge-search",
  "workflow-automation-overview",
  "demo-request",
  "security-privacy-data",
];

export const chatbotGreeting =
  "Hi! I’m the CLAAPS Assistant. Type to search related questions or click a suggestion below. (Local FAQ mode — zero paid API calls, PII masked automatically.)";

export function getSuggestedFaqs(): ChatbotFaqItem[] {
  return chatbotSuggestedIds
    .map((id) => chatbotFaqs.find((item) => item.id === id))
    .filter((item): item is ChatbotFaqItem => Boolean(item));
}

export function getRelatedFaqsByIds(ids: string[]): ChatbotFaqItem[] {
  return ids
    .map((id) => chatbotFaqs.find((item) => item.id === id))
    .filter((item): item is ChatbotFaqItem => Boolean(item));
}

export function filterRelatedFaqs(query: string, limit = 5): ChatbotFaqItem[] {
  const q = query.trim().toLowerCase();
  if (!q) return getSuggestedFaqs().slice(0, limit);

  const tokens = q.split(/\s+/).filter(Boolean);

  return chatbotFaqs
    .map((item) => {
      const haystack = [
        item.question,
        item.category,
        item.answer,
        ...item.keywords,
      ]
        .join(" ")
        .toLowerCase();

      let score = 0;
      if (item.question.toLowerCase().includes(q)) score += 6;
      if (item.category.toLowerCase().includes(q)) score += 4;
      for (const token of tokens) {
        if (item.question.toLowerCase().includes(token)) score += 3;
        if (item.keywords.some((kw) => kw.includes(token))) score += 2;
        if (haystack.includes(token)) score += 1;
      }
      return { item, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((entry) => entry.item);
}

export function matchChatbotReply(input: string): ChatbotFaqItem | null {
  const normalized = input.toLowerCase().trim();
  if (!normalized) return null;

  const exact = chatbotFaqs.find(
    (item) => item.question.toLowerCase() === normalized
  );
  if (exact) return exact;

  let bestItem: ChatbotFaqItem | null = null;
  let bestScore = 0;

  for (const item of chatbotFaqs) {
    let score = 0;
    for (const kw of item.keywords) {
      if (normalized.includes(kw)) {
        score += kw.length >= 5 ? 3 : 2;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestItem = item;
    }
  }

  return bestScore > 0 ? bestItem : null;
}
