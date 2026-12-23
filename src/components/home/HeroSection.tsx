"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { LinkButton } from "@/components/ui/Button";

const highlights = [
  "Voice agents, chatbots, RAG search, automation & forecasting",
  "Human-in-the-loop guardrails with full source-code ownership",
  "Built on open, maintainable stacks with zero vendor lock-in",
];

const pillars = [
  {
    icon: Sparkles,
    title: "Applied AI",
    metric: "5 domains",
    detail: "Voice, chat, RAG, flows & BI",
  },
  {
    icon: Zap,
    title: "Rapid Delivery",
    metric: "5 steps",
    detail: "Discover to Deploy & Improve",
  },
  {
    icon: ShieldCheck,
    title: "Ownership",
    metric: "100%",
    detail: "Your code, schemas & data",
  },
];

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-b border-line bg-white">
      <div
        className="pointer-events-none absolute inset-0 bg-grid-subtle bg-grid-24 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand-primary/5 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-brand-accent/5 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-page relative py-16 sm:py-20 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6 lg:col-span-7"
          >
            <p className="inline-flex items-center gap-2 rounded-full border border-brand-primary/15 bg-brand-primary/5 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-brand-primary">
              <span className="h-2 w-2 rounded-full bg-brand-accent" />
              CLAAPS Technology &amp; Services
            </p>

            <h1 className="text-4xl font-extrabold tracking-tight text-brand-primary sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]">
              Practical AI.{" "}
              <span className="text-brand-accent">
                Built for real business impact.
              </span>
            </h1>

            <p className="max-w-2xl text-lg leading-relaxed text-ink-secondary">
              From AI calling agents and customer chatbots to enterprise RAG
              search, workflow automation, and predictive analytics—we deliver
              dependable systems tailored to how your team actually operates.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <LinkButton href="/ai-solutions" variant="primary" size="lg">
                Explore AI Solutions
                <ArrowRight className="h-4 w-4" />
              </LinkButton>
              <LinkButton href="/contact" variant="secondary" size="lg">
                Talk to Our Team
              </LinkButton>
            </div>

            <ul className="grid gap-2.5 pt-2">
              {highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-sm font-medium text-ink-secondary"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.45,
              delay: prefersReducedMotion ? 0 : 0.08,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="lg:col-span-5"
          >
            <div className="rounded-card border border-line bg-brand-primary p-6 text-white shadow-elevated sm:p-8">
              <div className="flex items-center justify-between gap-2 border-b border-white/15 pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/65">
                    Delivery Blueprint
                  </p>
                  <p className="mt-1 text-lg font-bold">From Idea to Production</p>
                </div>
                <span className="shrink-0 rounded-full bg-brand-accent px-2.5 py-1 text-xs font-semibold text-white">
                  Zero Lock-in
                </span>
              </div>

              <div className="mt-6 space-y-3.5">
                {pillars.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={pillar.title}
                      className="flex items-center justify-between rounded-control border border-white/12 bg-white/5 px-4 py-3.5"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-brand-accent">
                          <Icon className="h-5 w-5" />
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-white">{pillar.title}</p>
                          <p className="text-xs text-white/70">{pillar.detail}</p>
                        </div>
                      </div>
                      <p className="text-base font-extrabold text-white sm:text-lg">
                        {pillar.metric}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 rounded-control bg-white/10 px-4 py-3 text-xs leading-relaxed text-white/80">
                Every build ships with strict validation, security headers,
                accessible UI components, and complete handover documentation.
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
