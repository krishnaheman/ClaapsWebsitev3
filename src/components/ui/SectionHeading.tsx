import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  action?: ReactNode;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  action,
}: SectionHeadingProps) {
  const isCenter = align === "center";

  return (
    <div
      className={`flex flex-col gap-4 ${
        isCenter
          ? "mx-auto max-w-2xl items-center text-center"
          : "md:flex-row md:items-end md:justify-between"
      }`}
    >
      <div className={`space-y-3 ${isCenter ? "" : "max-w-2xl"}`}>
        {eyebrow ? (
          <p className={`section-eyebrow ${isCenter ? "justify-center" : ""}`}>
            <span className="h-1.5 w-1.5 rounded-full bg-brand-accent" />
            {eyebrow}
          </p>
        ) : null}
        <h2 className="section-heading">{title}</h2>
        {description ? <p className="section-copy">{description}</p> : null}
      </div>
      {action && !isCenter ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
