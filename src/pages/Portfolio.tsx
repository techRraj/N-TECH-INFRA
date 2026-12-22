import { Link } from "react-router-dom";
import { FolderKanban, Sparkles, Layers, Globe2, ArrowUpRight } from "lucide-react";
import { Seo } from "@/components/common/Seo";
import { Reveal } from "@/components/animations/Reveal";
import { PageBanner } from "@/components/common/PageBanner";

const demos = [
  {
    title: "Enterprise RAG Knowledge Assistant",
    tag: "Demonstration Architecture",
    desc: "Retrieval-augmented chatbot grounded in company documentation with source citations, prompt-injection defense, and lead capture.",
    stack: ["React", "TypeScript", "Python", "Vector Search", "OpenAI"],
    icon: Sparkles,
  },
  {
    title: "Multi-Tenant Cloud Operations Portal",
    tag: "Demonstration Architecture",
    desc: "Role-based enterprise dashboard with audit trails, billing hooks, observability, and automated CI/CD pipelines.",
    stack: ["Next.js", "Node.js", "PostgreSQL", "Docker", "Kubernetes"],
    icon: Layers,
  },
  {
    title: "Headless Commerce & Integration Layer",
    tag: "Demonstration Architecture",
    desc: "High-performance storefront connected to ERP, CRM, and payment providers through resilient API adapters.",
    stack: ["React", "GraphQL", "Redis", "AWS"],
    icon: Globe2,
  },
];

export default function Portfolio() {
  return (
    <>
      <Seo title="Portfolio — N TECH INFRA" description="Selected demonstration projects and reference architectures." path="/portfolio" />

      <PageBanner
        eyebrow="Portfolio"
        breadcrumb="Portfolio"
        icon={FolderKanban}
        title="Selected work & reference architectures."
        description="Verified client case studies will be published as approved. Below are clearly labeled reference architectures demonstrating our engineering patterns."
      />

      <section className="section">
        <div className="shell grid gap-6 lg:grid-cols-3">
          {demos.map((d, i) => (
            <Reveal key={d.title} delay={i * 0.07}>
              <article className="card-interactive flex h-full flex-col">
                <div className="flex items-center justify-between">
                  <div className="icon-tile">
                    <d.icon className="h-5 w-5" />
                  </div>
                  <span className="tag">{d.tag}</span>
                </div>
                <h2 className="mt-4 text-lg font-semibold text-ink-900 dark:text-white">{d.title}</h2>
                <p className="mt-2 flex-1 text-sm text-ink/70 dark:text-slate-400">{d.desc}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {d.stack.map((t) => (
                    <span key={t} className="tag-brand">{t}</span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="shell mt-12">
          <div className="card flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="eyebrow">Verified Case Studies</p>
              <h2 className="h3 mt-1">Have a project to discuss?</h2>
            </div>
            <Link to="/contact" className="btn-primary">
              Discuss your project <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}