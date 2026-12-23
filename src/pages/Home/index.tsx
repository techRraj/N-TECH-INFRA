import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Layers,
  Terminal,
  Cpu,
  Globe2,
  Landmark,
  HeartPulse,
  ShoppingBag,
  Truck,
  Factory,
  Cloud,
  GraduationCap,
  Building2,
  Sparkles,
  
  Gauge,
} from "lucide-react";
import { Seo } from "@/components/common/Seo";
import { Reveal } from "@/components/animations/Reveal";
import { services } from "@/data/services";
import { techGroups } from "@/data/technologies";
import { getServiceIcon } from "@/components/common/ServiceIcons";
import { PartnerMarquee, PartnerDirectory } from "@/components/common/PartnerSection";
import { CarouselSlider } from "@/components/common/CarouselSlider";
import { blogPosts } from "@/data/blogPosts";
import { getCategoryIcon } from "@/components/blog/categoryIcons";
import { BlogCover } from "@/components/blog/BlogCover";
const process = [
  { step: "Discover", detail: "Workshops to map goals, constraints, and measurable success criteria." },
  { step: "Architect", detail: "System blueprint, UX flows, and phased delivery roadmap agreed up front." },
  { step: "Build", detail: "Short iterative cycles with reviewable increments and clear visibility." },
  { step: "Harden", detail: "Automated testing, security review, and performance tuning baked in." },
  { step: "Scale", detail: "Controlled rollout, observability, documentation, and ongoing support." },
];

const industries = [
  { name: "Finance & Banking", icon: Landmark, blurb: "Auditable, high-reliability platforms" },
  { name: "Healthcare", icon: HeartPulse, blurb: "Privacy-first digital systems" },
  { name: "Retail & E-Commerce", icon: ShoppingBag, blurb: "High-converting storefronts" },
  { name: "Logistics", icon: Truck, blurb: "Real-time tracking & operations" },
  { name: "Manufacturing", icon: Factory, blurb: "ERP, IoT & industrial telemetry" },
  { name: "SaaS & Tech", icon: Cloud, blurb: "Multi-tenant cloud products" },
  { name: "Education", icon: GraduationCap, blurb: "Scalable learning platforms" },
  { name: "Public Sector", icon: Building2, blurb: "Accessible citizen services" },
];

const showcaseSlides = [
  {
    tag: "Reference Architecture · Demonstration",
    title: "Enterprise RAG Knowledge Assistant",
    desc: "Retrieval-augmented assistant with semantic search, source citations, prompt-injection defense, and structured lead routing.",
    stack: ["React", "TypeScript", "Python", "Vector Search"],
    icon: Sparkles,
  },
  {
    tag: "Reference Architecture · Demonstration",
    title: "Multi-Tenant Cloud Operations Portal",
    desc: "Role-based enterprise dashboard with audit logging, billing hooks, real-time telemetry, and automated CI/CD delivery.",
    stack: ["Next.js", "Node.js", "PostgreSQL", "Docker"],
    icon: Layers,
  },
  {
    tag: "Reference Architecture · Demonstration",
    title: "Headless Commerce & Integration Layer",
    desc: "High-performance storefront connected to ERP, CRM, and payment gateways through resilient API adapters.",
    stack: ["React", "GraphQL", "Redis", "Kubernetes"],
    icon: Globe2,
  },
  {
    tag: "Reference Architecture · Demonstration",
    title: "Real-Time IoT Telemetry & Alerting Platform",
    desc: "Device management, MQTT ingestion, timeseries dashboards, and automated failure alerts for industrial operations.",
    stack: ["MQTT", "AWS IoT", "TimescaleDB", "React"],
    icon: Cpu,
  },
];

const faqs = [
  { q: "How do engagements usually start?", a: "A short discovery call to understand your goals, followed by a written scope, architecture blueprint, and phased delivery plan." },
  { q: "Do you work with existing codebases?", a: "Yes — we audit first and modernize incrementally rather than rewriting by default." },
  { q: "What technologies do you work with?", a: "Primarily React, TypeScript, Node.js, Python, Flutter, and AWS/Azure/GCP cloud infrastructure." },
  { q: "How do I get a quote?", a: "Use the Get Quote page — we respond with a scoped estimate after a short technical conversation." },
];

