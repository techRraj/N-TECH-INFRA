import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2 } from "lucide-react";
import { Seo } from "@/components/common/Seo";
import { Reveal } from "@/components/animations/Reveal";
import { submitLead } from "@/integrations/contact/leadClient";
import { services } from "@/data/services";

const quoteSchema = z.object({
  fullName: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  company: z.string().optional(),
  service: z.string().min(2),
  budget: z.string().optional(),
  timeline: z.string().optional(),
  description: z.string().min(10),
  consent: z.literal(true),
});
type QuoteForm = z.infer<typeof quoteSchema>;

const STEPS = ["Your details", "Project", "Review"] as const;

export default function GetQuote() {
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const {
    register,
    handleSubmit,
    trigger,
    getValues,
    reset,
    formState: { errors },
  } = useForm<QuoteForm>({
    resolver: zodResolver(quoteSchema),
    defaultValues: { consent: true as unknown as true },
  });

  async function next() {
    const fields = step === 0 ? (["fullName", "email", "phone", "company"] as const) : (["service", "description"] as const);
    const ok = await trigger(fields as any);
    if (ok) setStep((s) => Math.min(s + 1, STEPS.length - 1));
  }

  const onSubmit = async (data: QuoteForm) => {
    setStatus("sending");
    const res = await submitLead({
      fullName: data.fullName,
      email: data.email,
      phone: data.phone || undefined,
      company: data.company || undefined,
      service: data.service,
      description: data.description,
      budget: data.budget || undefined,
      timeline: data.timeline || undefined,
      source: "Quote Form",
      consent: true,
    });
    if (res.ok) {
      setStatus("ok");
      reset();
      setStep(0);
    } else {
      setStatus("error");
      setErrorMsg(res.error || "Submission failed");
    }
  };

  return (
    <>
      <Seo title="Get a Quote — N TECH INFRA" description="Request a quote from N TECH INFRA." path="/get-quote" />
      <section className="shell pt-16 pb-10">
        <Reveal>
          <p className="eyebrow">Get a quote</p>
          <h1 className="h1 mt-3 max-w-3xl">Request a quote for your project.</h1>
          <p className="lede mt-4 max-w-2xl">
            A few short questions so we can respond with a useful estimate.
          </p>
        </Reveal>
      </section>

      <section className="border-t border-[color:var(--line)] py-14">
        <div className="shell max-w-3xl">
          {status === "ok" ? (
            <div className="card text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-brand" />
              <h2 className="h3 mt-4">Quote request received.</h2>
              <p className="mt-2 text-ink/70 dark:text-slate-400">
                We&apos;ll be in touch shortly with next steps.
              </p>
            </div>
          ) : (
            <>
              <div className="mb-8 flex items-center gap-2">
                {STEPS.map((label, i) => (
                  <div key={label} className="flex items-center gap-2">
                    <span
                      className={`grid h-7 w-7 place-items-center rounded-full text-xs font-mono ${
                        i <= step ? "bg-brand text-white" : "border border-[color:var(--line)] text-ink/50"
                      }`}
                    >
                      {i + 1}
                    </span>
                    <span className={`text-sm ${i === step ? "text-ink-900 dark:text-white" : "text-ink/60 dark:text-slate-400"}`}>
                      {label}
                    </span>
                    {i < STEPS.length - 1 && <span className="mx-2 h-px w-8 bg-[color:var(--line)]" />}
                  </div>
                ))}
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="card space-y-5">
                {step === 0 && (
                  <>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field label="Name" error={errors.fullName?.message}>
                        <input {...register("fullName")} className="input" />
                      </Field>
                      <Field label="Email" error={errors.email?.message}>
                        <input {...register("email")} type="email" className="input" />
                      </Field>
                      <Field label="Phone" error={errors.phone?.message}>
                        <input {...register("phone")} className="input" />
                      </Field>
                      <Field label="Company" error={errors.company?.message}>
                        <input {...register("company")} className="input" />
                      </Field>
                    </div>
                    <button type="button" onClick={next} className="btn-primary w-full">
                      Continue
                    </button>
                  </>
                )}

                {step === 1 && (
                  <>
                    <Field label="Service" error={errors.service?.message}>
                      <select {...register("service")} className="input">
                        <option value="">Select a service</option>
                        {services.map((s) => (
                          <option key={s.slug} value={s.title}>{s.title}</option>
                        ))}
                      </select>
                    </Field>
                    <Field label="Detailed requirements" error={errors.description?.message}>
                      <textarea {...register("description")} rows={5} className="input" />
                    </Field>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field label="Budget range">
                        <input {...register("budget")} className="input" placeholder="e.g. Under $10k" />
                      </Field>
                      <Field label="Expected timeline">
                        <input {...register("timeline")} className="input" placeholder="e.g. 2-3 months" />
                      </Field>
                    </div>
                    <div className="flex gap-2">
                      <button type="button" onClick={() => setStep(0)} className="btn-ghost flex-1">
                        Back
                      </button>
                      <button type="button" onClick={next} className="btn-primary flex-1">
                        Review
                      </button>
                    </div>
                  </>
                )}

                {step === 2 && (
                  <>
                    <div className="space-y-2 rounded-lg border border-[color:var(--line)] bg-[#F1F4F9] dark:bg-white/5 p-4 text-sm">
                      <p><span className="text-ink/60">Name:</span> {getValues("fullName")}</p>
                      <p><span className="text-ink/60">Email:</span> {getValues("email")}</p>
                      <p><span className="text-ink/60">Service:</span> {getValues("service")}</p>
                      <p><span className="text-ink/60">Details:</span> {getValues("description")}</p>
                    </div>
                    <label className="flex items-start gap-2 text-sm">
                      <input type="checkbox" defaultChecked {...register("consent")} className="mt-1" />
                      <span className="text-ink/70 dark:text-slate-400">
                        I consent to N TECH INFRA contacting me about this enquiry.
                      </span>
                    </label>
                    {status === "error" && (
                      <p className="text-sm text-red-600">{errorMsg}</p>
                    )}
                    <div className="flex gap-2">
                      <button type="button" onClick={() => setStep(1)} className="btn-ghost flex-1">
                        Back
                      </button>
                      <button type="submit" disabled={status === "sending"} className="btn-primary flex-1 disabled:opacity-60">
                        {status === "sending" ? "Sending…" : "Submit request"}
                      </button>
                    </div>
                  </>
                )}
              </form>
            </>
          )}
        </div>
      </section>
    </>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium text-ink-900 dark:text-white">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
    </label>
  );
}