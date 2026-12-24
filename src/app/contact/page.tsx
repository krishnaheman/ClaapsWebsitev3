import type { Metadata } from "next";
import { Clock, Globe, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { solutions } from "@/content/solutions";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact CLAAPS Technology & Services to discuss AI solutions, workflow automation, or a focused discovery workshop.",
};

export default function ContactPage() {
  const email = process.env.NEXT_PUBLIC_COMPANY_EMAIL || "info@claaps.com";

  return (
    <>
      <section className="border-b border-line bg-white py-14 sm:py-18">
        <div className="container-page max-w-3xl space-y-4">
          <p className="section-eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-accent" />
            Contact Us
          </p>
          <h1 className="text-4xl font-extrabold tracking-tight text-brand-primary sm:text-5xl">
            Let&apos;s discuss your next workflow or AI initiative
          </h1>
          <p className="section-copy">
            Share a short overview of what you want to automate, modernize, or
            evaluate. We will respond with practical thoughts and next steps.
          </p>
        </div>
      </section>

      <section className="bg-surface-muted py-14 sm:py-18">
        <div className="container-page grid gap-8 lg:grid-cols-12">
          <div className="rounded-card border border-line bg-white p-6 shadow-card sm:p-8 lg:col-span-8">
            <ContactForm solutionTitles={solutions.map((s) => s.title)} />
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-card border border-line bg-white p-6 shadow-card">
              <h2 className="text-base font-bold text-brand-primary">
                Direct Information
              </h2>
              <ul className="mt-4 space-y-4 text-sm text-ink-secondary">
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent" />
                  <div>
                    <p className="font-semibold text-brand-primary">Email</p>
                    <a
                      href={`mailto:${email}`}
                      className="transition-colors hover:text-brand-accent"
                    >
                      {email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Globe className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent" />
                  <div>
                    <p className="font-semibold text-brand-primary">Website</p>
                    <a
                      href="https://www.claaps.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-brand-accent"
                    >
                      www.claaps.com
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent" />
                  <div>
                    <p className="font-semibold text-brand-primary">Location</p>
                    <p>24285 Katy Freeway, Suite #300-102, Katy, TX 77494</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent" />
                  <div>
                    <p className="font-semibold text-brand-primary">Phone</p>
                    {/* TODO: Replace with the approved primary phone number confirmed by the team leader */}
                    <p className="text-ink-muted">
                      TODO: Pending team leader confirmation
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent" />
                  <div>
                    <p className="font-semibold text-brand-primary">Response Time</p>
                    <p>Typically within 1 business day</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="rounded-card border border-brand-primary/15 bg-brand-primary p-6 text-white">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <ShieldCheck className="h-5 w-5 text-brand-accent" />
                Zero-Cost Architecture
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-white/80">
                This site runs entirely on local content and Next.js API routes
                with Zod validation—no paid third-party form SaaS required.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
