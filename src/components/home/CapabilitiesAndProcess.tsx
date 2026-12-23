import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { capabilities } from "@/content/capabilities";
import { Badge } from "@/components/ui/Badge";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { SectionHeading } from "@/components/ui/SectionHeading";

const deliverySteps = [
  {
    num: "01",
    title: "Discover",
    description:
      "Map workflows, interview stakeholders, and identify the highest-ROI automation or AI opportunity.",
  },
  {
    num: "02",
    title: "Design",
    description:
      "Define architecture, data boundaries, evaluation criteria, and human-in-the-loop checkpoints.",
  },
  {
    num: "03",
    title: "Build",
    description:
      "Ship clean, typed AI pipelines, APIs, and accessible interfaces in short inspectable sprints.",
  },
  {
    num: "04",
    title: "Integrate",
    description:
      "Connect seamlessly with your CRMs, ERPs, ticketing tools, and internal identity boundaries.",
  },
  {
    num: "05",
    title: "Deploy & Improve",
    description:
      "Launch with monitoring, runbooks, and ongoing accuracy reviews to compound business value.",
  },
];

export function CapabilitiesAndProcess() {
  return (
    <>
      <section className="border-y border-line bg-white py-16 sm:py-20">
        <div className="container-page">
          <SectionHeading
            eyebrow="Capabilities Bento Grid"
            title="Full-spectrum engineering behind every AI deployment"
            description="Practical AI depends on trustworthy data pipelines, resilient integrations, and clean web interfaces."
            action={
              <Link
                href="/capabilities"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-primary transition-colors hover:text-brand-accent"
              >
                Explore capabilities
                <ArrowRight className="h-4 w-4" />
              </Link>
            }
          />

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {capabilities.map((cap) => {
              const isWide = cap.bentoSpan === "wide";
              return (
                <article
                  key={cap.id}
                  className={`flex flex-col rounded-card border border-line bg-surface-muted/70 p-6 transition-colors hover:border-brand-primary/25 ${
                    isWide ? "md:col-span-2 bg-white shadow-card" : ""
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-white text-brand-accent shadow-sm">
                      <DynamicIcon name={cap.iconName} className="h-5 w-5" />
                    </span>
                    {cap.isDraft ? <Badge tone="neutral">Draft</Badge> : null}
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-brand-primary">
                    {cap.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {cap.summary}
                  </p>

                  {isWide ? (
                    <ul className="mt-4 grid gap-2 border-t border-line pt-4 sm:grid-cols-2">
                      {cap.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-start gap-2 text-xs text-ink-secondary"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-accent" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
                      {cap.technologies.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md bg-white px-2 py-0.5 text-[11px] font-medium text-ink-muted border border-line"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-surface-muted py-16 sm:py-20">
        <div className="container-page">
          <SectionHeading
            eyebrow="5-Step Delivery Timeline"
            title="Discover → Design → Build → Integrate → Deploy & Improve"
            description="A transparent, milestone-driven path from initial workflow assessment to measurable production outcomes."
            align="center"
          />

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {deliverySteps.map((step, idx) => (
              <div
                key={step.num}
                className="relative flex flex-col rounded-card border border-line bg-white p-5 shadow-card"
              >
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-extrabold tracking-tight text-brand-accent">
                    {step.num}
                  </span>
                  {idx < deliverySteps.length - 1 ? (
                    <ArrowRight
                      className="hidden h-4 w-4 text-ink-muted/60 lg:block"
                      aria-hidden="true"
                    />
                  ) : null}
                </div>
                <h3 className="mt-3 text-base font-bold text-brand-primary">
                  {step.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
