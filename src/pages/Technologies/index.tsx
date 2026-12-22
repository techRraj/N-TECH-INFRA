import { Cpu } from "lucide-react";
import { Seo } from "@/components/common/Seo";
import { Reveal } from "@/components/animations/Reveal";
import { PageBanner } from "@/components/common/PageBanner";
import { techGroups } from "@/data/technologies";
import { TechTrustStrip, trustTechLogos } from "@/components/common/TechLogos";

export default function Technologies() {
  return (
    <>
      <Seo
        title="Technologies — N TECH INFRA"
        description="The technology stack N TECH INFRA works with across frontend, backend, mobile, cloud, AI, databases, DevOps, and design."
        path="/technologies"
      />

      <PageBanner
        eyebrow="Technologies"
        breadcrumb="Technologies"
        icon={Cpu}
        title="A pragmatic stack, chosen for each problem."
        description="These are the technologies we currently work with. Selection depends on your constraints, team skills, and long-term maintenance."
        stats={[
          { label: "Categories", value: "8" },
          { label: "Core Stack", value: "20+" },
          { label: "Cloud", value: "Multi-Cloud" },
        ]}
      />

      <TechTrustStrip />

      <section className="section">
        <div className="shell">
          <Reveal>
            <span className="eyebrow-pill">Stack Overview</span>
            <h2 className="h2 mt-4">Technology capabilities by domain</h2>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {techGroups.map((g, i) => (
              <Reveal key={g.title} delay={i * 0.04}>
                <div className="card-interactive h-full">
                  <div className="flex items-center justify-between">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-brand">
                      {g.title}
                    </p>
                    <span className="tag">{g.items.length}</span>
                  </div>
                  <ul className="mt-4 space-y-3">
                    {g.items.map((it) => (
                      <li key={it.name} className="border-b border-[color:var(--line)] pb-2.5 last:border-0 last:pb-0">
                        <p className="text-sm font-semibold text-ink-900 dark:text-white">{it.name}</p>
                        <p className="text-xs text-ink/65 dark:text-slate-400">{it.note}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 rounded-2xl border border-[color:var(--line)] bg-[color:var(--surface)] p-6">
            <p className="eyebrow mb-4">Official Technology Ecosystem</p>
            <div className="flex flex-wrap gap-3">
              {trustTechLogos.map((l) => (
                <div key={l.name} className="logo-pill">
                  {l.logo}
                  <span>{l.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}