export default function Home() {
  const featured = services.slice(0, 6);

  return (
    <>
      <Seo
        title="N TECH INFRA — Engineering Digital Solutions for Tomorrow's Businesses"
        description="N TECH INFRA delivers modern technology services, intelligent digital solutions, and reliable software engineering to help businesses move forward."
      />

      {/* ================= HERO BANNER ================= */}
      <section className="relative overflow-hidden border-b border-slate-200 dark:border-slate-800 hero-mesh">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid opacity-60 mask-fade-b" />
        <div className="shell relative py-14 sm:py-20 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Column */}
            <div className="lg:col-span-7">
              <Reveal>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="eyebrow-pill">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand animate-pulse" />
                    IT Services & Technology Solutions
                  </span>
                  <span className="tag">Enterprise Software Engineering</span>
                </div>
              </Reveal>

              <Reveal delay={0.06}>
                <h1 className="h1 mt-6">
                  Engineering Digital Solutions for{" "}
                  <em className="text-brand not-italic font-serif italic">Tomorrow&apos;s</em>{" "}
                  Businesses.
                </h1>
              </Reveal>

              <Reveal delay={0.12}>
                <p className="lede mt-6 max-w-2xl">
                  N TECH INFRA delivers modern technology services, intelligent digital solutions,
                  and reliable software engineering to help businesses move forward.
                </p>
              </Reveal>

              <Reveal delay={0.18}>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Link to="/services" className="btn-primary">
                    Explore Our Services <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <Link to="/contact" className="btn-ghost">
                    Discuss Your Project <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </Reveal>

              <Reveal delay={0.24}>
                <div className="mt-9 grid max-w-lg grid-cols-3 gap-2 sm:gap-3 border-t border-slate-200 dark:border-slate-800 pt-6">
                  {[
                    { label: "Service Capabilities", value: "26+" },
                    { label: "Core Categories", value: "6" },
                    { label: "Technology Partners", value: "16+" },
                  ].map((item) => (
                    <div key={item.label}>
                      <p className="font-serif text-2xl font-medium text-slate-900 dark:text-white">
                        {item.value}
                      </p>
                      <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        {item.label}
                      </p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>

            {/* Right Column: Visual Architecture Card */}
            <div className="lg:col-span-5">
              <Reveal delay={0.15} y={20}>
                <div className="relative">
                  <div
                    aria-hidden
                    className="absolute -inset-4 -z-10 rounded-3xl bg-gradient-to-tr from-brand/25 via-cyan/15 to-transparent blur-2xl"
                  />
                  <div className="overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-lift text-slate-900 dark:text-white">
                    <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/70 px-4 py-3">
                      <div className="flex items-center gap-2">
                        <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                        <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                        <span className="ml-2 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                          n-tech-infra / delivery-blueprint.ts
                        </span>
                      </div>
                      <Terminal className="h-4 w-4 text-brand" />
                    </div>

                    <div className="space-y-4 p-5">
                      <div className="flex items-center justify-between rounded-xl border border-brand/25 bg-brand/5 p-3.5">
                        <div className="flex items-center gap-3">
                          <div className="icon-tile">
                            <Cpu className="h-5 w-5" />
                          </div>
                          <div>
                            <p className="text-sm font-bold text-slate-900 dark:text-white">
                              Production Architecture Ready
                            </p>
                            <p className="text-xs text-slate-600 dark:text-slate-400">
                              Modular · Type-safe · Cloud-native
                            </p>
                          </div>
                        </div>
                        <ShieldCheck className="h-5 w-5 text-emerald-500" />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-3">
                          <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-brand">
                            Frontend
                          </p>
                          <p className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                            React + TypeScript
                          </p>
                          <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                            SSR/SPA + Design System
                          </p>
                        </div>
                        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-3">
                          <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                            Intelligence
                          </p>
                          <p className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                            RAG + LLM APIs
                          </p>
                          <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                            Grounded + Evaluated
                          </p>
                        </div>
                      </div>

                      <div className="rounded-xl bg-slate-950 p-4 text-slate-200">
                        <div className="mb-2 flex items-center justify-between font-mono text-[11px] text-slate-400">
                          <span>system.pipeline</span>
                          <span className="text-emerald-400">● operational</span>
                        </div>
                        <pre className="overflow-x-auto font-mono text-[11.5px] leading-relaxed text-slate-200">
{`const delivery = await ntechInfra.engineer({
  architecture: "cloud-native",
  security: "zero-trust",
  testing: "automated-e2e",
  scale: "enterprise-grade"
});`}
                        </pre>
                      </div>

                      <div className="flex items-center justify-between border-t border-slate-200 dark:border-slate-800 pt-3 text-xs text-slate-600 dark:text-slate-300">
                        <span className="flex items-center gap-1.5">
                          <Gauge className="h-4 w-4 text-brand" /> Core Web Vitals Optimized
                        </span>
                        <span className="font-mono font-semibold text-brand">v2026.ready</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ================= PARTNER MARQUEE ================= */}
      <PartnerMarquee />

      {/* ================= COMPANY INTRO ================= */}
      <section className="section">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <Reveal>
              <span className="eyebrow-pill">About N TECH INFRA</span>
              <h2 className="h2 mt-4">
                A technology partner built around clarity and delivery.
              </h2>
              <p className="lede mt-4">
                We work with businesses that need dependable engineering — from early-stage
                products to enterprise platforms. Our focus is straightforward: understand
                the problem, design the right solution, and deliver it cleanly.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/about" className="btn-primary">
                  More About Us <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/leadership" className="btn-ghost">
                  Meet Leadership
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
            {[
              {
                icon: Layers,
                title: "Full-Lifecycle Engineering",
                desc: "Discovery, architecture, build, hardening, deployment, and ongoing support.",
              },
              {
                icon: ShieldCheck,
                title: "Security-First Delivery",
                desc: "Input validation, least-privilege integrations, and hardened defaults.",
              },
              {
                icon: Cpu,
                title: "Applied AI & Automation",
                desc: "RAG assistants, workflow automation, and evaluation-driven AI features.",
              },
              {
                icon: Globe2,
                title: "Scalable Cloud Systems",
                desc: "Infrastructure as code, CI/CD pipelines, and observable production systems.",
              },
            ].map((item, i) => (
              <Reveal key={item.title} delay={i * 0.06}>
                <div className="card-interactive group h-full">
                  <div className="icon-tile">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
                    {item.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CORE SERVICES ================= */}
      <section className="section section-alt">
        <div className="shell">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <Reveal>
              <span className="eyebrow-pill">Core Services</span>
              <h2 className="h2 mt-4 max-w-2xl">Services designed for real business outcomes.</h2>
            </Reveal>
            <Reveal delay={0.08}>
              <Link to="/services" className="btn-ghost">
                View all 26 services <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((s, i) => {
              const Icon = getServiceIcon(s.slug);
              return (
                <Reveal key={s.slug} delay={i * 0.05}>
                  <Link
                    to={`/services/${s.slug}`}
                    className="card-interactive group flex h-full flex-col"
                  >
                    <div className="flex items-start justify-between">
                      <div className="icon-tile">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="tag-brand">{s.category}</span>
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-white group-hover:text-brand transition-colors">
                      {s.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm text-slate-600 dark:text-slate-400">
                      {s.short}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
                      Explore service{" "}
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= WHY N TECH INFRA ================= */}
      <section className="section">
        <div className="shell grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Reveal>
              <span className="eyebrow-pill">Why N TECH INFRA</span>
              <h2 className="h2 mt-4">Engineering discipline, without the noise.</h2>
              <p className="lede mt-4">
                We avoid unnecessary complexity and focus on architecture and code that
                your team can actually maintain and grow.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  "Clear scope and written architecture before build begins.",
                  "Modern, maintainable codebases your team can own.",
                  "Security, accessibility, and performance treated as defaults.",
                  "Direct communication with the engineers doing the work.",
                ].map((point) => (
                  <div key={point} className="flex items-start gap-3">
                    <div className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand/15 text-brand">
                      <CheckCircle2 className="h-4 w-4" />
                    </div>
                    <p className="text-base font-medium text-slate-700 dark:text-slate-200">
                      {point}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={0.1}>
              <div className="card space-y-4">
                {[
                  { k: "Architecture Clarity", v: "Documented & Reviewable", pct: "95%" },
                  { k: "Automated Test Coverage", v: "Risk-Calibrated E2E", pct: "90%" },
                  { k: "Accessibility Standard", v: "WCAG 2.2 AA Target", pct: "100%" },
                  { k: "Cloud Observability", v: "Metrics, Logs & Alerts", pct: "94%" },
                ].map((row) => (
                  <div
                    key={row.k}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-4"
                  >
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-bold text-slate-900 dark:text-white">{row.k}</span>
                      <span className="font-mono text-xs font-bold text-brand">{row.pct}</span>
                    </div>
                    <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">{row.v}</p>
                    <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-brand to-cyan"
                        style={{ width: row.pct }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================= SHOWCASE SLIDER WITH PAGINATION ================= */}
      <section className="section section-alt">
        <div className="shell">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <Reveal>
              <span className="eyebrow-pill">Engineering Showcase · Slider</span>
              <h2 className="h2 mt-4 max-w-2xl">
                Reference architectures & capability demonstrations.
              </h2>
              <p className="mt-3 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
                Swipe or use pagination to explore reference builds demonstrating our engineering patterns.
              </p>
            </Reveal>
            <Link to="/portfolio" className="btn-ghost shrink-0">
              View portfolio <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10">
            <CarouselSlider autoPlayMs={5500}>
              {showcaseSlides.map((proj) => (
                <div
                  key={proj.title}
                 className="card-interactive grid gap-8 md:grid-cols-12 md:items-center !p-5 sm:!p-8"
                >
                  <div className="md:col-span-8">
                    <div className="flex flex-wrap items-center gap-3">
                      <div className="icon-tile">
                        <proj.icon className="h-5 w-5" />
                      </div>
                      <span className="tag">{proj.tag}</span>
                    </div>
                    <h3 className="h3 mt-4">{proj.title}</h3>
                    <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
                      {proj.desc}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {proj.stack.map((t) => (
                        <span key={t} className="tag-brand">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="md:col-span-4">
                    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-900 p-5 text-white">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-cyan-400">
                        System Highlights
                      </p>
                      <ul className="mt-3 space-y-2 text-sm text-slate-200">
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-emerald-400" /> High-availability design
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-emerald-400" /> Automated CI/CD & testing
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-emerald-400" /> Secure API integration layer
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </CarouselSlider>
          </div>
        </div>
      </section>

      {/* ================= INDUSTRIES ================= */}
      <section className="section">
        <div className="shell">
          <Reveal>
            <span className="eyebrow-pill">Industries Served</span>
            <h2 className="h2 mt-4 max-w-2xl">
              Experience across sectors where reliability matters.
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((ind, i) => (
              <Reveal key={ind.name} delay={i * 0.04}>
                <div className="card-interactive group h-full">
                  <div className="icon-tile">
                    <ind.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-slate-900 dark:text-white">
                    {ind.name}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{ind.blurb}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PARTNER DIRECTORY ================= */}
      <PartnerDirectory />

      {/* ================= WORKING PROCESS ================= */}
      <section className="section section-alt">
        <div className="shell">
          <Reveal>
            <span className="eyebrow-pill">Working Process</span>
            <h2 className="h2 mt-4 max-w-2xl">A predictable path from idea to launch.</h2>
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {process.map((p, i) => (
              <Reveal key={p.step} delay={i * 0.06}>
                <div className="card-interactive h-full">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand/15 font-mono text-xs font-bold text-brand">
                    0{i + 1}
                  </span>
                  <h3 className="mt-3 font-bold text-slate-900 dark:text-white">{p.step}</h3>
                  <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">{p.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= TECHNOLOGY SHOWCASE ================= */}
      <section className="section">
        <div className="shell">
          <Reveal>
            <span className="eyebrow-pill">Technology Capabilities</span>
            <h2 className="h2 mt-4 max-w-2xl">A pragmatic stack, chosen for each problem.</h2>
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {techGroups.slice(0, 8).map((g, i) => (
              <Reveal key={g.title} delay={i * 0.04}>
                <div className="card-interactive h-full">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-brand">
                    {g.title}
                  </p>
                  <ul className="mt-3 space-y-2">
                    {g.items.map((it) => (
                      <li key={it.name} className="flex items-center justify-between text-sm">
                        <span className="font-semibold text-slate-900 dark:text-white">
                          {it.name}
                        </span>
                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          {it.note}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= LEADERSHIP ================= */}
      <section className="section section-alt">
        <div className="shell">
          <Reveal>
            <span className="eyebrow-pill">Leadership</span>
            <h2 className="h2 mt-4 max-w-2xl">
              Guided by Ranjana Vishvakrama and Kavita Mandloi.
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {[
              {
                name: "RANJANA VISHVAKRAMA",
                role: "CEO",
                initials: "RV",
                bio: "Ranjana Vishvakrama leads N TECH INFRA as CEO, focusing on engineering quality, delivery rigor, and long-term client partnerships.",
              },
              {
                name: "KAVITA MANDLOI",
                role: "CO-FOUNDER",
                initials: "KM",
                bio: "Kavita Mandloi is Co-Founder of N TECH INFRA, contributing to company strategy, operational standards, and client engagement.",
              },
            ].map((leader, i) => (
              <Reveal key={leader.name} delay={i * 0.08}>
                <div className="card-interactive flex h-full flex-col gap-5 sm:flex-row sm:items-start">
                  <div className="grid h-20 w-20 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand to-cyan font-serif text-2xl font-medium text-white shadow-md">
                    {leader.initials}
                  </div>
                  <div>
                    <span className="tag-brand">{leader.role}</span>
                    <h3 className="mt-2 text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                      {leader.name}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                      {leader.bio}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-8">
            <Link to="/leadership" className="btn-ghost">
              View Leadership Page <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
{/* ================= LATEST BLOG ================= */}
<section className="section">
  <div className="shell">
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <Reveal>
        <span className="eyebrow-pill">Engineering Blog</span>
        <h2 className="h2 mt-4 max-w-2xl">Latest insights & technology guides.</h2>
        <p className="mt-3 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
          Deep dives on frontend, backend, AI, cloud, security, and enterprise architecture.
        </p>
      </Reveal>
      <Link to="/blog" className="btn-ghost shrink-0">
        View all articles <ArrowRight className="h-4 w-4" />
      </Link>
    </div>

    <div className="mt-10 grid gap-5 md:grid-cols-3">
      {blogPosts.slice(0, 3).map((post, i) => {
        const Icon = getCategoryIcon(post.category);
        return (
          <Reveal key={post.slug} delay={i * 0.06}>
            <Link
              to={`/blog/${post.slug}`}
              className="card-interactive group flex h-full flex-col overflow-hidden !p-0"
            >
              <BlogCover
                src={post.image}
                alt={post.imageAlt}
                category={post.category}
                className="border-b border-slate-200 dark:border-slate-800"
              />
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between">
                  <div className="icon-tile">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="tag-brand">{post.category}</span>
                </div>
                <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-white group-hover:text-brand transition-colors">
                  {post.title}
                </h3>
                <p className="mt-2 flex-1 text-sm text-slate-600 dark:text-slate-400">
                  {post.excerpt}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-slate-200 dark:border-slate-800 pt-3 text-xs text-slate-500 dark:text-slate-400">
                  <span>{post.readTime}</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-brand">
                    Read article <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          </Reveal>
        );
      })}
    </div>
  </div>
</section>
      {/* ================= FAQ ================= */}
      <section className="section">
        <div className="shell max-w-3xl">
          <Reveal>
            <span className="eyebrow-pill">Frequently Asked</span>
            <h2 className="h2 mt-4">Questions we often hear.</h2>
          </Reveal>
          <div className="mt-8 divide-y divide-slate-200 dark:divide-slate-800 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-soft">
            {faqs.map((f) => (
              <details key={f.q} className="group px-6 py-5">
                <summary className="flex cursor-pointer items-center justify-between text-base font-bold text-slate-900 dark:text-white">
                  {f.q}
                  <span className="text-brand text-lg transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CTA BANNER ================= */}
      <section className="pb-20">
        <div className="shell">
          <div className="relative overflow-hidden rounded-3xl bg-navy p-10 sm:p-14 text-white shadow-lift">
            <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid opacity-20" />
            <div
              aria-hidden
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand/30 blur-3xl"
            />
            <div className="relative flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-cyan-300">
                  Start a conversation
                </span>
                <h2 className="display mt-4 text-3xl sm:text-4xl lg:text-5xl text-white">
                  Have a project in mind?
                </h2>
                <p className="mt-3 text-sm sm:text-base text-slate-300">
                  Tell us what you&apos;re working on. We&apos;ll come back with a clear technical next step.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link to="/contact" className="btn bg-white text-slate-900 hover:bg-slate-100">
                  Contact us <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/get-quote"
                  className="btn border border-white/30 text-white hover:bg-white/10"
                >
                  Get a quote <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}