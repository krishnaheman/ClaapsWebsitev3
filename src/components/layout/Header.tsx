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

  const isHome = pathname === "/";
  const isOverHero = isHome && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`${isHome ? "fixed left-0 right-0 top-0" : "sticky top-0"} z-40 transition-all duration-300 ${
          isOverHero
            ? "border-b border-white/10 bg-[#0D0A3B]/20 backdrop-blur-sm"
            : "border-b border-white/15 bg-[#0D0A3B]/75 shadow-lg backdrop-blur-md"
        }`}
      >
        <div className="container-page flex h-[var(--header-height)] items-center justify-between gap-4">
          <Link
            href="/"
            className="shrink-0 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            aria-label="CLAAPS Technology & Services home"
          >
            <BrandLogo variant="light" size="header" />
          </Link>

          <nav
            className="hidden min-w-0 items-center justify-center gap-0.5 lg:flex xl:gap-1"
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
                  className={`whitespace-nowrap rounded-control px-2 py-2 text-[13px] font-medium transition-colors xl:px-3 xl:text-sm ${
                    isActive
                      ? "bg-white/15 font-semibold text-white"
                      : "text-white/90 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden shrink-0 items-center gap-2 lg:flex">
            <LinkButton
              href="/contact"
              variant="accent"
              size="sm"
              className="whitespace-nowrap"
            >
              Request a Demo
            </LinkButton>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="inline-flex items-center justify-center rounded-control border border-white/25 bg-white/10 p-2 text-white transition-colors hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white lg:hidden"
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
