import { Link } from "react-router-dom";
import { ArrowRight, Building2, Compass, Eye, ShieldCheck, Sparkles } from "lucide-react";
import { Seo } from "@/components/common/Seo";
import { Reveal } from "@/components/animations/Reveal";
import { PageBanner } from "@/components/common/PageBanner";
import { TechTrustStrip } from "@/components/common/TechLogos";

const values = [
  { title: "Clarity", body: "Clear communication and written scope on every engagement.", icon: Compass },
  { title: "Quality", body: "Engineering practices that hold up long after launch.", icon: ShieldCheck },
  { title: "Reliability", body: "Systems and teams that behave predictably.", icon: Building2 },
  { title: "Partnership", body: "Direct access to the people doing the work.", icon: Sparkles },
  { title: "Pragmatism", body: "Choose the simplest solution that solves the problem.", icon: Eye },
  { title: "Security", body: "Treat security and privacy as defaults.", icon: ShieldCheck },
];

export default function About() {
  return (
    <>
      <Seo
        title="About — N TECH INFRA"
        description="N TECH INFRA is an IT services and technology solutions company led by CEO Ranjana Vishvakrama and Co-Founder Kavita Mandloi."
        path="/about"
      />

      <PageBanner
        eyebrow="About Us"
        breadcrumb="About Us"
        icon={Building2}
        title="A technology partner focused on clarity and delivery."
        description="N TECH INFRA delivers modern technology services, intelligent digital solutions, and reliable software engineering to help businesses move forward."
        stats={[
          { label: "Leadership", value: "CEO & Co-Founder" },
          { label: "Core Services", value: "26" },
          { label: "Approach", value: "Clarity-First" },
        ]}
      />

      <section className="section">
        <div className="shell grid gap-6 md:grid-cols-2">
          <Reveal>
            <div className="card-glow h-full">
              <div className="icon-tile">
                <Compass className="h-5 w-5" />
              </div>
              <p className="eyebrow mt-4">Mission</p>
              <h2 className="h3 mt-2">Build dependable technology that earns trust.</h2>
              <p className="mt-3 text-ink/80 dark:text-slate-300">
                Our mission is to help businesses adopt modern technology with confidence — through
                clear scoping, thoughtful engineering, and lasting support.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="card-glow h-full">
              <div className="icon-tile-cyan">
                <Eye className="h-5 w-5" />
              </div>
              <p className="eyebrow mt-4">Vision</p>
              <h2 className="h3 mt-2">A long-term partner, not a short-term vendor.</h2>
              <p className="mt-3 text-ink/80 dark:text-slate-300">
                We aim to be the technology partner businesses return to — for the quality of
                our work and the clarity of our communication.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <TechTrustStrip />

      <section className="section">
        <div className="shell">
          <Reveal>
            <span className="eyebrow-pill">Core Values</span>
            <h2 className="h2 mt-4">What we hold ourselves to.</h2>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.05}>
                <div className="card-interactive group h-full">
                  <div className="icon-tile">
                    <v.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-semibold text-ink-900 dark:text-white">{v.title}</h3>
                  <p className="mt-2 text-sm text-ink/70 dark:text-slate-400">{v.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="shell">
          <Reveal>
            <div className="card flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="eyebrow">Leadership</p>
                <h2 className="h3 mt-2">Ranjana Vishvakrama, CEO · Kavita Mandloi, Co-Founder</h2>
              </div>
              <Link to="/leadership" className="btn-primary">
                Leadership page <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}