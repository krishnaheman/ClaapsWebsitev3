import Link from "next/link";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";

const solutionLinks = [
  { label: "AI Calling / Voice Agents", href: "/ai-solutions/ai-calling-voice-agents" },
  { label: "AI Chatbots", href: "/ai-solutions/ai-chatbots-customer-support" },
  { label: "RAG Knowledge Search", href: "/ai-solutions/rag-enterprise-knowledge-search" },
  { label: "AI Workflow Automation", href: "/ai-solutions/ai-workflow-automation" },
  { label: "Predictive Analytics", href: "/ai-solutions/predictive-analytics-forecasting" },
];

const companyLinks = [
  { label: "Home", href: "/" },
  { label: "Capabilities", href: "/capabilities" },
  { label: "Industries", href: "/industries" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  const year = new Date().getFullYear();
  const email = process.env.NEXT_PUBLIC_COMPANY_EMAIL || "hello@claaps.example.com";

  return (
    <footer className="border-t border-line bg-brand-primary text-white">
      <div className="container-page pb-24 pt-14 sm:pb-20 sm:pt-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4 lg:col-span-2">
            <Link
              href="/"
              className="inline-block rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              aria-label="CLAAPS Technology & Services home"
            >
              <BrandLogo variant="light" size="footer" />
            </Link>
            <p className="max-w-md text-sm leading-relaxed text-white/75">
              CLAAPS Technology &amp; Services builds practical AI solutions,
              workflow automation, enterprise search, and modern web platforms
              for measurable business impact.
            </p>
            <div className="flex flex-wrap gap-5 pt-2 text-sm text-white/80">
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-white"
              >
                <Mail className="h-4 w-4 text-brand-accent" />
                {email}
              </a>
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-brand-accent" />
                India &bull; Global Delivery
              </span>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-white/60">
              AI Solutions
            </h3>
            <ul className="mt-4 space-y-2.5">
              {solutionLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/80 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-white/60">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/80 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-white transition-colors hover:text-brand-accent"
              >
                Request a Demo
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-6 text-xs text-white/60 sm:flex-row sm:items-center">
          <p>&copy; {year} CLAAPS Technology &amp; Services. All rights reserved.</p>
          <p>Zero paid APIs &bull; Draft/illustrative catalogue entries clearly labeled.</p>
        </div>
      </div>
    </footer>
  );
}
