import { Seo } from "@/components/common/Seo";
import { services } from "@/data/services";

const general = [
  { q: "How do engagements usually start?", a: "A short discovery call, followed by a written scope and phased plan." },
  { q: "Do you work with existing codebases?", a: "Yes — we audit first and improve incrementally rather than rewriting by default." },
  { q: "How is pricing structured?", a: "Pricing is scoped per engagement. Use the Get Quote page for a tailored estimate." },
  { q: "How is my data handled?", a: "See the privacy policy. Leads are stored in a private Google Sheet owned by N TECH INFRA." },
];

export default function FAQ() {
  const serviceFaqs = services.flatMap((s) =>
    s.faqs.map((f) => ({ q: `${s.title}: ${f.q}`, a: f.a }))
  );

  return (
    <>
      <Seo title="FAQs — N TECH INFRA" description="Frequently asked questions." path="/faq" />
      <section className="shell max-w-3xl py-16">
        <p className="eyebrow">FAQ</p>
        <h1 className="h1 mt-3">Frequently asked questions</h1>
        <h2 className="h3 mt-12">General</h2>
        <div className="mt-4 divide-y divide-[color:var(--line)] rounded-2xl border border-[color:var(--line)] bg-white dark:bg-navy">
          {general.map((f) => (
            <details key={f.q} className="group px-5 py-4">
              <summary className="flex cursor-pointer items-center justify-between text-sm font-medium text-ink-900 dark:text-white">
                {f.q}
                <span className="text-brand group-open:rotate-45">+</span>
              </summary>
              <p className="mt-2 text-sm text-ink/70 dark:text-slate-400">{f.a}</p>
            </details>
          ))}
        </div>
        <h2 className="h3 mt-12">Service-specific</h2>
        <div className="mt-4 divide-y divide-[color:var(--line)] rounded-2xl border border-[color:var(--line)] bg-white dark:bg-navy">
          {serviceFaqs.map((f) => (
            <details key={f.q} className="group px-5 py-4">
              <summary className="flex cursor-pointer items-center justify-between text-sm font-medium text-ink-900 dark:text-white">
                {f.q}
                <span className="text-brand group-open:rotate-45">+</span>
              </summary>
              <p className="mt-2 text-sm text-ink/70 dark:text-slate-400">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}