"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, useRef } from "react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { LinkButton } from "@/components/ui/Button";

export interface NavItem {
  label: string;
  href: string;
}

interface MobileNavProps {
  open: boolean;
  onClose: () => void;
  items: NavItem[];
}

export function MobileNav({ open, onClose, items }: MobileNavProps) {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    onClose();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    closeButtonRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <div
          id="mobile-navigation-drawer"
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-brand-primary-dark/45 backdrop-blur-sm"
            aria-hidden="true"
          />

          <motion.nav
            initial={prefersReducedMotion ? false : { x: "100%" }}
            animate={{ x: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { x: "100%" }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.24,
              ease: [0.16, 1, 0.3, 1],
            }}
            aria-label="Mobile primary navigation"
            className="fixed right-0 top-0 flex h-full w-full max-w-xs flex-col bg-white p-6 shadow-elevated"
          >
            <div className="flex items-center justify-between border-b border-line pb-5">
              <Link
                href="/"
                onClick={onClose}
                aria-label="CLAAPS Technology & Services home"
              >
                <BrandLogo variant="dark" size="header" />
              </Link>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                className="rounded-control p-2 text-ink-secondary hover:bg-surface-subtle hover:text-brand-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
                aria-label="Close navigation menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 flex flex-1 flex-col gap-1">
              {items.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`rounded-control px-3.5 py-3 text-base font-medium transition-colors ${
                      isActive
                        ? "bg-brand-primary/10 font-semibold text-brand-primary"
                        : "text-ink-secondary hover:bg-surface-muted hover:text-brand-primary"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>

            <div className="border-t border-line pt-5">
              <LinkButton href="/contact" variant="accent" size="lg" className="w-full">
                Request a Demo
              </LinkButton>
            </div>
          </motion.nav>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
