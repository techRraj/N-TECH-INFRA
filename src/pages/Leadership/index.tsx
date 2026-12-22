import { Users, Award, Compass } from "lucide-react";
import { Seo } from "@/components/common/Seo";
import { Reveal } from "@/components/animations/Reveal";
import { PageBanner } from "@/components/common/PageBanner";

const leaders = [
  {
    name: "RANJANA VISHVAKRAMA",
    role: "CEO",
    initials: "RV",
    bio: "Ranjana Vishvakrama leads N TECH INFRA as CEO, with a focus on engineering quality, architectural rigor, and long-term client relationships.",
  },
  {
    name: "KAVITA MANDLOI",
    role: "CO-FOUNDER",
    initials: "KM",
    bio: "Kavita Mandloi is Co-Founder of N TECH INFRA, contributing to the company's strategic direction, operational standards, and delivery governance.",
  },
];

export default function Leadership() {
  return (
    <>
      <Seo
        title="Leadership — N TECH INFRA"
        description="Meet the leadership of N TECH INFRA: CEO Ranjana Vishvakrama and Co-Founder Kavita Mandloi."
        path="/leadership"
      />

      <PageBanner
        eyebrow="Leadership"
        breadcrumb="Leadership"
        icon={Users}
        title="Leadership at N TECH INFRA"
        description="N TECH INFRA is led by CEO Ranjana Vishvakrama and Co-Founder Kavita Mandloi, with a shared focus on engineering quality and client outcomes."
      />

      <section className="section">
        <div className="shell grid gap-6 md:grid-cols-2">
          {leaders.map((l, i) => (
            <Reveal key={l.name} delay={i * 0.08}>
              <article className="card-interactive group flex h-full flex-col overflow-hidden">
                <div className="flex items-center gap-5">
                  <div className="grid h-24 w-24 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand to-cyan font-serif text-3xl text-white shadow-md">
                    {l.initials}
                  </div>
                  <div>
                    <span className="tag-brand">{l.role}</span>
                    <h2 className="mt-2 text-xl font-bold tracking-tight text-ink-900 dark:text-white">
                      {l.name}
                    </h2>
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-ink/60 dark:text-slate-400">
                      <Award className="h-3.5 w-3.5 text-brand" /> Executive Leadership
                    </p>
                  </div>
                </div>

                <p className="mt-6 flex-1 text-sm leading-relaxed text-ink/80 dark:text-slate-300">
                  {l.bio}
                </p>

                <div className="mt-6 flex items-center gap-2 rounded-xl border border-[color:var(--line)] bg-surface-2/60 p-3 text-xs text-ink/65 dark:text-slate-400">
                  <Compass className="h-4 w-4 shrink-0 text-brand" />
                  Portrait photography will be added once authorized assets are supplied. Initials monogram is used as a placeholder.
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}