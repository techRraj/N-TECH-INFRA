import { Seo } from "@/components/common/Seo";
export default function PrivacyPolicy() {
  return (
    <>
      <Seo title="Privacy Policy — N TECH INFRA" description="How N TECH INFRA handles data." path="/privacy-policy" />
      <section className="shell max-w-3xl py-16">
        <p className="eyebrow">Legal</p>
        <h1 className="h1 mt-3">Privacy Policy</h1>
        <div className="prose prose-slate mt-8 max-w-none dark:prose-invert">
          <p>This policy describes how N TECH INFRA handles personal information submitted through this website.</p>
          <h2>What we collect</h2>
          <p>When you submit a contact form, quote request, or chatbot enquiry, we collect the name, email address, optional phone number, optional company name, service interest, and the project description you provide. We also record the lead source and submission time.</p>
          <h2>How we use it</h2>
          <p>Submitted information is stored in a private Google Sheet owned by N TECH INFRA and is used to respond to your enquiry. We may send an internal email notification to our configured business email address, and may send an optional SMS summary to our team. We do not sell or share your information with third parties for marketing purposes.</p>
          <h2>Chatbot</h2>
          <p>The virtual assistant on this site sends your message and a short conversation history to a serverless endpoint that calls a hosted language model provider. The provider processes the message to generate a response. Do not include sensitive personal data in chatbot conversations.</p>
          <h2>Your rights</h2>
          <p>You may request access, correction, or deletion of your information by contacting us through the contact page.</p>
        </div>
      </section>
    </>
  );
}