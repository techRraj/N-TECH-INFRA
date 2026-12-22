import { Link } from "react-router-dom";
import { Layers, ArrowUpRight } from "lucide-react";
import { Seo } from "@/components/common/Seo";
import { Reveal } from "@/components/animations/Reveal";
import { PageBanner } from "@/components/common/PageBanner";
import { services } from "@/data/services";
import { getServiceIcon } from "@/components/common/ServiceIcons";

const solutionThemes = [
  {
    title: "Digital Commerce",
    blurb: "Storefronts, marketplaces, and checkout experiences engineered for speed and conversion.",
    slugs: ["ecommerce-development", "web-development", "api-integration"],
  },
  {
    title: "Intelligent Operations",
    blurb: "AI-assisted workflows, analytics, and BI layers that surface real signals.",
    slugs: ["ai-automation", "data-analytics", "business-intelligence"],
  },
  {
    title: "Cloud & Platform Modernization",
    blurb: "Cloud migration, DevOps, and reliability engineering for scale.",
    slugs: ["cloud-computing", "devops", "digital-transformation"],
  },
  {
    title: "Customer Experience Systems",
    blurb: "CRM, portals, and support tooling connected to your core systems.",
    slugs: ["crm-solutions", "custom-software", "ui-ux-design"],
  },
];

export default function Solutions() {
  return (
    <>
      <Seo title="Solutions — N TECH INFRA" description="Business-focused solutions from N TECH INFRA." path="/solutions" />

      <PageBanner
        eyebrow="Solutions"
        breadcrumb="Solutions"
        icon={Layers}
        title="Solutions shaped around business problems."
        description="Combining our core service capabilities into cohesive architectures tailored to operational goals."
      />

      <section className="section">
        <div className="shell grid gap-6 md:grid-cols-2">
          {solutionThemes.map((t, i) => (
            <Reveal key={t.title} delay={i * 0.06}>
              <div className="card-interactive h-full">
                <span className="tag-brand">Solution Blueprint 0{i + 1}</span>
                <h2 className="h3 mt-3">{t.title}</h2>
                <p className="mt-2 text-ink/70 dark:text-slate-400">{t.blurb}</p>
                <ul className="mt-5 space-y-2 border-t border-[color:var(--line)] pt-4">
                  {t.slugs.map((slug) => {
                    const s = services.find((x) => x.slug === slug);
                    if (!s) return null;
                    const Icon = getServiceIcon(s.slug);
                    return (
                      <li key={slug}>
                        <Link
                          to={`/services/${slug}`}
                          className="flex items-center justify-between rounded-lg px-2.5 py-2 text-sm font-medium text-ink-900 dark:text-slate-200 hover:bg-brand/[0.06] hover:text-brand transition-colors"
                        >
                          <span className="flex items-center gap-2.5">
                            <Icon className="h-4 w-4 text-brand" />
                            {s.title}
                          </span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}