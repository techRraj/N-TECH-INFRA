import { useState } from "react";
import { BadgeCheck, Handshake, Globe2 } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { partnerLogos } from "./PartnerLogos";
import { cn } from "@/utils/cn";

export function PartnerMarquee() {
  const doubled = [...partnerLogos, ...partnerLogos];

  return (
    <section className="border-y border-slate-200 dark:border-slate-800 bg-surface-2/70 py-10 overflow-hidden">
      <div className="shell">
        <div className="flex flex-col items-center text-center">
          <span className="eyebrow-pill">
            <Handshake className="h-3.5 w-3.5" />
            Authorized Technology & Platform Ecosystem
          </span>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
            We build and integrate with industry-standard cloud, AI, payment, CRM, and DevOps platforms.
          </p>
        </div>

        {/* Continuous Marquee (pauses on hover / touch) */}
        <div className="marquee-wrapper relative mt-8 overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[color:var(--shell)] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[color:var(--shell)] to-transparent" />

          <div className="marquee-track flex gap-3">
            {doubled.map((item, i) => (
              <div
                key={`${item.name}-${i}`}
                className="logo-pill min-w-[210px] justify-start !px-4 !py-3"
              >
                {item.logo}
                <div className="text-left leading-tight">
                  <span className="block text-sm font-semibold text-slate-900 dark:text-white">
                    {item.name}
                  </span>
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {item.badge}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function PartnerDirectory() {
  const categories = ["All", "Cloud", "AI & Data", "Enterprise", "DevOps & Design"];
  const [active, setActive] = useState("All");

  const filtered = partnerLogos.filter((p) => {
    if (active === "All") return true;
    if (active === "Cloud") return /Cloud|Infrastructure|Edge|CDN|Frontend Cloud/i.test(p.category);
    if (active === "AI & Data") return /AI|Data|Database|LLM/i.test(p.category);
    if (active === "Enterprise") return /CRM|Payment|SMS|Collaboration/i.test(p.category);
    if (active === "DevOps & Design") return /Container|Orchestration|CI\/CD|Design/i.test(p.category);
    return true;
  });

  return (
    <section className="section">
      <div className="shell">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <span className="eyebrow-pill">
              <BadgeCheck className="h-3.5 w-3.5" />
              Collaborations & Verified Ecosystem
            </span>
            <h2 className="h2 mt-4 max-w-2xl">
              Trusted platforms we engineer with and integrate into your stack.
            </h2>
          </Reveal>
          <Reveal delay={0.06}>
            <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
              <Globe2 className="h-4 w-4 text-brand" />
              <span>Enterprise-grade integrations & standards</span>
            </div>
          </Reveal>
        </div>

        {/* Category Filter Buttons */}
        <div className="mt-8 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActive(cat)}
              className={cn(
                "rounded-full px-4 py-2 text-xs font-semibold transition-all",
                active === cat
                  ? "bg-brand text-white shadow-brand"
                  : "border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-brand/50"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Partner Logo Cards Grid */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((item, i) => (
            <Reveal key={item.name} delay={i * 0.03}>
              <div className="card-interactive flex items-center gap-4 !p-4">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-slate-100 dark:bg-slate-800">
                  {item.logo}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-slate-900 dark:text-white">
                    {item.name}
                  </p>
                  <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                    {item.category}
                  </p>
                  <span className="mt-1 inline-block rounded bg-brand/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-brand dark:text-blue-300">
                    {item.badge}
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}