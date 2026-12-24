import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { solutions } from "@/content/solutions";
import { Badge } from "@/components/ui/Badge";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LinkButton } from "@/components/ui/Button";

export function SolutionsPreview() {
  return (
    <section className="bg-[#F8FAFC] py-16 sm:py-20">
      <div className="container-page">
        <SectionHeading
          eyebrow="Featured AI Solutions"
          title="Modular accelerators across five core AI domains"
          description="Catalogue entries below are draft/illustrative templates you can tailor and replace as client engagements are approved."
          action={
            <LinkButton href="/ai-solutions" variant="secondary">
              View Full Catalogue
              <ArrowRight className="h-4 w-4" />
            </LinkButton>
          }
        />

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {solutions.map((solution) => (
            <Link
              key={solution.slug}
              href={`/ai-solutions/${solution.slug}`}
              className="group flex min-w-0 flex-col overflow-hidden rounded-xl border border-line bg-white shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-primary/30 hover:shadow-elevated"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-xl bg-surface-subtle">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={solution.imageSrc}
                  alt={solution.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  loading="lazy"
                />
                <div className="absolute right-3 top-3">
                  <Badge
                    tone={solution.isDraft ? "neutral" : "primary"}
                    className="bg-white/95 shadow-sm backdrop-blur-sm"
                  >
                    {solution.isDraft ? "Draft" : solution.status}
                  </Badge>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-primary/8 text-brand-primary transition-colors group-hover:bg-brand-primary group-hover:text-white">
                    <DynamicIcon name={solution.iconName} className="h-4 w-4" />
                  </span>
                  <span className="truncate text-xs font-semibold text-brand-accent/90">
                    {solution.category}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-bold text-brand-primary transition-colors group-hover:text-brand-accent">
                  {solution.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-secondary">
                  {solution.summary}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-line pt-4 text-xs font-medium text-ink-muted">
                  <span>{solution.timeline}</span>
                  <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-brand-primary transition-colors group-hover:text-brand-accent">
                    Details
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
