import { CitationSource, TwinMode } from '@/types/portfolio';

const API_BASE = import.meta.env.VITE_API_BASE_URL || '';

export interface ChatRequestPayload {
  message: string;
  session_id: string;
  mode: TwinMode;
  project_id?: string;
  history?: { role: 'user' | 'assistant'; content: string }[];
}

export interface StreamCallbacks {
  onToken: (token: string) => void;
  onCitations?: (citations: CitationSource[]) => void;
  onModeMeta?: (meta: { route?: string; project_id?: string }) => void;
  onDone?: () => void;
  onError?: (error: string) => void;
}

/**
 * Streams a chat response from the unified FastAPI AI backend via Server-Sent Events (SSE).
 * Both the 3D Digital Twin and Floating Chatbot use this single endpoint.
 */
export async function streamChat(
  payload: ChatRequestPayload,
  callbacks: StreamCallbacks,
  signal?: AbortSignal
): Promise<void> {
  try {
    const response = await fetch(`${API_BASE}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal,
    });

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(errText || `Request failed with status ${response.status}`);
    }

    if (!response.body) {
      throw new Error('Streaming response body is unavailable.');
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop() || '';

      for (const rawLine of lines) {
        const line = rawLine.trim();
        if (!line.startsWith('data:')) continue;
        const jsonStr = line.slice(5).trim();
        if (!jsonStr || jsonStr === '[DONE]') continue;

        try {
          const event = JSON.parse(jsonStr);
          if (event.type === 'token' && typeof event.content === 'string') {
            callbacks.onToken(event.content);
          } else if (event.type === 'citations' && Array.isArray(event.sources)) {
            callbacks.onCitations?.(event.sources);
          } else if (event.type === 'meta') {
            callbacks.onModeMeta?.(event);
          } else if (event.type === 'error') {
            callbacks.onError?.(event.message || 'Backend error');
          }
        } catch {
          // Ignore malformed SSE chunk lines
        }
      }
    }

    callbacks.onDone?.();
  } catch (err) {
    if ((err as Error).name === 'AbortError') return;
    callbacks.onError?.(
      err instanceof Error ? err.message : 'Unable to connect to the AI backend.'
    );
  }
}

export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  inquiry_type: 'recruiting' | 'freelance' | 'collaboration' | 'general';
  message: string;
}

export async function submitContactForm(payload: ContactPayload): Promise<{ status: string; message: string }> {
  const response = await fetch(`${API_BASE}/api/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.detail || 'Failed to send message.');
  }
  return data;
}

export async function runPromptLab(payload: {
  system_prompt: string;
  user_prompt: string;
  temperature: number;
}): Promise<{ response: string; mode: 'live' | 'simulated'; note?: string }> {
  const response = await fetch(`${API_BASE}/api/lab/prompt`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.detail || 'Prompt lab request failed.');
  }
  return data;
}

export async function runDocumentLabQA(
  question: string,
  documentText: string
): Promise<{ answer: string; citations: CitationSource[]; mode: 'live' | 'simulated' }> {
  const response = await fetch(`${API_BASE}/api/lab/doc-qa`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ question, document_text: documentText }),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.detail || 'Document QA request failed.');
  }
  return data;
}
