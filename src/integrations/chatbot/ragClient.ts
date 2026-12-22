const ENDPOINT = import.meta.env.VITE_RAG_ENDPOINT || "/api/rag";

export interface RagSource {
  title: string;
  snippet: string;
}

export interface RagResponse {
  answer: string;
  sources: RagSource[];
}

export async function askRag(
  message: string,
  history: { role: "user" | "assistant"; content: string }[],
  signal?: AbortSignal
): Promise<RagResponse> {
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message, history: history.slice(-6) }),
    signal,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || `Assistant unavailable (${res.status})`);
  }
  return (await res.json()) as RagResponse;
}