"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  FileSearch,
  LayoutDashboard,
  Lock,
  MessageSquare,
  PhoneCall,
  SearchCheck,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Workflow,
} from "lucide-react";

const trustCapabilities = [
  {
    label: "Voice Agents",
    icon: PhoneCall,
    href: "/ai-solutions?category=AI+Calling+%2F+Voice+Agents",
  },
  {
    label: "AI Chatbots",
    icon: Bot,
    href: "/ai-solutions?category=AI+Chatbots",
  },
  {
    label: "RAG Knowledge Search",
    icon: SearchCheck,
    href: "/ai-solutions?category=RAG+%26+Enterprise+Knowledge+Search",
  },
  {
    label: "Workflow Automation",
    icon: Workflow,
    href: "/ai-solutions?category=AI+Workflow+Automation",
  },
  {
    label: "Predictive Analytics",
    icon: TrendingUp,
    href: "/ai-solutions?category=Predictive+Analytics",
  },
];

const sidebarItems = [
  { label: "Workspace", icon: LayoutDashboard, active: true },
  { label: "Voice Agents", icon: PhoneCall, active: false },
  { label: "RAG Search", icon: FileSearch, active: false },
  { label: "Workflows", icon: Workflow, active: false },
  { label: "Security", icon: Lock, active: false },
];

