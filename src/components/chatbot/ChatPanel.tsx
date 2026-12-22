import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Send, X, RotateCcw } from "lucide-react";
import type { ChatMessage } from "@/types";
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

const initialMessages: ChatMessage[] = [
  {
    id: nextId(),
    role: "assistant",
    content:
      "Welcome to **N TECH INFRA**!\n\nI'm the N TECH INFRA virtual assistant. I can help you explore our services, understand our technical capabilities, or discuss your project requirements.\n\nHow can I help you today?",
    createdAt: Date.now(),
  },
];

export default function ChatPanel({ onClose }: { onClose: () => void }) {
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [captureStage, setCaptureStage] = useState<"idle" | "confirm" | "sending" | "done">("idle");
  const [capture, setCapture] = useState<{
    fullName: string;
    email: string;
    phone: string;
    company: string;
    service: string;
    description: string;
  }>({ fullName: "", email: "", phone: "", company: "", service: "", description: "" });
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, busy]);

  async function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || busy) return;
    const userMsg: ChatMessage = { id: nextId(), role: "user", content: trimmed, createdAt: Date.now() };
    const pendingMsg: ChatMessage = {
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
      setMessages((m) =>
        m.map((msg) =>
          msg.id === pendingMsg.id
            ? { ...msg, content: res.answer, sources: res.sources, pending: false }
            : msg
        )
      );

      // Offer lead capture if user intent is clear
      const intent = /(build|project|discuss|help|interest|quote|requirement|develop)/i.test(trimmed);
      if (intent && captureStage === "idle") {
        setMessages((m) => [
          ...m,
          {
            id: nextId(),
            role: "assistant",
            content:
              "Would you like to share your requirements with our team? I can help capture the essentials — your name, email, and a short description — so the right person can follow up.",
            createdAt: Date.now(),
          },
        ]);
        setCapture((c) => ({ ...c, description: c.description || trimmed }));
        setCaptureStage("confirm");
      }
    } catch (e) {
      setMessages((m) =>
        m.map((msg) =>
          msg.id === pendingMsg.id
            ? {
                ...msg,
                content: `I couldn't reach the knowledge base just now. ${(e as Error).message}. You can also reach the team directly via the contact page.`,
                pending: false,
                error: true,
              }
            : msg
        )
      );
    } finally {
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
      const first = parsed.error.errors[0];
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
    setCaptureStage("sending");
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
    } else {
      setCaptureStage("confirm");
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
    setCapture({ fullName: "", email: "", phone: "", company: "", service: "", description: "" });
  }

  return (
    <div className="flex h-[min(640px,80vh)] w-[min(420px,92vw)] flex-col overflow-hidden rounded-2xl border border-[color:var(--line)] bg-white dark:bg-navy shadow-lift">
      <div className="flex items-center justify-between border-b border-[color:var(--line)] px-4 py-3">
        <div>
          <p className="text-sm font-medium text-ink-900 dark:text-white">N TECH INFRA Assistant</p>
          <p className="font-mono text-[10px] uppercase tracking-wider text-brand">Virtual assistant</p>
        </div>
        <div className="flex items-center gap-1">
          <button
            aria-label="Reset conversation"
            onClick={reset}
            className="grid h-8 w-8 place-items-center rounded-md text-ink/60 hover:text-ink-900 dark:text-slate-400 dark:hover:text-white"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
          <button
            aria-label="Close assistant"
            onClick={onClose}
            className="grid h-8 w-8 place-items-center rounded-md text-ink/60 hover:text-ink-900 dark:text-slate-400 dark:hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                m.role === "user"
                  ? "bg-brand text-white"
                  : m.error
                  ? "bg-red-50 text-red-800 dark:bg-red-950/40 dark:text-red-200"
                  : "bg-[#F1F4F9] text-ink-900 dark:bg-white/5 dark:text-slate-100"
              }`}
            >
              {m.pending ? (
                <span className="inline-flex gap-1">
                  <Dot /> <Dot delay={120} /> <Dot delay={240} />
                </span>
              ) : (
                <>
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>{m.content}</ReactMarkdown>
                  {m.sources && m.sources.length > 0 && (
                    <div className="mt-2 space-y-1 border-t border-black/5 pt-2 dark:border-white/10">
                      {m.sources.map((s, i) => (
                        <p key={i} className="text-[11px] text-ink/60 dark:text-slate-400">
                          <span className="font-mono uppercase tracking-wider text-brand">source · </span>
                          {s.title}
                        </p>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        ))}

        {captureStage === "confirm" && (
          <div className="rounded-xl border border-[color:var(--line)] bg-white dark:bg-white/5 p-3 text-sm">
            <p className="mb-2 font-medium text-ink-900 dark:text-white">Share your details</p>
            <div className="grid grid-cols-2 gap-2">
              <input
                placeholder="Full name"
                value={capture.fullName}
                onChange={(e) => setCapture({ ...capture, fullName: e.target.value })}
                className="col-span-2 rounded-md border border-[color:var(--line)] bg-transparent px-2 py-1.5 text-sm"
              />
              <input
                placeholder="Email"
                type="email"
                value={capture.email}
                onChange={(e) => setCapture({ ...capture, email: e.target.value })}
                className="col-span-2 rounded-md border border-[color:var(--line)] bg-transparent px-2 py-1.5 text-sm"
              />
              <input
                placeholder="Phone (optional)"
                value={capture.phone}
                onChange={(e) => setCapture({ ...capture, phone: e.target.value })}
                className="rounded-md border border-[color:var(--line)] bg-transparent px-2 py-1.5 text-sm"
              />
              <input
                placeholder="Service interested in"
                value={capture.service}
                onChange={(e) => setCapture({ ...capture, service: e.target.value })}
                className="rounded-md border border-[color:var(--line)] bg-transparent px-2 py-1.5 text-sm"
              />
              <textarea
                placeholder="Project description"
                value={capture.description}
                onChange={(e) => setCapture({ ...capture, description: e.target.value })}
                className="col-span-2 min-h-[64px] rounded-md border border-[color:var(--line)] bg-transparent px-2 py-1.5 text-sm"
              />
            </div>
            <p className="mt-2 text-[11px] text-ink/60 dark:text-slate-400">
              By submitting you consent to N TECH INFRA contacting you about this enquiry.
            </p>
            <button
              onClick={submitCapture}
              disabled={captureStage === "sending"}
              className="btn-primary mt-2 w-full text-sm disabled:opacity-50"
            >
              {captureStage === "sending" ? "Sending…" : "Submit enquiry"}
            </button>
          </div>
        )}
      </div>

      {messages.length <= 1 && (
        <div className="border-t border-[color:var(--line)] px-4 py-3">
          <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-ink/50 dark:text-slate-500">
            Suggested
          </p>
          <div className="flex flex-wrap gap-1.5">
            {SUGGESTED.map((q) => (
              <button
                key={q}
                onClick={() => send(q)}
                className="rounded-full border border-[color:var(--line)] px-3 py-1 text-xs text-ink/80 dark:text-slate-300 hover:bg-brand/5"
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
        className="flex items-center gap-2 border-t border-[color:var(--line)] px-3 py-2"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about our services…"
          aria-label="Message"
          className="flex-1 bg-transparent px-2 py-2 text-sm outline-none"
        />
        <button
          type="submit"
          disabled={busy || !input.trim()}
          aria-label="Send message"
          className="grid h-9 w-9 place-items-center rounded-full bg-brand text-white disabled:opacity-40"
        >
          <Send className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
}

function Dot({ delay = 0 }: { delay?: number }) {
  return (
    <span
      className="inline-block h-1.5 w-1.5 animate-bounce rounded-full bg-ink/50"
      style={{ animationDelay: `${delay}ms` }}
    />
  );
}