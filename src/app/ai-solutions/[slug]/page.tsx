import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, Info } from "lucide-react";
import { getSolutionBySlug, solutions } from "@/content/solutions";
import { Badge } from "@/components/ui/Badge";
import { LinkButton } from "@/components/ui/Button";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { CtaBand } from "@/components/home/CtaBand";

interface SolutionDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return solutions.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: SolutionDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const solution = getSolutionBySlug(slug);
  if (!solution) return { title: "Solution Not Found" };

  return {
    title: solution.title,
    description: solution.summary,
  };
}

export default async function SolutionDetailPage({
  params,
}: SolutionDetailPageProps) {
  const { slug } = await params;
  const solution = getSolutionBySlug(slug);

  if (!solution) {
    notFound();
  }

  return (
    <>
      <section className="border-b border-line bg-white py-12 sm:py-16">
        <div className="container-page">
          <Link
            href="/ai-solutions"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-secondary transition-colors hover:text-brand-primary"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to AI Solutions
          </Link>

          {solution.isDraft ? (
            <div className="mt-6 flex items-start gap-2.5 rounded-control border border-amber-200 bg-amber-50/80 px-4 py-3 text-xs leading-relaxed text-amber-900 sm:text-sm">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
              <span>
                <strong>Draft / Illustrative entry:</strong> Metrics, timelines,
                and deliverables shown below are placeholder templates to be
                confirmed during scoping.
              </span>
            </div>
          ) : null}

          <div className="mt-8 grid items-start gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-primary text-white">
                  <DynamicIcon name={solution.iconName} className="h-6 w-6" />
                </span>
                <Badge tone="primary">{solution.category}</Badge>
                <Badge tone={solution.isDraft ? "neutral" : "accent"}>
                  {solution.status}
                </Badge>
              </div>

              <h1 className="text-3xl font-extrabold tracking-tight text-brand-primary sm:text-5xl">
                {solution.title}
              </h1>
              <p className="text-lg leading-relaxed text-ink-secondary">
                {solution.description}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <LinkButton href="/contact" variant="accent" size="lg">
                  Request a Demo
                  <ArrowRight className="h-4 w-4" />
                </LinkButton>
                <span className="inline-flex items-center gap-2 rounded-control border border-line bg-surface-muted px-4 py-2.5 text-sm font-medium text-ink-secondary">
                  <Clock className="h-4 w-4 text-brand-primary" />
                  Target rollout: {solution.timeline}
                </span>
              </div>
            </div>

            <aside className="rounded-card border border-line bg-surface-muted p-6 lg:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
                Illustrative Outcomes
              </p>
              <div className="mt-4 space-y-4">
                {solution.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-control border border-line bg-white p-4"
                  >
                    <p className="text-2xl font-extrabold text-brand-primary">
                      {metric.value}
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-ink-muted">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="bg-surface-muted py-14 sm:py-16">
        <div className="container-page space-y-8">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-card border border-line bg-white p-6 shadow-card sm:p-8">
              <h2 className="text-xl font-bold text-brand-primary">The Challenge</h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
                {solution.problem}
              </p>
            </div>
            <div className="rounded-card border border-line bg-white p-6 shadow-card sm:p-8">
              <h2 className="text-xl font-bold text-brand-primary">Our Approach</h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
                {solution.approach}
              </p>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-card border border-line bg-white p-6 shadow-card sm:p-8">
              <h2 className="text-xl font-bold text-brand-primary">
                Key Capabilities
              </h2>
              <ul className="mt-4 space-y-3">
                {solution.capabilities.map((cap) => (
                  <li
                    key={cap}
                    className="flex items-start gap-2.5 text-sm text-ink-secondary"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-card border border-line bg-white p-6 shadow-card sm:p-8">
              <h2 className="text-xl font-bold text-brand-primary">Deliverables</h2>
              <ul className="mt-4 space-y-3">
                {solution.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-ink-secondary"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-card border border-line bg-white p-6 sm:p-8">
            <h2 className="text-base font-bold text-brand-primary">
              Commonly Applied In
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {solution.industries.map((ind) => (
                <Badge key={ind} tone="neutral">
                  {ind}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
