import type { LeadPayload } from "@/types";
import { sanitizeForSheet } from "@/utils/validators";

const ENDPOINT = import.meta.env.VITE_LEADS_ENDPOINT || "/api/leads";

export interface SubmitResult {
  ok: boolean;
  leadId?: string;
  error?: string;
}

export async function submitLead(payload: LeadPayload): Promise<SubmitResult> {
  const idempotencyKey =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2)}`;

  const body = {
    ...payload,
    fullName: sanitizeForSheet(payload.fullName),
    email: payload.email.trim().toLowerCase(),
    company: sanitizeForSheet(payload.company),
    description: sanitizeForSheet(payload.description),
    idempotencyKey,
  };

  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.ok) {
      return { ok: false, error: data.error || `Request failed (${res.status})` };
    }
    return { ok: true, leadId: data.leadId };
  } catch (err) {
    return { ok: false, error: "Network error. Please try again or email us directly." };
  }
}