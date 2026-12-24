import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { capabilities } from "@/content/capabilities";
import { Badge } from "@/components/ui/Badge";
import { DynamicIcon } from "@/components/ui/DynamicIcon";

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
    <section className="relative overflow-hidden bg-[#140F4A] py-16 text-white sm:py-22">
      {/* Subtle architectural grid & radial brand glows */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 50% at 15% 15%, rgba(56, 48, 163, 0.45), transparent 65%), radial-gradient(ellipse 55% 45% at 88% 82%, rgba(230, 46, 45, 0.16), transparent 60%), linear-gradient(180deg, #140F4A 0%, #1B1464 55%, #110C3E 100%)",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.09]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.25) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
        aria-hidden="true"
      />

      <div className="container-page relative z-10 space-y-20">
        {/* Capabilities Bento Grid */}
        <div>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-3">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#FF6B6A]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF6B6A]" />
                Capabilities Bento Grid
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Full-spectrum engineering behind every AI deployment
              </h2>
              <p className="text-base leading-relaxed text-white/80 sm:text-lg">
                Practical AI depends on trustworthy data pipelines, resilient
                integrations, and clean web interfaces.
              </p>
            </div>
            <Link
              href="/capabilities"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-white transition-colors hover:text-[#FF6B6A]"
            >
              Explore capabilities
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {capabilities.map((cap) => {
              const isWide = cap.bentoSpan === "wide";
              return (
                <article
                  key={cap.id}
                  className={`flex min-w-0 flex-col rounded-card border border-white/15 bg-white/[0.06] p-5 backdrop-blur-sm transition-colors hover:border-[#E62E2D]/60 hover:bg-white/[0.1] sm:p-6 ${
                    isWide ? "md:col-span-2" : ""
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-[#FF6B6A]">
                      <DynamicIcon name={cap.iconName} className="h-5 w-5" />
                    </span>
                    {cap.isDraft ? (
                      <Badge
                        tone="neutral"
                        className="border-white/20 bg-white/10 text-white/90"
                      >
                        Draft
                      </Badge>
                    ) : null}
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-white">
                    {cap.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">
                    {cap.summary}
                  </p>

                  {isWide ? (
                    <ul className="mt-4 grid gap-2 border-t border-white/15 pt-4 sm:grid-cols-2">
                      {cap.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-start gap-2 text-xs text-white/85"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF6B6A]" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
                      {cap.technologies.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/15 bg-white/10 px-2 py-0.5 text-[11px] font-medium text-white/85"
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

        {/* 5-Step Delivery Timeline */}
        <div className="border-t border-white/15 pt-16">
          <div className="mx-auto max-w-2xl space-y-3 text-center">
            <p className="inline-flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#FF6B6A]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF6B6A]" />
              5-Step Delivery Timeline
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Discover &rarr; Design &rarr; Build &rarr; Integrate &rarr; Deploy &amp; Improve
            </h2>
            <p className="text-base leading-relaxed text-white/80 sm:text-lg">
              A transparent, milestone-driven path from initial workflow
              assessment to measurable production outcomes.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {deliverySteps.map((step, idx) => (
              <div
                key={step.num}
                className="flex flex-col rounded-card border border-white/15 bg-white/[0.06] p-5 backdrop-blur-sm transition-colors hover:border-[#E62E2D]/60"
              >
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-extrabold tracking-tight text-[#FF6B6A]">
                    {step.num}
                  </span>
                  {idx < deliverySteps.length - 1 ? (
                    <ArrowRight
                      className="hidden h-4 w-4 text-white/50 lg:block"
                      aria-hidden="true"
                    />
                  ) : null}
                </div>
                <h3 className="mt-3 text-base font-bold text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-white/75 sm:text-sm">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
