"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import type { Solution } from "@/types/solution";
import { Badge } from "@/components/ui/Badge";
import { DynamicIcon } from "@/components/ui/DynamicIcon";

interface SolutionsCatalogProps {
  solutions: Solution[];
  categories: string[];
}

export function SolutionsCatalog({ solutions, categories }: SolutionsCatalogProps) {
  const searchParams = useSearchParams();
  const initialCategoryParam = searchParams.get("category") ?? "All";
  const initialCategory = categories.includes(initialCategoryParam)
    ? initialCategoryParam
    : "All";

  const [selected, setSelected] = useState<string>(initialCategory);
  const [query, setQuery] = useState<string>("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return solutions.filter((item) => {
      const matchesCategory = selected === "All" || item.category === selected;
      if (!matchesCategory) return false;
      if (!q) return true;

      return (
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.industries.some((ind) => ind.toLowerCase().includes(q)) ||
        item.capabilities.some((cap) => cap.toLowerCase().includes(q))
      );
    });
  }, [solutions, selected, query]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 rounded-card border border-line bg-white p-4 shadow-sm sm:p-5">
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
            aria-hidden="true"
          />
          <label htmlFor="solution-search" className="sr-only">
            Search AI solutions
          </label>
          <input
            id="solution-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by solution, capability, category, or industry..."
            className="w-full rounded-control border border-line-strong bg-surface-muted py-2.5 pl-10 pr-10 text-sm text-ink placeholder:text-ink-muted transition-colors focus:border-brand-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-primary/15"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-ink-muted hover:bg-surface-subtle hover:text-brand-primary"
              aria-label="Clear search"
            >
              <X className="h-4 w-4" />
            </button>
          ) : null}
        </div>

        <div
          className="flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filter solutions by category"
        >
          {["All", ...categories].map((category) => {
            const isActive = selected === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelected(category)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                  isActive
                    ? "bg-brand-primary text-white shadow-sm"
                    : "border border-line-strong bg-white text-ink-secondary hover:border-brand-primary hover:text-brand-primary"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex items-center justify-between text-xs font-medium text-ink-muted">
        <p>
          Showing <span className="font-semibold text-brand-primary">{filtered.length}</span>{" "}
          of {solutions.length} solutions
        </p>
        <p>Entries marked Draft / Illustrative are template data.</p>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-card border border-line bg-white p-10 text-center">
          <p className="text-base font-bold text-brand-primary">
            No matching solutions found
          </p>
          <p className="mt-1.5 text-sm text-ink-secondary">
            Try clearing your search term or switching back to all categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelected("All");
            }}
            className="mt-4 rounded-control bg-brand-primary px-4 py-2 text-sm font-semibold text-white hover:bg-brand-primary-dark"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((solution) => (
            <Link
              key={solution.slug}
              href={`/ai-solutions/${solution.slug}`}
              className="group flex flex-col rounded-card border border-line bg-white p-6 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-primary/30 hover:shadow-elevated"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-primary/8 text-brand-primary transition-colors group-hover:bg-brand-primary group-hover:text-white">
                  <DynamicIcon name={solution.iconName} className="h-5 w-5" />
                </span>
                <Badge tone={solution.isDraft ? "neutral" : "primary"}>
                  {solution.status}
                </Badge>
              </div>

              <h2 className="mt-5 text-lg font-bold text-brand-primary transition-colors group-hover:text-brand-accent">
                {solution.title}
              </h2>
              <p className="mt-1 text-xs font-semibold text-brand-accent/90">
                {solution.category}
              </p>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-secondary">
                {solution.summary}
              </p>

              <div className="mt-5 grid grid-cols-2 gap-2 border-t border-line pt-4">
                {solution.metrics.slice(0, 2).map((metric) => (
                  <div key={metric.label}>
                    <p className="text-sm font-bold text-brand-primary">
                      {metric.value}
                    </p>
                    <p className="text-[11px] text-ink-muted">{metric.label}</p>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between text-xs font-semibold text-brand-primary transition-colors group-hover:text-brand-accent">
                <span>{solution.timeline} target</span>
                <span className="inline-flex items-center gap-1">
                  Explore
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
