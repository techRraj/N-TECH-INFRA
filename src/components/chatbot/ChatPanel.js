import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Send, X, RotateCcw } from "lucide-react";
import { askRag } from "@/integrations/chatbot/ragClient";
import { submitLead } from "@/integrations/contact/leadClient";
import { leadSchema } from "@/utils/validators";
const SUGGESTED = [
    "What services does N TECH INFRA offer?",
    "Can you help build my website?",
    "Do you provide AI chatbot development?",
    "How can I discuss a project?",
    "What technologies do you work with?",
];
let id = 0;
const nextId = () => `m${++id}`;
const initialMessages = [
    {
        id: nextId(),
        role: "assistant",
        content: "Welcome to **N TECH INFRA**!\n\nI'm the N TECH INFRA virtual assistant. I can help you explore our services, understand our technical capabilities, or discuss your project requirements.\n\nHow can I help you today?",
        createdAt: Date.now(),
    },
];
export default function ChatPanel({ onClose }) {
    const [messages, setMessages] = useState(initialMessages);
    const [input, setInput] = useState("");
    const [busy, setBusy] = useState(false);
    const [captureStage, setCaptureStage] = useState("idle");
    const [sending, setSending] = useState(false);
    const [capture, setCapture] = useState({
        fullName: "",
        email: "",
        phone: "",
        company: "",
        service: "",
        description: "",
    });
    const scrollRef = useRef(null);
    useEffect(() => {
        scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
    }, [messages, busy]);
    async function send(text) {
        const trimmed = text.trim();
        if (!trimmed || busy)
            return;
        const userMsg = {
            id: nextId(),
            role: "user",
            content: trimmed,
            createdAt: Date.now(),
        };
        const pendingMsg = {
            id: nextId(),
            role: "assistant",
            content: "",
            createdAt: Date.now(),
            pending: true,
        };
        setMessages((m) => [...m, userMsg, pendingMsg]);
        setInput("");
        setBusy(true);
        try {
            const history = [...messages, userMsg]
                .filter((m) => !m.pending)
                .map((m) => ({ role: m.role, content: m.content }));
            const res = await askRag(trimmed, history);
            setMessages((m) => m.map((msg) => msg.id === pendingMsg.id
                ? { ...msg, content: res.answer, sources: res.sources, pending: false }
                : msg));
            const intent = /(build|project|discuss|help|interest|quote|requirement|develop)/i.test(trimmed);
            if (intent && captureStage === "idle") {
                setMessages((m) => [
                    ...m,
                    {
                        id: nextId(),
                        role: "assistant",
                        content: "Would you like to share your requirements with our team? I can help capture the essentials — your name, email, and a short description — so the right person can follow up.",
                        createdAt: Date.now(),
                    },
                ]);
                setCapture((c) => ({ ...c, description: c.description || trimmed }));
                setCaptureStage("confirm");
            }
        }
        catch (e) {
            setMessages((m) => m.map((msg) => msg.id === pendingMsg.id
                ? {
                    ...msg,
                    content: `I couldn't reach the knowledge base just now. ${e.message}. You can also reach the team directly via the contact page.`,
                    pending: false,
                    error: true,
                }
                : msg));
        }
        finally {
            setBusy(false);
        }
    }
    async function submitCapture() {
        const parsed = leadSchema.safeParse({
            ...capture,
            consent: true,
            budget: "",
            timeline: "",
        });
        if (!parsed.success) {
            const first = parsed.error.issues[0];
            setMessages((m) => [
                ...m,
                {
                    id: nextId(),
                    role: "assistant",
                    content: `I need a bit more info: ${first.message}. Please fill the form above.`,
                    createdAt: Date.now(),
                    error: true,
                },
            ]);
            return;
        }
        setSending(true);
        const res = await submitLead({
            fullName: capture.fullName,
            email: capture.email,
            phone: capture.phone || undefined,
            company: capture.company || undefined,
            service: capture.service || "General enquiry",
            description: capture.description || "Submitted via chatbot",
            source: "RAG Chatbot",
            consent: true,
        });
        setSending(false);
        if (res.ok) {
            setCaptureStage("done");
            setMessages((m) => [
                ...m,
                {
                    id: nextId(),
                    role: "assistant",
                    content: `Thank you — your enquiry has been recorded (reference **${res.leadId}**). Our team will be in touch shortly.`,
                    createdAt: Date.now(),
                },
            ]);
        }
        else {
            setMessages((m) => [
                ...m,
                {
                    id: nextId(),
                    role: "assistant",
                    content: `I couldn't save your enquiry just now: ${res.error}. Please try again, or use the contact page.`,
                    createdAt: Date.now(),
                    error: true,
                },
            ]);
        }
    }
    function reset() {
        setMessages(initialMessages);
        setCaptureStage("idle");
        setSending(false);
        setCapture({ fullName: "", email: "", phone: "", company: "", service: "", description: "" });
    }
    return (_jsxs("div", { className: "flex h-[min(640px,80vh)] w-[min(420px,92vw)] flex-col overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-lift", children: [_jsxs("div", { className: "flex items-center justify-between border-b border-slate-200 dark:border-slate-800 px-4 py-3", children: [_jsxs("div", { children: [_jsx("p", { className: "text-sm font-semibold text-slate-900 dark:text-white", children: "N TECH INFRA Assistant" }), _jsx("p", { className: "font-mono text-[10px] uppercase tracking-wider text-brand", children: "Virtual assistant" })] }), _jsxs("div", { className: "flex items-center gap-1", children: [_jsx("button", { "aria-label": "Reset conversation", onClick: reset, className: "grid h-8 w-8 place-items-center rounded-md text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white", children: _jsx(RotateCcw, { className: "h-4 w-4" }) }), _jsx("button", { "aria-label": "Close assistant", onClick: onClose, className: "grid h-8 w-8 place-items-center rounded-md text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white", children: _jsx(X, { className: "h-4 w-4" }) })] })] }), _jsxs("div", { ref: scrollRef, className: "flex-1 space-y-4 overflow-y-auto px-4 py-4", children: [messages.map((m) => (_jsx("div", { className: `flex ${m.role === "user" ? "justify-end" : "justify-start"}`, children: _jsx("div", { className: `max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${m.role === "user"
                                ? "bg-brand text-white"
                                : m.error
                                    ? "bg-red-50 text-red-800 dark:bg-red-950/40 dark:text-red-200"
                                    : "bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-slate-100"}`, children: m.pending ? (_jsxs("span", { className: "inline-flex gap-1", children: [_jsx(Dot, {}), " ", _jsx(Dot, { delay: 120 }), " ", _jsx(Dot, { delay: 240 })] })) : (_jsxs(_Fragment, { children: [_jsx(ReactMarkdown, { remarkPlugins: [remarkGfm], children: m.content }), m.sources && m.sources.length > 0 && (_jsx("div", { className: "mt-2 space-y-1 border-t border-black/5 pt-2 dark:border-white/10", children: m.sources.map((s, i) => (_jsxs("p", { className: "text-[11px] text-slate-500 dark:text-slate-400", children: [_jsx("span", { className: "font-mono uppercase tracking-wider text-brand", children: "source \u00B7 " }), s.title] }, i))) }))] })) }) }, m.id))), captureStage === "confirm" && (_jsxs("div", { className: "rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/60 p-3 text-sm", children: [_jsx("p", { className: "mb-2 font-semibold text-slate-900 dark:text-white", children: "Share your details" }), _jsxs("div", { className: "grid grid-cols-2 gap-2", children: [_jsx("input", { placeholder: "Full name", value: capture.fullName, onChange: (e) => setCapture({ ...capture, fullName: e.target.value }), className: "col-span-2 rounded-md border border-slate-300 dark:border-slate-600 bg-transparent px-2 py-1.5 text-sm" }), _jsx("input", { placeholder: "Email", type: "email", value: capture.email, onChange: (e) => setCapture({ ...capture, email: e.target.value }), className: "col-span-2 rounded-md border border-slate-300 dark:border-slate-600 bg-transparent px-2 py-1.5 text-sm" }), _jsx("input", { placeholder: "Phone (optional)", value: capture.phone, onChange: (e) => setCapture({ ...capture, phone: e.target.value }), className: "rounded-md border border-slate-300 dark:border-slate-600 bg-transparent px-2 py-1.5 text-sm" }), _jsx("input", { placeholder: "Service interested in", value: capture.service, onChange: (e) => setCapture({ ...capture, service: e.target.value }), className: "rounded-md border border-slate-300 dark:border-slate-600 bg-transparent px-2 py-1.5 text-sm" }), _jsx("textarea", { placeholder: "Project description", value: capture.description, onChange: (e) => setCapture({ ...capture, description: e.target.value }), className: "col-span-2 min-h-[64px] rounded-md border border-slate-300 dark:border-slate-600 bg-transparent px-2 py-1.5 text-sm" })] }), _jsx("p", { className: "mt-2 text-[11px] text-slate-500 dark:text-slate-400", children: "By submitting you consent to N TECH INFRA contacting you about this enquiry." }), _jsx("button", { onClick: submitCapture, disabled: sending, className: "btn-primary mt-2 w-full text-sm disabled:opacity-50", children: sending ? "Sending…" : "Submit enquiry" })] }))] }), messages.length <= 1 && (_jsxs("div", { className: "border-t border-slate-200 dark:border-slate-800 px-4 py-3", children: [_jsx("p", { className: "mb-2 font-mono text-[10px] uppercase tracking-wider text-slate-500", children: "Suggested" }), _jsx("div", { className: "flex flex-wrap gap-1.5", children: SUGGESTED.map((q) => (_jsx("button", { onClick: () => send(q), className: "rounded-full border border-slate-200 dark:border-slate-700 px-3 py-1 text-xs text-slate-700 dark:text-slate-300 hover:bg-brand/5", children: q }, q))) })] })), _jsxs("form", { onSubmit: (e) => {
                    e.preventDefault();
                    send(input);
                }, className: "flex items-center gap-2 border-t border-slate-200 dark:border-slate-800 px-3 py-2", children: [_jsx("input", { value: input, onChange: (e) => setInput(e.target.value), placeholder: "Ask about our services\u2026", "aria-label": "Message", className: "flex-1 bg-transparent px-2 py-2 text-sm outline-none" }), _jsx("button", { type: "submit", disabled: busy || !input.trim(), "aria-label": "Send message", className: "grid h-9 w-9 place-items-center rounded-full bg-brand text-white disabled:opacity-40", children: _jsx(Send, { className: "h-4 w-4" }) })] })] }));
}
function Dot({ delay = 0 }) {
    return (_jsx("span", { className: "inline-block h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400", style: { animationDelay: `${delay}ms` } }));
}
