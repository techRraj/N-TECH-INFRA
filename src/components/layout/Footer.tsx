import { Link } from "react-router-dom";
import { ArrowUp } from "lucide-react";

const columns = [
  {
    title: "Company",
    links: [
      { label: "About", to: "/about" },
      { label: "Leadership", to: "/leadership" },
      { label: "Careers", to: "/careers" },
      { label: "Contact", to: "/contact" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Web Development", to: "/services/web-development" },
      { label: "AI Solutions", to: "/services/ai-development" },
      { label: "Cloud Solutions", to: "/services/cloud-computing" },
      { label: "Mobile Applications", to: "/services/mobile-app-development" },
      { label: "IT Consulting", to: "/services/it-consulting" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Blog", to: "/blog" },
      { label: "FAQs", to: "/faq" },
      { label: "Privacy Policy", to: "/privacy-policy" },
      { label: "Terms", to: "/terms-and-conditions" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-24 border-t border-[color:var(--line)] bg-white dark:bg-navy">
      <div className="shell grid grid-cols-2 gap-8 py-12 sm:grid-cols-3 md:grid-cols-5 md:gap-10 md:py-14">
        <div className="col-span-2 sm:col-span-3 md:col-span-2">
          <div className="flex items-center gap-2 font-semibold text-ink-900 dark:text-white">
            <span className="grid h-8 w-8 place-items-center rounded-md bg-brand text-white font-mono text-xs">
              NT
            </span>
            N TECH INFRA
          </div>
          <p className="mt-3 max-w-xs text-sm text-ink/70 dark:text-slate-400">
            Modern technology services, intelligent digital solutions, and reliable
            software engineering.
          </p>
        </div>
        {columns.map((col) => (
          <div key={col.title}>
            <p className="mb-3 font-mono text-[11px] uppercase tracking-wider text-ink/60 dark:text-slate-400">
              {col.title}
            </p>
            <ul className="space-y-2">
              {col.links.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="text-sm text-ink/80 dark:text-slate-300 hover:text-brand"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-[color:var(--line)]">
        <div className="shell flex flex-col items-start gap-3 py-6 text-xs text-ink/60 dark:text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} N TECH INFRA. All rights reserved.</p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-1 hover:text-brand"
          >
            Back to top <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}