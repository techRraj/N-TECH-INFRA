import { Seo } from "@/components/common/Seo";

export default function Terms() {
  return (
    <>
      <Seo
        title="Terms & Conditions — N TECH INFRA"
        description="Terms of use for the N TECH INFRA website."
        path="/terms-and-conditions"
      />
      <section className="shell max-w-3xl py-16">
        <p className="eyebrow">Legal</p>
        <h1 className="h1 mt-3">Terms &amp; Conditions</h1>
        <div className="prose prose-slate mt-8 max-w-none dark:prose-invert">
          <p>
            By using this website, you agree to the terms below. If you do not agree,
            please do not use the site.
          </p>

          <h2>Use of the site</h2>
          <p>
            The content on this website is provided for general information about
            N TECH INFRA&apos;s services. It does not constitute a binding offer.
            Any engagement is governed by a separate written agreement.
          </p>

          <h2>Intellectual property</h2>
          <p>
            All content — text, design, and code — is the property of N TECH INFRA
            unless otherwise stated. You may not reproduce it without written permission.
          </p>

          <h2>Submissions</h2>
          <p>
            When you submit information through the contact form, quote request, or
            chatbot, you confirm the information is accurate and that you have the right
            to share it. How we handle that information is described in our{" "}
            <a href="/privacy-policy" className="text-brand hover:underline">Privacy Policy</a>.
          </p>

          <h2>Limitation of liability</h2>
          <p>
            This site is provided &quot;as is.&quot; N TECH INFRA makes no warranties
            regarding accuracy, availability, or fitness for a particular purpose.
          </p>

          <h2>Changes</h2>
          <p>
            We may update these terms from time to time. Continued use of the site
            after changes constitutes acceptance of the revised terms.
          </p>
        </div>
      </section>
    </>
  );
}