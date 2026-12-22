import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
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
const STEPS = ["Your details", "Project", "Review"];
export default function GetQuote() {
    const [step, setStep] = useState(0);
    const [status, setStatus] = useState("idle");
    const [errorMsg, setErrorMsg] = useState("");
    const { register, handleSubmit, trigger, getValues, reset, formState: { errors }, } = useForm({
        resolver: zodResolver(quoteSchema),
        defaultValues: { consent: true },
    });
    async function next() {
        const fields = step === 0 ? ["fullName", "email", "phone", "company"] : ["service", "description"];
        const ok = await trigger(fields);
        if (ok)
            setStep((s) => Math.min(s + 1, STEPS.length - 1));
    }
    const onSubmit = async (data) => {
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
        }
        else {
            setStatus("error");
            setErrorMsg(res.error || "Submission failed");
        }
    };
    return (_jsxs(_Fragment, { children: [_jsx(Seo, { title: "Get a Quote \u2014 N TECH INFRA", description: "Request a quote from N TECH INFRA.", path: "/get-quote" }), _jsx("section", { className: "shell pt-16 pb-10", children: _jsxs(Reveal, { children: [_jsx("p", { className: "eyebrow", children: "Get a quote" }), _jsx("h1", { className: "h1 mt-3 max-w-3xl", children: "Request a quote for your project." }), _jsx("p", { className: "lede mt-4 max-w-2xl", children: "A few short questions so we can respond with a useful estimate." })] }) }), _jsx("section", { className: "border-t border-[color:var(--line)] py-14", children: _jsx("div", { className: "shell max-w-3xl", children: status === "ok" ? (_jsxs("div", { className: "card text-center", children: [_jsx(CheckCircle2, { className: "mx-auto h-10 w-10 text-brand" }), _jsx("h2", { className: "h3 mt-4", children: "Quote request received." }), _jsx("p", { className: "mt-2 text-ink/70 dark:text-slate-400", children: "We'll be in touch shortly with next steps." })] })) : (_jsxs(_Fragment, { children: [_jsx("div", { className: "mb-8 flex items-center gap-2", children: STEPS.map((label, i) => (_jsxs("div", { className: "flex items-center gap-2", children: [_jsx("span", { className: `grid h-7 w-7 place-items-center rounded-full text-xs font-mono ${i <= step ? "bg-brand text-white" : "border border-[color:var(--line)] text-ink/50"}`, children: i + 1 }), _jsx("span", { className: `text-sm ${i === step ? "text-ink-900 dark:text-white" : "text-ink/60 dark:text-slate-400"}`, children: label }), i < STEPS.length - 1 && _jsx("span", { className: "mx-2 h-px w-8 bg-[color:var(--line)]" })] }, label))) }), _jsxs("form", { onSubmit: handleSubmit(onSubmit), className: "card space-y-5", children: [step === 0 && (_jsxs(_Fragment, { children: [_jsxs("div", { className: "grid gap-4 sm:grid-cols-2", children: [_jsx(Field, { label: "Name", error: errors.fullName?.message, children: _jsx("input", { ...register("fullName"), className: "input" }) }), _jsx(Field, { label: "Email", error: errors.email?.message, children: _jsx("input", { ...register("email"), type: "email", className: "input" }) }), _jsx(Field, { label: "Phone", error: errors.phone?.message, children: _jsx("input", { ...register("phone"), className: "input" }) }), _jsx(Field, { label: "Company", error: errors.company?.message, children: _jsx("input", { ...register("company"), className: "input" }) })] }), _jsx("button", { type: "button", onClick: next, className: "btn-primary w-full", children: "Continue" })] })), step === 1 && (_jsxs(_Fragment, { children: [_jsx(Field, { label: "Service", error: errors.service?.message, children: _jsxs("select", { ...register("service"), className: "input", children: [_jsx("option", { value: "", children: "Select a service" }), services.map((s) => (_jsx("option", { value: s.title, children: s.title }, s.slug)))] }) }), _jsx(Field, { label: "Detailed requirements", error: errors.description?.message, children: _jsx("textarea", { ...register("description"), rows: 5, className: "input" }) }), _jsxs("div", { className: "grid gap-4 sm:grid-cols-2", children: [_jsx(Field, { label: "Budget range", children: _jsx("input", { ...register("budget"), className: "input", placeholder: "e.g. Under $10k" }) }), _jsx(Field, { label: "Expected timeline", children: _jsx("input", { ...register("timeline"), className: "input", placeholder: "e.g. 2-3 months" }) })] }), _jsxs("div", { className: "flex gap-2", children: [_jsx("button", { type: "button", onClick: () => setStep(0), className: "btn-ghost flex-1", children: "Back" }), _jsx("button", { type: "button", onClick: next, className: "btn-primary flex-1", children: "Review" })] })] })), step === 2 && (_jsxs(_Fragment, { children: [_jsxs("div", { className: "space-y-2 rounded-lg border border-[color:var(--line)] bg-[#F1F4F9] dark:bg-white/5 p-4 text-sm", children: [_jsxs("p", { children: [_jsx("span", { className: "text-ink/60", children: "Name:" }), " ", getValues("fullName")] }), _jsxs("p", { children: [_jsx("span", { className: "text-ink/60", children: "Email:" }), " ", getValues("email")] }), _jsxs("p", { children: [_jsx("span", { className: "text-ink/60", children: "Service:" }), " ", getValues("service")] }), _jsxs("p", { children: [_jsx("span", { className: "text-ink/60", children: "Details:" }), " ", getValues("description")] })] }), _jsxs("label", { className: "flex items-start gap-2 text-sm", children: [_jsx("input", { type: "checkbox", defaultChecked: true, ...register("consent"), className: "mt-1" }), _jsx("span", { className: "text-ink/70 dark:text-slate-400", children: "I consent to N TECH INFRA contacting me about this enquiry." })] }), status === "error" && (_jsx("p", { className: "text-sm text-red-600", children: errorMsg })), _jsxs("div", { className: "flex gap-2", children: [_jsx("button", { type: "button", onClick: () => setStep(1), className: "btn-ghost flex-1", children: "Back" }), _jsx("button", { type: "submit", disabled: status === "sending", className: "btn-primary flex-1 disabled:opacity-60", children: status === "sending" ? "Sending…" : "Submit request" })] })] }))] })] })) }) })] }));
}
function Field({ label, error, children }) {
    return (_jsxs("label", { className: "block", children: [_jsx("span", { className: "mb-1 block text-sm font-medium text-ink-900 dark:text-white", children: label }), children, error && _jsx("span", { className: "mt-1 block text-xs text-red-600", children: error })] }));
}
