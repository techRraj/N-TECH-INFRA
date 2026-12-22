import { Link } from "react-router-dom";
import { Briefcase, ArrowRight } from "lucide-react";
import { Seo } from "@/components/common/Seo";
import { Reveal } from "@/components/animations/Reveal";
import { PageBanner } from "@/components/common/PageBanner";

export default function Careers() {
  return (
    <>
      <Seo title="Careers — N TECH INFRA" description="Careers at N TECH INFRA." path="/careers" />

      <PageBanner
        eyebrow="Careers"
        breadcrumb="Careers"
        icon={Briefcase}
        title="Join a team that values clarity and craft."
        description="We don't have verified open roles listed yet. If you'd like to be considered for future openings, reach out via the contact page with your background."
      />

      <section className="section">
        <div className="shell max-w-3xl">
          <div className="card text-center">
            <p className="eyebrow">General Career Enquiry</p>
            <h2 className="h3 mt-2">Interested in working with N TECH INFRA?</h2>
            <p className="mt-2 text-sm text-ink/70 dark:text-slate-400">
              Send us a message through the contact form describing your engineering or design background.
            </p>
            <Link to="/contact" className="btn-primary mt-6">
              Contact us <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}