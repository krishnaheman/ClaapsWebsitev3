export type SolutionCategory =
  | "AI Calling / Voice Agents"
  | "AI Chatbots"
  | "RAG & Enterprise Knowledge Search"
  | "AI Workflow Automation"
  | "Predictive Analytics";

export interface SolutionMetric {
  label: string;
  value: string;
}

export interface Solution {
  slug: string;
  title: string;
  shortTitle: string;
  category: SolutionCategory;
  summary: string;
  description: string;
  problem: string;
  approach: string;
  iconName:
    | "PhoneCall"
    | "Bot"
    | "SearchCheck"
    | "Workflow"
    | "TrendingUp"
    | "FileText";
  imageSrc: string;
  imageAlt: string;
  status: "Draft" | "Illustrative" | "Available" | "Popular";
  isDraft: boolean;
  industries: string[];
  capabilities: string[];
  deliverables: string[];
  metrics: SolutionMetric[];
  timeline: string;
}

export interface Capability {
  id: string;
  title: string;
  summary: string;
  iconName:
    | "BrainCircuit"
    | "Database"
    | "Cloud"
    | "Cpu"
    | "Lock"
    | "GitBranch";
  bentoSpan?: "wide" | "tall" | "default";
  highlights: string[];
  technologies: string[];
  isDraft?: boolean;
}

export interface IndustryProfile {
  id: string;
  name: string;
  summary: string;
  iconName:
    | "Landmark"
    | "Factory"
    | "HeartPulse"
    | "ShoppingBag"
    | "Truck"
    | "Building2";
  challenges: string[];
  outcomes: string[];
  recommendedSlugs: string[];
  isDraft?: boolean;
}

export interface CaseStudy {
  id: string;
  title: string;
  clientType: string;
  industry: string;
  solutionSlug: string;
  challenge: string;
  solution: string;
  impact: SolutionMetric[];
  duration: string;
  isIllustrative: boolean;
}

export type ChatbotFaqCategory =
  | "AI Solutions"
  | "Voice Agents"
  | "RAG & Knowledge Search"
  | "Workflow Automation"
  | "Demo Requests"
  | "Security & Privacy";

export interface ChatbotFaqItem {
  id: string;
  question: string;
  answer: string;
  category: ChatbotFaqCategory;
  relatedIds: string[];
  keywords: string[];
  followUpHref?: string;
  followUpLabel?: string;
}

export interface TechEcosystemItem {
  name: string;
  group: string;
}
