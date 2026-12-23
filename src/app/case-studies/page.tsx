import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, Info } from "lucide-react";
import { caseStudies } from "@/content/capabilities";
import { getSolutionBySlug } from "@/content/solutions";
import { Badge } from "@/components/ui/Badge";
import { CtaBand } from "@/components/home/CtaBand";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Illustrative delivery scenarios showing how CLAAPS Technology & Services applies AI Calling, Chatbots, RAG Search, Workflow Automation, and Predictive Analytics.",
};

export default function CaseStudiesPage() {
  return (
    <>
      <section className="border-b border-line bg-white py-14 sm:py-16">
        <div className="container-page max-w-3xl space-y-4">
          <p className="section-eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-accent" />
            Case Studies
          </p>
          <h1 className="text-4xl font-extrabold tracking-tight text-brand-primary sm:text-5xl">
            Focused implementations with measurable targets
          </h1>
          <p className="section-copy">
            Representative scenarios illustrating how structured automation,
            knowledge search, and forecasting translate into saved time and fewer
            operational errors.
          </p>
          <div className="flex items-start gap-2.5 rounded-control border border-amber-200 bg-amber-50/80 px-4 py-3 text-xs leading-relaxed text-amber-900 sm:text-sm">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
            <span>
              <strong>Illustrative / Draft Notice:</strong> Case studies below are
              sample scenarios demonstrating solution patterns. Replace with
              approved client references before public launch.
            </span>
          </div>
        </div>
      </section>

      <section className="bg-surface-muted py-14 sm:py-16">
        <div className="container-page space-y-6">
          {caseStudies.map((study) => {
            const linkedSolution = getSolutionBySlug(study.solutionSlug);

            return (
              <article
                key={study.id}
                className="rounded-card border border-line bg-white p-6 shadow-card sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge tone="primary">{study.industry}</Badge>
                    {study.isIllustrative ? (
                      <Badge tone="accent">Illustrative</Badge>
                    ) : null}
                    <span className="text-xs font-medium text-ink-muted">
                      {study.clientType}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-muted">
                    <Clock className="h-3.5 w-3.5 text-brand-accent" />
                    {study.duration}
                  </span>
                </div>

                <h2 className="mt-4 text-2xl font-bold text-brand-primary">
                  {study.title}
                </h2>

                <div className="mt-5 grid gap-6 lg:grid-cols-12">
                  <div className="space-y-4 lg:col-span-7">
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">
                        Challenge
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                        {study.challenge}
                      </p>
                    </div>
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">
                        Solution Pattern
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                        {study.solution}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col justify-between gap-4 rounded-control border border-line bg-surface-muted p-5 lg:col-span-5">
                    <div className="grid grid-cols-3 gap-3">
                      {study.impact.map((metric) => (
                        <div key={metric.label}>
                          <p className="text-xl font-extrabold text-brand-primary sm:text-2xl">
                            {metric.value}
                          </p>
                          <p className="mt-0.5 text-[11px] leading-tight text-ink-muted">
                            {metric.label}
                          </p>
                        </div>
                      ))}
                    </div>

                    {linkedSolution ? (
                      <Link
                        href={`/ai-solutions/${linkedSolution.slug}`}
                        className="inline-flex items-center gap-1.5 border-t border-line pt-3 text-sm font-semibold text-brand-primary transition-colors hover:text-brand-accent"
                      >
                        Related: {linkedSolution.title}
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    ) : null}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
