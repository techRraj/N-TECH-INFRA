export type ServiceCategory =
  | "Software Development"
  | "Artificial Intelligence"
  | "Cloud & Infrastructure"
  | "Enterprise Solutions"
  | "Design & Consulting"
  | "Emerging Technologies";

export interface Faq {
  q: string;
  a: string;
}

export interface Service {
  slug: string;
  title: string;
  category: ServiceCategory;
  short: string;
  overview: string;
  problems: string[];
  capabilities: string[];
  technologies: string[];
  approach: { step: string; detail: string }[];
  benefits: string[];
  industries: string[];
  faqs: Faq[];
  related: string[];
}

export interface LeadPayload {
  fullName: string;
  email: string;
  phone?: string;
  company?: string;
  service: string;
  description: string;
  budget?: string;
  timeline?: string;
  source: "Contact Form" | "Quote Form" | "RAG Chatbot";
  consent: boolean;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  sources?: { title: string; snippet: string }[];
  createdAt: number;
  pending?: boolean;
  error?: boolean;
}