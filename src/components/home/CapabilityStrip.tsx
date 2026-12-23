import Link from "next/link";
import { Bot, PhoneCall, SearchCheck, TrendingUp, Workflow } from "lucide-react";

const stripItems = [
  { label: "AI Calling / Voice Agents", icon: PhoneCall, href: "/ai-solutions?category=AI+Calling+%2F+Voice+Agents" },
  { label: "AI Chatbots", icon: Bot, href: "/ai-solutions?category=AI+Chatbots" },
  { label: "RAG Knowledge Search", icon: SearchCheck, href: "/ai-solutions?category=RAG+%26+Enterprise+Knowledge+Search" },
  { label: "AI Workflow Automation", icon: Workflow, href: "/ai-solutions?category=AI+Workflow+Automation" },
  { label: "Predictive Analytics", icon: TrendingUp, href: "/ai-solutions?category=Predictive+Analytics" },
];

export function CapabilityStrip() {
  return (
    <section
      className="border-b border-line bg-surface-muted/80 py-5"
      aria-label="Core AI solution categories"
    >
      <div className="container-page">
        <div className="flex flex-wrap items-center justify-center gap-2.5 lg:justify-between">
          {stripItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.label}
                href={item.href}
                className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-2 text-xs font-semibold text-brand-primary shadow-sm transition-colors hover:border-brand-primary hover:bg-brand-primary/5 sm:text-sm"
              >
                <Icon className="h-4 w-4 text-brand-accent" aria-hidden="true" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