const workflowRows = [
  {
    name: "Inbound Call Triage",
    category: "Voice Agents",
    status: "Draft template",
  },
  {
    name: "Internal SOP Assistant",
    category: "RAG Search",
    status: "Citation-backed",
  },
  {
    name: "Invoice & PO Routing",
    category: "Automation",
    status: "Schema-checked",
  },
];

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-x-clip bg-[#F1F4FB] pb-14 sm:pb-18 lg:pb-20">
      {/* Full-width atmospheric CLAAPS deep navy/indigo gradient mesh */}
      <div className="relative overflow-hidden bg-[#0D0A3B] pb-24 pt-24 sm:pb-28 sm:pt-28 lg:pb-32 lg:pt-28 xl:pt-32">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(56, 48, 163, 0.78), transparent 65%), radial-gradient(ellipse 55% 45% at 85% 22%, rgba(230, 46, 45, 0.2), transparent 60%), radial-gradient(ellipse 65% 55% at 12% 78%, rgba(27, 20, 100, 0.9), transparent 65%), linear-gradient(180deg, #0D0A3B 0%, #1B1464 58%, #161052 100%)",
          }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.22) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            maskImage:
              "radial-gradient(ellipse 75% 65% at 50% 35%, black 20%, transparent 100%)",
          }}
          aria-hidden="true"
        />

        <div className="container-page relative z-10 flex flex-col items-center text-center">
          {/* Pill announcement badge */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.35 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-white backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-brand-accent" aria-hidden="true" />
              CLAAPS AI Solutions &middot; Enterprise-Ready
            </span>
          </motion.div>

          {/* Centered headline */}
          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.42,
              delay: prefersReducedMotion ? 0 : 0.05,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="mt-5 max-w-5xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl xl:text-[3.75rem] xl:leading-[1.06]"
          >
            Practical AI.{" "}
            <span className="text-white/90">Built for real business impact.</span>
          </motion.h1>

          {/* Centered short subheadline */}
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.42,
              delay: prefersReducedMotion ? 0 : 0.1,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="mt-5 max-w-3xl text-base leading-relaxed text-white/85 sm:text-lg"
          >
            Deploy AI calling agents, citation-backed knowledge search, smart
            chatbots, and automated workflows with full data ownership and zero
            unnecessary vendor lock-in.
          </motion.p>

          {/* Two centered CTAs */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.42,
              delay: prefersReducedMotion ? 0 : 0.15,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3.5"
          >
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-control bg-brand-accent px-6 py-3 text-base font-semibold text-white shadow-elevated transition-colors hover:bg-brand-accent-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Request a Demo
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/ai-solutions"
              className="inline-flex items-center justify-center gap-2 rounded-control border border-white/25 bg-white/10 px-6 py-3 text-base font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Explore AI Solutions
            </Link>
          </motion.div>

          {/* Standout clickable 5 core AI capability glass cards */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.45,
              delay: prefersReducedMotion ? 0 : 0.22,
            }}
            className="mt-12 w-full border-t border-white/15 pt-7"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/70">
              Core AI Capabilities &middot; Click to Explore
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
              {trustCapabilities.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="group inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E62E2D]/70 hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#E62E2D]/20 text-[#FF5A59] transition-colors group-hover:bg-[#E62E2D]/35">
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Wide overlapping product / UI preview card matching 1440px container */}
      <div className="container-page relative z-20 -mt-16 sm:-mt-20 lg:-mt-24">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.5,
            delay: prefersReducedMotion ? 0 : 0.24,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="w-full overflow-hidden rounded-2xl border border-line bg-white shadow-elevated ring-1 ring-brand-primary/5"
        >
          {/* Window chrome */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-surface-muted px-4 py-3 sm:px-6">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-brand-accent/80" aria-hidden="true" />
              <span className="h-2.5 w-2.5 rounded-full bg-slate-300" aria-hidden="true" />
              <span className="h-2.5 w-2.5 rounded-full bg-brand-primary/40" aria-hidden="true" />
              <span className="ml-2 text-xs font-semibold text-brand-primary sm:text-sm">
                CLAAPS AI Operations Console
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-2.5 py-0.5 text-[11px] font-medium text-ink-secondary">
                <ShieldCheck className="h-3.5 w-3.5 text-brand-accent" aria-hidden="true" />
                Illustrative UI Preview
              </span>
              <span className="hidden items-center gap-1.5 rounded-full bg-brand-primary/10 px-2.5 py-0.5 text-[11px] font-semibold text-brand-primary sm:inline-flex">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                Local Privacy Mode
              </span>
            </div>
          </div>

          {/* Dashboard body */}
          <div className="grid lg:grid-cols-12">
            {/* Sidebar */}
            <aside className="hidden border-r border-line bg-surface-muted/60 p-5 lg:col-span-3 lg:block xl:col-span-2">
              <p className="px-2.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                Solutions Suite
              </p>
              <nav className="mt-3 space-y-1" aria-label="Preview console navigation">
                {sidebarItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-semibold ${
                        item.active
                          ? "bg-brand-primary text-white shadow-sm"
                          : "text-ink-secondary"
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{item.label}</span>
                    </div>
                  );
                })}
              </nav>

              <div className="mt-6 rounded-xl border border-line bg-white p-3">
                <p className="text-[11px] font-bold text-brand-primary">
                  PII Redaction Guard
                </p>
                <p className="mt-1 text-[11px] leading-snug text-ink-muted">
                  Emails, phones, cards &amp; API keys masked locally before display.
                </p>
              </div>
            </aside>

            {/* Main workspace panel */}
            <div className="grid min-w-0 gap-5 p-4 sm:gap-6 sm:p-6 md:grid-cols-12 lg:col-span-9 xl:col-span-10">
              {/* Left: Workflow Blueprint Status */}
              <div className="min-w-0 space-y-4 md:col-span-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="text-sm font-bold text-brand-primary sm:text-base">
                      Active Solution Blueprints
                    </h2>
                    <p className="text-xs text-ink-muted">
                      Discover &rarr; Design &rarr; Build &rarr; Integrate &rarr; Deploy &amp; Improve
                    </p>
                  </div>
                  <span className="rounded-full bg-surface-subtle px-2.5 py-1 text-[11px] font-semibold text-ink-secondary">
                    Draft View
                  </span>
                </div>

                <div className="divide-y divide-line rounded-xl border border-line bg-white">
                  {workflowRows.map((row) => (
                    <div
                      key={row.name}
                      className="flex items-center justify-between gap-3 px-4 py-3.5"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-xs font-bold text-brand-primary sm:text-sm">
                          {row.name}
                        </p>
                        <p className="text-[11px] text-ink-muted">{row.category}</p>
                      </div>
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-brand-primary/8 px-2.5 py-1 text-[11px] font-semibold text-brand-primary">
                        <CheckCircle2 className="h-3 w-3 text-brand-accent" aria-hidden="true" />
                        {row.status}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="rounded-xl border border-line bg-surface-muted/70 p-3.5">
                    <p className="text-[11px] text-ink-muted">AI Domains</p>
                    <p className="mt-1 text-xl font-extrabold text-brand-primary">5</p>
                  </div>
                  <div className="rounded-xl border border-line bg-surface-muted/70 p-3.5">
                    <p className="text-[11px] text-ink-muted">Delivery Steps</p>
                    <p className="mt-1 text-xl font-extrabold text-brand-primary">5</p>
                  </div>
                  <div className="rounded-xl border border-line bg-surface-muted/70 p-3.5">
                    <p className="text-[11px] text-ink-muted">Code Ownership</p>
                    <p className="mt-1 text-xl font-extrabold text-brand-accent">100%</p>
                  </div>
                </div>
              </div>

              {/* Right: Embedded Chatbot Preview */}
              <div className="flex min-w-0 flex-col rounded-xl border border-line bg-surface-muted/60 p-4 sm:p-5 md:col-span-5">
                <div className="flex items-center gap-2.5 border-b border-line pb-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-primary text-white">
                    <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-bold text-brand-primary sm:text-sm">
                      CLAAPS Assistant
                    </p>
                    <p className="text-[10px] text-ink-muted">Local FAQ &middot; Zero paid APIs</p>
                  </div>
                </div>

                <div className="mt-3.5 flex-1 space-y-2.5 text-xs sm:text-sm">
                  <div className="ml-auto max-w-[90%] rounded-xl rounded-br-sm bg-brand-primary px-3.5 py-2.5 text-white">
                    Can you mask sensitive emails in chat?
                  </div>
                  <div className="max-w-[92%] rounded-xl rounded-bl-sm border border-line bg-white px-3.5 py-2.5 text-ink-secondary shadow-sm">
                    Yes &mdash; emails, phone numbers, card digits, and API keys are
                    redacted client-side before display.
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-line pt-3">
                  <span className="rounded-full border border-line-strong bg-white px-2.5 py-1 text-[11px] font-semibold text-brand-primary">
                    Voice Agents
                  </span>
                  <span className="rounded-full border border-line-strong bg-white px-2.5 py-1 text-[11px] font-semibold text-brand-primary">
                    RAG Search
                  </span>
                  <span className="rounded-full border border-line-strong bg-white px-2.5 py-1 text-[11px] font-semibold text-brand-accent">
                    Request Demo
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
