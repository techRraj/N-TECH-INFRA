import { Link } from "react-router-dom";
import type { LucideIcon } from "lucide-react";
import { ChevronRight } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";

interface PageBannerProps {
  eyebrow: string;
  title: string;
  description: string;
  icon?: LucideIcon;
  breadcrumb?: string;
  stats?: { label: string; value: string }[];
}

export function PageBanner({
  eyebrow,
  title,
  description,
  icon: Icon,
  breadcrumb,
  stats,
}: PageBannerProps) {
  return (
    <section className="relative overflow-hidden border-b border-[color:var(--line)] hero-mesh">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid opacity-60 mask-fade-b" />
      <div className="shell relative py-16 sm:py-20 lg:py-24">
        <Reveal>
          <nav className="mb-6 flex items-center gap-2 text-xs text-ink/60 dark:text-slate-400" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-brand transition-colors">Home</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-ink-900 dark:text-white font-medium">{breadcrumb || eyebrow}</span>
          </nav>

          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3">
                {Icon && (
                  <div className="icon-tile-lg">
                    <Icon className="h-6 w-6" />
                  </div>
                )}
                <span className="eyebrow-pill">{eyebrow}</span>
              </div>
              <h1 className="h1 mt-5">{title}</h1>
              <p className="lede mt-5 max-w-2xl">{description}</p>
            </div>

            {stats && stats.length > 0 && (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:min-w-[340px]">
                {stats.map((s) => (
                  <div key={s.label} className="rounded-xl border border-[color:var(--line)] bg-surface/80 p-3.5 backdrop-blur">
                    <p className="font-serif text-2xl text-ink-900 dark:text-white">{s.value}</p>
                    <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-ink/60 dark:text-slate-400">
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}