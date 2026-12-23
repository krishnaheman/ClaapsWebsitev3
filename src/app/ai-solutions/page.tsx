import type { Metadata } from "next";
import { Suspense } from "react";
import { getSolutionCategories, solutions } from "@/content/solutions";
import { SolutionsCatalog } from "@/components/solutions/SolutionsCatalog";
import { CtaBand } from "@/components/home/CtaBand";

export const metadata: Metadata = {
  title: "AI Solutions Catalogue",
  description:
    "Search and filter CLAAPS Technology & Services solutions across AI Calling / Voice Agents, AI Chatbots, RAG & Enterprise Knowledge Search, AI Workflow Automation, and Predictive Analytics.",
};

export default function AiSolutionsPage() {
  const categories = getSolutionCategories();

  return (
    <>
      <section className="border-b border-line bg-white py-14 sm:py-16">
        <div className="container-page">
          <div className="max-w-3xl space-y-4">
            <p className="section-eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-accent" />
              AI Solutions Catalogue
            </p>
            <h1 className="text-4xl font-extrabold tracking-tight text-brand-primary sm:text-5xl">
              Practical AI solutions built to fit your workflow
            </h1>
            <p className="section-copy">
              Browse and filter across our five core AI categories. Entries
              currently marked Draft or Illustrative are editable templates
              stored locally in TypeScript.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-surface-muted py-14 sm:py-16">
        <div className="container-page">
          <Suspense
            fallback={
              <div className="rounded-card border border-line bg-white p-8 text-sm text-ink-muted">
                Loading solutions catalogue...
              </div>
            }
          >
            <SolutionsCatalog solutions={solutions} categories={categories} />
          </Suspense>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
