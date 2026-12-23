"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { useEffect, useState } from "react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { LinkButton } from "@/components/ui/Button";
import { MobileNav, type NavItem } from "@/components/layout/MobileNav";

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "AI Solutions", href: "/ai-solutions" },
  { label: "Capabilities", href: "/capabilities" },
  { label: "Industries", href: "/industries" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-200 ${
          scrolled
            ? "border-b border-line bg-white/95 shadow-sm backdrop-blur-md"
            : "border-b border-line/60 bg-white"
        }`}
      >
        <div className="container-page flex h-[var(--header-height)] items-center justify-between gap-4">
          <Link
            href="/"
            className="shrink-0 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
            aria-label="CLAAPS Technology & Services home"
          >
            <BrandLogo variant="dark" size="header" />
          </Link>

          <nav
            className="hidden items-center gap-0.5 xl:gap-1 lg:flex"
            aria-label="Primary navigation"
          >
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`whitespace-nowrap rounded-control px-2.5 py-2 text-sm font-medium transition-colors xl:px-3 ${
                    isActive
                      ? "bg-brand-primary/8 font-semibold text-brand-primary"
                      : "text-ink-secondary hover:bg-surface-muted hover:text-brand-primary"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden shrink-0 items-center gap-2 lg:flex">
            <LinkButton href="/contact" variant="accent" size="sm">
              Request a Demo
            </LinkButton>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="inline-flex items-center justify-center rounded-control border border-line p-2 text-brand-primary hover:bg-surface-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary lg:hidden"
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      <MobileNav
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        items={NAV_ITEMS}
      />
    </>
  );
}
