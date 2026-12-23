interface BrandLogoProps {
  variant?: "dark" | "light";
  size?: "header" | "footer";
  className?: string;
}

export function BrandLogo({
  variant = "dark",
  size = "header",
  className = "",
}: BrandLogoProps) {
  const heightClass = size === "footer" ? "h-10" : "h-9";

  return (
    <span
      className={`inline-flex shrink-0 items-center ${
        variant === "light" ? "rounded-lg bg-white px-3 py-1.5 shadow-sm" : ""
      } ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/claaps-logo.png"
        alt="CLAAPS Technology & Services"
        className={`${heightClass} w-auto max-w-none object-contain`}
      />
    </span>
  );
}
