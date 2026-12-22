import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, AlertCircle, Mail, MessageSquare, ShieldCheck } from "lucide-react";
import { Seo } from "@/components/common/Seo";
import { PageBanner } from "@/components/common/PageBanner";
import { leadSchema, type LeadForm } from "@/utils/validators";
import { submitLead } from "@/integrations/contact/leadClient";
import { services } from "@/data/services";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<LeadForm>({
    resolver: zodResolver(leadSchema),
    defaultValues: { service: "", consent: true as unknown as true },
  });

  const onSubmit = async (data: LeadForm) => {
    setStatus("sending");
    setErrorMsg("");
    const res = await submitLead({
      fullName: data.fullName,
      email: data.email,
      phone: data.phone || undefined,
      company: data.company || undefined,
      service: data.service,
      description: data.description,
      budget: data.budget || undefined,
      timeline: data.timeline || undefined,
      source: "Contact Form",
      consent: true,
    });
    if (res.ok) {
      setStatus("ok");
      reset();
    } else {
      setStatus("error");
      setErrorMsg(res.error || "Submission failed");
    }
  };

  return (
    <>
      <Seo title="Contact — N TECH INFRA" description="Contact N TECH INFRA to discuss your project." path="/contact" />

      <PageBanner
        eyebrow="Contact Us"
        breadcrumb="Contact"
        icon={Mail}
        title="Let's Build Something Great Together"
        description="Tell us about your project. We'll respond with a clear next step and technical perspective."
      />

      <section className="section">
        <div className="shell grid gap-10 lg:grid-cols-12">
          {/* Info Sidebar */}
          <div className="lg:col-span-4 space-y-5">
            <div className="card">
              <div className="icon-tile">
                <MessageSquare className="h-5 w-5" />
              </div>
              <h2 className="mt-4 font-semibold text-ink-900 dark:text-white">Direct Enquiry</h2>
              <p className="mt-2 text-sm text-ink/70 dark:text-slate-400">
                Every enquiry is validated and routed directly to our team via secure serverless lead handling.
              </p>
            </div>

            <div className="card">
              <div className="icon-tile-cyan">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h2 className="mt-4 font-semibold text-ink-900 dark:text-white">Privacy & Consent</h2>
              <p className="mt-2 text-sm text-ink/70 dark:text-slate-400">
                Your details are stored in a private company Google Sheet and used solely to respond to your enquiry.
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-8">
            {status === "ok" ? (
              <div className="card text-center py-12">
                <CheckCircle2 className="mx-auto h-12 w-12 text-brand" />
                <h2 className="h3 mt-4">Thanks — your enquiry has been received.</h2>
                <p className="mt-2 text-ink/70 dark:text-slate-400">
                  Our team will be in touch shortly.
                </p>
                <button onClick={() => setStatus("idle")} className="btn-ghost mt-6">
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="card space-y-5" noValidate>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Full Name" error={errors.fullName?.message}>
                    <input {...register("fullName")} className="input" autoComplete="name" placeholder="Your full name" />
                  </Field>
                  <Field label="Email Address" error={errors.email?.message}>
                    <input {...register("email")} type="email" className="input" autoComplete="email" placeholder="name@company.com" />
                  </Field>
                  <Field label="Phone Number" error={errors.phone?.message}>
                    <input {...register("phone")} className="input" autoComplete="tel" placeholder="+1 ..." />
                  </Field>
                  <Field label="Company Name" error={errors.company?.message}>
                    <input {...register("company")} className="input" autoComplete="organization" placeholder="Company Ltd." />
                  </Field>
                </div>

                <Field label="Service Required" error={errors.service?.message}>
                  <select {...register("service")} className="input">
                    <option value="">Select a service</option>
                    {services.map((s) => (
                      <option key={s.slug} value={s.title}>{s.title}</option>
                    ))}
                    <option value="General enquiry">General enquiry</option>
                  </select>
                </Field>

                <Field label="Project Details" error={errors.description?.message}>
                  <textarea {...register("description")} rows={5} className="input" placeholder="Tell us about your goals, timeline, and technical requirements..." />
                </Field>

                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Budget (optional)" error={errors.budget?.message}>
                    <input {...register("budget")} className="input" placeholder="e.g. $10k - $25k" />
                  </Field>
                  <Field label="Expected Timeline (optional)" error={errors.timeline?.message}>
                    <input {...register("timeline")} className="input" placeholder="e.g. 2-3 months" />
                  </Field>
                </div>

                <label className="flex items-start gap-2.5 rounded-xl border border-[color:var(--line)] bg-surface-2/50 p-3.5 text-sm">
                  <input type="checkbox" defaultChecked {...register("consent")} className="mt-1 accent-brand" />
                  <span className="text-ink/75 dark:text-slate-300">
                    I consent to N TECH INFRA contacting me about this enquiry.
                  </span>
                </label>
                {errors.consent && <p className="text-sm text-red-600">{errors.consent.message}</p>}

                {status === "error" && (
                  <div className="flex items-start gap-2 rounded-xl bg-red-50 p-3.5 text-sm text-red-700 dark:bg-red-950/40 dark:text-red-200">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <button type="submit" disabled={status === "sending"} className="btn-primary w-full disabled:opacity-60">
                  {status === "sending" ? "Sending…" : "Send enquiry"}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="input-label">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
    </label>
  );
}