import { Link, useParams } from "react-router-dom";
import { ArrowRight, ArrowUpRight, CheckCircle2, Layers } from "lucide-react";
import { Seo } from "@/components/common/Seo";
import { Reveal } from "@/components/animations/Reveal";
import { PageBanner } from "@/components/common/PageBanner";
import { serviceBySlug, services } from "@/data/services";
import { getServiceIcon } from "@/components/common/ServiceIcons";
import NotFound from "@/pages/NotFound";

export default function ServiceDetail() {
  const { slug = "" } = useParams();
  const service = serviceBySlug(slug);
  if (!service) return <NotFound />;

  const Icon = getServiceIcon(service.slug);
  const related = service.related
    .map((r) => services.find((s) => s.slug === r))
    .filter(Boolean);

  return (
    <>
      <Seo
        title={`${service.title} — N TECH INFRA`}
        description={service.short}
        path={`/services/${service.slug}`}
      />

      <PageBanner
        eyebrow={service.category}
        breadcrumb={service.title}
        icon={Icon}
        title={service.title}
        description={service.overview}
      />

      <section className="py-14">
        <div className="shell">
          <div className="mb-10 flex flex-wrap gap-3">
            <Link to="/contact" className="btn-primary">
              Discuss this service <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link to="/get-quote" className="btn-ghost">
              Get a quote <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-10 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-14">
              <Reveal>
                <div className="card">
                  <p className="eyebrow">Business Problems</p>
                  <h2 className="h3 mt-2">What this solves</h2>
                  <ul className="mt-5 space-y-3">
                    {service.problems.map((p) => (
                      <li key={p} className="flex items-start gap-3 text-ink/85 dark:text-slate-300">
                        <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              <Reveal>
                <div>
                  <p className="eyebrow">Core Capabilities</p>
                  <h2 className="h3 mt-2">What we deliver</h2>
                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    {service.capabilities.map((c) => (
                      <div key={c} className="card-interactive flex items-start gap-3">
                        <div className="icon-tile !h-9 !w-9 !rounded-lg">
                          <CheckCircle2 className="h-4 w-4" />
                        </div>
                        <p className="pt-1.5 text-sm font-medium text-ink-900 dark:text-slate-200">
                          {c}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              <Reveal>
                <div className="card">
                  <p className="eyebrow">Development Approach</p>
                  <h2 className="h3 mt-2">How we work</h2>
                  <ol className="mt-6 space-y-5">
                    {service.approach.map((a, i) => (
                      <li key={a.step} className="flex gap-4">
                        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-brand/12 font-mono text-xs font-bold text-brand">
                          0{i + 1}
                        </span>
                        <div>
                          <p className="font-semibold text-ink-900 dark:text-white">{a.step}</p>
                          <p className="mt-1 text-sm text-ink/70 dark:text-slate-400">{a.detail}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              </Reveal>

              <Reveal>
                <div>
                  <p className="eyebrow">Benefits</p>
                  <h2 className="h3 mt-2">What you get</h2>
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {service.benefits.map((b) => (
                      <div key={b} className="flex items-start gap-3 rounded-xl border border-[color:var(--line)] bg-[color:var(--surface)] p-4">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                        <span className="text-sm text-ink/85 dark:text-slate-300">{b}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              <Reveal>
                <div>
                  <p className="eyebrow">FAQ</p>
                  <h2 className="h3 mt-2">Common questions</h2>
                  <div className="mt-5 divide-y divide-[color:var(--line)] rounded-2xl border border-[color:var(--line)] bg-[color:var(--surface)]">
                    {service.faqs.map((f) => (
                      <details key={f.q} className="group px-5 py-4">
                        <summary className="flex cursor-pointer items-center justify-between text-sm font-medium text-ink-900 dark:text-white">
                          {f.q}
                          <span className="text-brand text-lg group-open:rotate-45">+</span>
                        </summary>
                        <p className="mt-2 text-sm text-ink/70 dark:text-slate-400">{f.a}</p>
                      </details>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>

            <aside className="space-y-6">
              <Reveal>
                <div className="card">
                  <p className="eyebrow">Technologies</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {service.technologies.map((t) => (
                      <span key={t} className="tag-brand">{t}</span>
                    ))}
                  </div>
                </div>
              </Reveal>
              <Reveal delay={0.05}>
                <div className="card">
                  <p className="eyebrow">Industries</p>
                  <ul className="mt-3 space-y-2">
                    {service.industries.map((i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-ink/80 dark:text-slate-300">
                        <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
                        {i}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <div className="card">
                  <p className="eyebrow">Related Services</p>
                  <ul className="mt-3 space-y-2.5">
                    {related.map((r) => {
                      if (!r) return null;
                      const RIcon = getServiceIcon(r.slug);
                      return (
                        <li key={r.slug}>
                          <Link
                            to={`/services/${r.slug}`}
                            className="flex items-center gap-2.5 rounded-lg p-2 text-sm text-ink/85 dark:text-slate-300 hover:bg-brand/[0.06] hover:text-brand transition-colors"
                          >
                            <RIcon className="h-4 w-4 text-brand" />
                            {r.title}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </Reveal>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}