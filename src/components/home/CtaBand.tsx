import { ArrowRight } from "lucide-react";
import { LinkButton } from "@/components/ui/Button";

export function CtaBand() {
  return (
    <section className="border-t border-slate-200/80 bg-[#F1F4FB] py-16 sm:py-20">
      <div className="container-page">
        <div
          className="relative overflow-hidden rounded-card px-6 py-12 text-white shadow-elevated sm:px-12 sm:py-16"
          style={{
            background:
              "linear-gradient(125deg, #0D0A3B 0%, #1B1464 60%, #271E84 100%)",
          }}
        >
          <div
            className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-brand-accent/25 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/75">
                Start With Clarity
              </p>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Ready to put practical AI to work?
              </h2>
              <p className="text-base leading-relaxed text-white/80">
                Tell us which workflow, support queue, or data challenge matters
                most. We will respond with an honest assessment and clear next steps.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3.5">
              <LinkButton href="/contact" variant="accent" size="lg">
                Request a Demo
                <ArrowRight className="h-4 w-4" />
              </LinkButton>
              <LinkButton
                href="/ai-solutions"
                variant="secondary"
                size="lg"
                className="border-white/30 bg-white/10 text-white hover:border-white hover:bg-white/20"
              >
                Explore AI Solutions
              </LinkButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
