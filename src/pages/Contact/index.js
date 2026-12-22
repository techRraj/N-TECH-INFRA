import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, AlertCircle, Mail, MessageSquare, ShieldCheck } from "lucide-react";
import { Seo } from "@/components/common/Seo";
import { PageBanner } from "@/components/common/PageBanner";
import { leadSchema } from "@/utils/validators";
import { submitLead } from "@/integrations/contact/leadClient";
import { services } from "@/data/services";
export default function Contact() {
    const [status, setStatus] = useState("idle");
    const [errorMsg, setErrorMsg] = useState("");
    const { register, handleSubmit, reset, formState: { errors }, } = useForm({
        resolver: zodResolver(leadSchema),
        defaultValues: { service: "", consent: true },
    });
    const onSubmit = async (data) => {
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
        }
        else {
            setStatus("error");
            setErrorMsg(res.error || "Submission failed");
        }
    };
    return (_jsxs(_Fragment, { children: [_jsx(Seo, { title: "Contact \u2014 N TECH INFRA", description: "Contact N TECH INFRA to discuss your project.", path: "/contact" }), _jsx(PageBanner, { eyebrow: "Contact Us", breadcrumb: "Contact", icon: Mail, title: "Let's Build Something Great Together", description: "Tell us about your project. We'll respond with a clear next step and technical perspective." }), _jsx("section", { className: "section", children: _jsxs("div", { className: "shell grid gap-10 lg:grid-cols-12", children: [_jsxs("div", { className: "lg:col-span-4 space-y-5", children: [_jsxs("div", { className: "card", children: [_jsx("div", { className: "icon-tile", children: _jsx(MessageSquare, { className: "h-5 w-5" }) }), _jsx("h2", { className: "mt-4 font-semibold text-ink-900 dark:text-white", children: "Direct Enquiry" }), _jsx("p", { className: "mt-2 text-sm text-ink/70 dark:text-slate-400", children: "Every enquiry is validated and routed directly to our team via secure serverless lead handling." })] }), _jsxs("div", { className: "card", children: [_jsx("div", { className: "icon-tile-cyan", children: _jsx(ShieldCheck, { className: "h-5 w-5" }) }), _jsx("h2", { className: "mt-4 font-semibold text-ink-900 dark:text-white", children: "Privacy & Consent" }), _jsx("p", { className: "mt-2 text-sm text-ink/70 dark:text-slate-400", children: "Your details are stored in a private company Google Sheet and used solely to respond to your enquiry." })] })] }), _jsx("div", { className: "lg:col-span-8", children: status === "ok" ? (_jsxs("div", { className: "card text-center py-12", children: [_jsx(CheckCircle2, { className: "mx-auto h-12 w-12 text-brand" }), _jsx("h2", { className: "h3 mt-4", children: "Thanks \u2014 your enquiry has been received." }), _jsx("p", { className: "mt-2 text-ink/70 dark:text-slate-400", children: "Our team will be in touch shortly." }), _jsx("button", { onClick: () => setStatus("idle"), className: "btn-ghost mt-6", children: "Send another message" })] })) : (_jsxs("form", { onSubmit: handleSubmit(onSubmit), className: "card space-y-5", noValidate: true, children: [_jsxs("div", { className: "grid gap-4 sm:grid-cols-2", children: [_jsx(Field, { label: "Full Name", error: errors.fullName?.message, children: _jsx("input", { ...register("fullName"), className: "input", autoComplete: "name", placeholder: "Your full name" }) }), _jsx(Field, { label: "Email Address", error: errors.email?.message, children: _jsx("input", { ...register("email"), type: "email", className: "input", autoComplete: "email", placeholder: "name@company.com" }) }), _jsx(Field, { label: "Phone Number", error: errors.phone?.message, children: _jsx("input", { ...register("phone"), className: "input", autoComplete: "tel", placeholder: "+1 ..." }) }), _jsx(Field, { label: "Company Name", error: errors.company?.message, children: _jsx("input", { ...register("company"), className: "input", autoComplete: "organization", placeholder: "Company Ltd." }) })] }), _jsx(Field, { label: "Service Required", error: errors.service?.message, children: _jsxs("select", { ...register("service"), className: "input", children: [_jsx("option", { value: "", children: "Select a service" }), services.map((s) => (_jsx("option", { value: s.title, children: s.title }, s.slug))), _jsx("option", { value: "General enquiry", children: "General enquiry" })] }) }), _jsx(Field, { label: "Project Details", error: errors.description?.message, children: _jsx("textarea", { ...register("description"), rows: 5, className: "input", placeholder: "Tell us about your goals, timeline, and technical requirements..." }) }), _jsxs("div", { className: "grid gap-4 sm:grid-cols-2", children: [_jsx(Field, { label: "Budget (optional)", error: errors.budget?.message, children: _jsx("input", { ...register("budget"), className: "input", placeholder: "e.g. $10k - $25k" }) }), _jsx(Field, { label: "Expected Timeline (optional)", error: errors.timeline?.message, children: _jsx("input", { ...register("timeline"), className: "input", placeholder: "e.g. 2-3 months" }) })] }), _jsxs("label", { className: "flex items-start gap-2.5 rounded-xl border border-[color:var(--line)] bg-surface-2/50 p-3.5 text-sm", children: [_jsx("input", { type: "checkbox", defaultChecked: true, ...register("consent"), className: "mt-1 accent-brand" }), _jsx("span", { className: "text-ink/75 dark:text-slate-300", children: "I consent to N TECH INFRA contacting me about this enquiry." })] }), errors.consent && _jsx("p", { className: "text-sm text-red-600", children: errors.consent.message }), status === "error" && (_jsxs("div", { className: "flex items-start gap-2 rounded-xl bg-red-50 p-3.5 text-sm text-red-700 dark:bg-red-950/40 dark:text-red-200", children: [_jsx(AlertCircle, { className: "mt-0.5 h-4 w-4 shrink-0" }), _jsx("span", { children: errorMsg })] })), _jsx("button", { type: "submit", disabled: status === "sending", className: "btn-primary w-full disabled:opacity-60", children: status === "sending" ? "Sending…" : "Send enquiry" })] })) })] }) })] }));
}
function Field({ label, error, children }) {
    return (_jsxs("label", { className: "block", children: [_jsx("span", { className: "input-label", children: label }), children, error && _jsx("span", { className: "mt-1 block text-xs text-red-600", children: error })] }));
}
