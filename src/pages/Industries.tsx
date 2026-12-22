import { Globe2, Landmark, HeartPulse, ShoppingBag, Truck, Factory, Cloud, GraduationCap, Building2 } from "lucide-react";
import { Seo } from "@/components/common/Seo";
import { Reveal } from "@/components/animations/Reveal";
import { PageBanner } from "@/components/common/PageBanner";

const industries = [
  { name: "Finance", icon: Landmark, blurb: "Reliable, auditable systems for regulated workflows and reporting." },
  { name: "Healthcare", icon: HeartPulse, blurb: "Secure platforms and integrations that respect patient privacy." },
  { name: "Retail & E-Commerce", icon: ShoppingBag, blurb: "Fast storefronts, inventory sync, and conversion analytics." },
  { name: "Logistics", icon: Truck, blurb: "Custom software for tracking, routing, and field operations." },
  { name: "Manufacturing", icon: Factory, blurb: "ERP integration, IoT telemetry, and operational dashboards." },
  { name: "SaaS", icon: Cloud, blurb: "Multi-tenant products, billing infrastructure, and growth tooling." },
  { name: "Education", icon: GraduationCap, blurb: "Learning platforms, content systems, and institutional portals." },
  { name: "Public Sector", icon: Building2, blurb: "Accessible, dependable digital services and citizen portals." },
];

export default function Industries() {
  return (
    <>
      <Seo title="Industries — N TECH INFRA" description="Industries served by N TECH INFRA." path="/industries" />

      <PageBanner
        eyebrow="Industries"
        breadcrumb="Industries"
        icon={Globe2}
        title="Where our engineering is put to work."
        description="Sector-aware system design, compliance awareness, and practical domain integration."
      />

      <section className="section">
        <div className="shell grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((ind, i) => (
            <Reveal key={ind.name} delay={i * 0.04}>
              <div className="card-interactive group h-full">
                <div className="icon-tile">
                  <ind.icon className="h-5 w-5" />
                </div>
                <h2 className="mt-4 font-semibold text-ink-900 dark:text-white">{ind.name}</h2>
                <p className="mt-2 text-sm text-ink/70 dark:text-slate-400">{ind.blurb}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}