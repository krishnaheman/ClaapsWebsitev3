import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { caseStudies, techEcosystem } from "@/content/capabilities";
import { Badge } from "@/components/ui/Badge";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LinkButton } from "@/components/ui/Button";

export function CaseStudiesAndTechSection() {
  return (
    <>
      <section className="border-t border-slate-200/80 bg-[#EEF2FF] py-16 sm:py-20">
        <div className="container-page">
          <SectionHeading
            eyebrow="Featured Case Studies"
            title="Illustrative delivery scenarios"
            description="Draft scenario templates showing how our solutions apply to real operations. Replace with approved client metrics before public launch."
            action={
              <LinkButton href="/case-studies" variant="secondary">
                All Case Studies
                <ArrowRight className="h-4 w-4" />
              </LinkButton>
            }
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {caseStudies.map((study) => (
              <article
                key={study.id}
                className="flex flex-col rounded-card border border-slate-200/90 bg-white p-6 shadow-card transition-colors hover:border-brand-primary/30"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge tone="primary">{study.industry}</Badge>
                  {study.isIllustrative ? (
                    <Badge tone="accent">Illustrative</Badge>
                  ) : null}
                </div>

                <h3 className="mt-4 text-lg font-bold text-brand-primary">
                  {study.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-ink-muted">
                  {study.clientType}
                </p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-secondary">
                  {study.challenge}
                </p>

                <div className="mt-5 grid grid-cols-3 gap-2 border-t border-line pt-4">
                  {study.impact.map((m) => (
                    <div key={m.label}>
                      <p className="text-base font-extrabold text-brand-primary">
                        {m.value}
                      </p>
                      <p className="text-[11px] leading-tight text-ink-muted">
                        {m.label}
                      </p>
                    </div>
                  ))}
                </div>

                <Link
                  href={`/ai-solutions/${study.solutionSlug}`}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-primary transition-colors hover:text-brand-accent"
                >
                  View related solution
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200/80 bg-[#F4F6FB] py-14 sm:py-16">
        <div className="container-page">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="section-eyebrow">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-accent" />
                Technology Ecosystem
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-brand-primary sm:text-3xl">
                Open, dependable tools—zero vendor lock-in
              </h2>
            </div>
            <p className="max-w-md text-sm text-ink-secondary">
              Every engagement favors mature, well-documented technologies your
              internal team can hire for and maintain confidently.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
            {techEcosystem.map((item) => (
              <div
                key={item.name}
                className="rounded-control border border-line bg-white px-4 py-3 text-center shadow-sm"
              >
                <p className="text-sm font-bold text-brand-primary">{item.name}</p>
                <p className="mt-0.5 text-[11px] font-medium text-ink-muted">
                  {item.group}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
