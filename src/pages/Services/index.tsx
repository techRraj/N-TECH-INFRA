import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Layers } from "lucide-react";
import { Seo } from "@/components/common/Seo";
import { Reveal } from "@/components/animations/Reveal";
import { PageBanner } from "@/components/common/PageBanner";
import { services, servicesByCategory } from "@/data/services";
import { getServiceIcon } from "@/components/common/ServiceIcons";
import { cn } from "@/utils/cn";

export default function ServicesIndex() {
  const grouped = [...servicesByCategory().entries()];
  const [activeCat, setActiveCat] = useState<string>("All");
  const categories = ["All", ...grouped.map(([c]) => c)];

  const visibleServices =
    activeCat === "All" ? services : services.filter((s) => s.category === activeCat);

  return (
    <>
      <Seo
        title="Services — N TECH INFRA"
        description="Explore the full range of IT services offered by N TECH INFRA — from software development and AI to cloud, enterprise solutions, and consulting."
        path="/services"
      />

      <PageBanner
        eyebrow="Our Services"
        breadcrumb="Services"
        icon={Layers}
        title="Technology services built around real outcomes."
        description="Every engagement starts with understanding your problem. Explore our 26 specialized capabilities across 6 engineering categories."
        stats={[
          { label: "Services", value: "26" },
          { label: "Categories", value: "6" },
          { label: "Delivery", value: "End-to-End" },
        ]}
      />

      <section className="section-tight">
        <div className="shell">
          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCat(cat)}
                className={cn(
                  "rounded-full px-4 py-2 text-xs font-medium transition-all whitespace-nowrap",
                  activeCat === cat
                    ? "bg-brand text-white shadow-sm"
                    : "border border-[color:var(--line-strong)] bg-[color:var(--surface)] text-ink/80 hover:border-brand/40 dark:text-slate-300"
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleServices.map((s, i) => {
              const Icon = getServiceIcon(s.slug);
              return (
                <Reveal key={s.slug} delay={i * 0.03}>
                  <Link
                    to={`/services/${s.slug}`}
                    className="card-interactive group flex h-full flex-col"
                  >
                    <div className="flex items-start justify-between">
                      <div className="icon-tile">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="tag">{s.category}</span>
                    </div>
                    <h2 className="mt-4 text-lg font-semibold text-ink-900 dark:text-white group-hover:text-brand transition-colors">
                      {s.title}
                    </h2>
                    <p className="mt-2 flex-1 text-sm text-ink/70 dark:text-slate-400">
                      {s.short}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-brand">
                      Read more{" "}
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}