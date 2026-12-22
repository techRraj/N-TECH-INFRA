import { Seo } from "@/components/common/Seo";
import { Reveal } from "@/components/animations/Reveal";

export default function Blog() {
  return (
    <>
      <Seo
        title="Blog — N TECH INFRA"
        description="Engineering notes and updates from N TECH INFRA."
        path="/blog"
      />
      <section className="shell pt-16 pb-10">
        <Reveal>
          <p className="eyebrow">Blog</p>
          <h1 className="h1 mt-3 max-w-3xl">Notes from the team.</h1>
          <p className="lede mt-4 max-w-2xl">
            We&apos;re preparing articles on engineering, AI, and delivery practices.
            New posts will appear here as they&apos;re published.
          </p>
        </Reveal>
      </section>
      <section className="border-t border-[color:var(--line)] py-14">
        <div className="shell">
          <div className="card text-center">
            <p className="eyebrow">Coming soon</p>
            <h2 className="h3 mt-2">First posts in preparation</h2>
            <p className="mt-2 text-ink/70 dark:text-slate-400">
              In the meantime, explore our{" "}
              <a href="/services" className="text-brand hover:underline">
                services
              </a>{" "}
              or{" "}
              <a href="/contact" className="text-brand hover:underline">
                get in touch
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}