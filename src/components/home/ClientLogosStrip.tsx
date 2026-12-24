import fs from "node:fs";
import path from "node:path";
import {
  Activity,
  BookOpen,
  Building2,
  Cpu,
  Film,
  FlaskConical,
  Handshake,
  Layers,
  Radio,
  Shield,
  ShoppingCart,
  Zap,
  type LucideIcon,
} from "lucide-react";

/**
 * CLIENT LOGOS STRIP (SEAMLESS MARQUEE)
 * Checks /public/images/clients/<slug>.(svg|png|webp) on the server at render/build time.
 * Add ONLY team-leader-approved official logo files before launch.
 * Do NOT scrape or hotlink external trademarked logos.
 * Missing files fall back cleanly to the placeholder emblem tile below (zero 404s).
 */
interface ClientEntry {
  slug: string;
  name: string;
  accent: string;
  icon: LucideIcon;
}

const CLIENT_COMPANIES: ClientEntry[] = [
  { slug: "agilent-technologies", name: "Agilent Technologies", accent: "bg-sky-100 text-sky-800", icon: Activity },
  { slug: "keysight-technologies", name: "Keysight Technologies", accent: "bg-rose-100 text-rose-800", icon: Radio },
  { slug: "globalfoundries", name: "GlobalFoundries", accent: "bg-amber-100 text-amber-800", icon: Cpu },
  { slug: "cno-financial-group", name: "CNO Financial Group", accent: "bg-indigo-100 text-indigo-800", icon: Shield },
  { slug: "smiths-medical", name: "Smiths Medical", accent: "bg-cyan-100 text-cyan-800", icon: Layers },
  { slug: "biogen", name: "Biogen", accent: "bg-emerald-100 text-emerald-800", icon: FlaskConical },
  { slug: "pearson", name: "Pearson", accent: "bg-violet-100 text-violet-800", icon: BookOpen },
  { slug: "acwa-power", name: "ACWA Power", accent: "bg-teal-100 text-teal-800", icon: Zap },
  { slug: "entertainment-partners", name: "Entertainment Partners", accent: "bg-slate-200 text-slate-800", icon: Film },
  { slug: "ocado", name: "Ocado", accent: "bg-fuchsia-100 text-fuchsia-800", icon: ShoppingCart },
  { slug: "crown-castle", name: "Crown Castle", accent: "bg-blue-100 text-blue-800", icon: Building2 },
  // Draft 12th slot — replace name & place approved logo at /public/images/clients/partner-company-12.(svg|png|webp)
  { slug: "partner-company-12", name: "Partner Company (Pending Approval)", accent: "bg-slate-100 text-slate-700", icon: Handshake },
];

const SUPPORTED_EXTENSIONS = [".svg", ".png", ".webp"] as const;

function resolveLocalLogoPath(slug: string): string | null {
  const clientsDir = path.join(process.cwd(), "public", "images", "clients");
  for (const ext of SUPPORTED_EXTENSIONS) {
    const filePath = path.join(clientsDir, `${slug}${ext}`);
    if (fs.existsSync(filePath)) {
      return `/images/clients/${slug}${ext}`;
    }
  }
  return null;
}

interface ResolvedClientEntry extends ClientEntry {
  logoSrc: string | null;
}

function LogoTile({ company }: { company: ResolvedClientEntry }) {
  const Icon = company.icon;

  return (
    <div className="flex min-h-[88px] w-[188px] shrink-0 items-center justify-center rounded-xl border border-slate-200/90 bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-primary/35 hover:shadow-card motion-reduce:w-full sm:min-h-[96px] sm:w-[216px] sm:p-5">
      {company.logoSrc ? (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src={company.logoSrc}
          alt={`${company.name} logo`}
          className="max-h-12 w-auto max-w-[85%] rounded-md object-contain transition-transform duration-200 hover:scale-[1.04] sm:max-h-14"
          loading="lazy"
        />
      ) : (
        <div className="flex w-full items-center gap-2.5">
          <span
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${company.accent}`}
          >
            <Icon className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="text-left text-[11px] font-bold leading-tight text-slate-600 sm:text-xs">
            {company.name}
          </span>
        </div>
      )}
    </div>
  );
}

export function ClientLogosStrip() {
  const items: ResolvedClientEntry[] = CLIENT_COMPANIES.map((company) => ({
    ...company,
    logoSrc: resolveLocalLogoPath(company.slug),
  }));

  return (
    <section
      className="border-y border-slate-200/80 bg-[#F1F4FB] py-12 sm:py-16"
      aria-labelledby="clients-strip-heading"
    >
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <p
            id="clients-strip-heading"
            className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-primary/80"
          >
            Companies &amp; Teams Worked With
          </p>
        </div>

        {/* Seamless marquee wrapper with edge fade masks & pause-on-hover */}
        <div className="claaps-marquee-wrapper group relative mt-8 overflow-hidden py-2">
          {/* Left & right fade masks matching #F1F4FB strip background */}
          <div
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#F1F4FB] to-transparent motion-reduce:hidden sm:w-20 lg:w-28"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#F1F4FB] to-transparent motion-reduce:hidden sm:w-20 lg:w-28"
            aria-hidden="true"
          />

          <div className="claaps-marquee-track group-hover:[animation-play-state:paused]">
            {/* Primary track (12 tiles) */}
            <div className="flex shrink-0 items-center gap-4 pr-4 motion-reduce:contents">
              {items.map((company) => (
                <LogoTile key={`primary-${company.slug}`} company={company} />
              ))}
            </div>

            {/* Duplicate track for seamless -50% loop (hidden for reduced motion & screen readers) */}
            <div
              className="flex shrink-0 items-center gap-4 pr-4 motion-reduce:hidden"
              aria-hidden="true"
            >
              {items.map((company) => (
                <LogoTile key={`dup-${company.slug}`} company={company} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
