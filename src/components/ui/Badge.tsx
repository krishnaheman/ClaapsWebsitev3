import type { ReactNode } from "react";

type BadgeTone = "primary" | "accent" | "neutral";

const toneClasses: Record<BadgeTone, string> = {
  primary: "bg-brand-primary/10 text-brand-primary border-brand-primary/15",
  accent: "bg-brand-accent-soft text-brand-accent border-brand-accent/20",
  neutral: "bg-surface-subtle text-ink-secondary border-line",
};

interface BadgeProps {
  tone?: BadgeTone;
  className?: string;
  children: ReactNode;
}

export function Badge({ tone = "neutral", className = "", children }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${toneClasses[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
