import React, { useMemo, useRef, useState } from 'react';
import { Bot, MessageSquare, Send, Trash2, User, X } from 'lucide-react';
import { ChatMessage } from '@/types/portfolio';
import { streamChat } from '@/services/api/client';

const WELCOME_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  content:
    "Hello! Welcome to MJ's portfolio. I'm MJ's AI assistant. Ask me about AI engineering projects, technical expertise or professional experience.",
  timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
};

const SUGGESTED_QUESTIONS = [
  'What Generative AI projects has MJ built?',
  'How does the RAG knowledge engine work?',
  'What technologies are in MJ’s stack?',
  'How can I contact MJ?',
];

export const FloatingChatbot: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const sessionId = useMemo(() => `chat-${Math.random().toString(36).slice(2, 10)}`, []);
  const abortRef = useRef<AbortController | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);

  const scrollToBottom = () => {
    setTimeout(() => {
      listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' });
    }, 30);
  };

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isStreaming) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: trimmed,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const assistantId = `a-${Date.now()}`;
    const assistantMsg: ChatMessage = {
      id: assistantId,
      role: 'assistant',
      content: '',
      citations: [],
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const historyPayload = messages
      .filter((m) => m.id !== 'welcome' && !m.isError)
      .slice(-6)
      .map((m) => ({ role: m.role, content: m.content }));

    setMessages((prev) => [...prev, userMsg, assistantMsg]);
    setInput('');
    setIsStreaming(true);
    scrollToBottom();

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    await streamChat(
      {
        message: trimmed,
        session_id: sessionId,
        mode: 'ask',
        history: historyPayload,
      },
      {
        onToken: (token) => {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantId ? { ...m, content: m.content + token } : m
            )
          );
          scrollToBottom();
        },
        onCitations: (sources) => {
          setMessages((prev) =>
            prev.map((m) => (m.id === assistantId ? { ...m, citations: sources } : m))
          );
        },
        onDone: () => setIsStreaming(false),
        onError: (err) => {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantId
                ? { ...m, content: `Error: ${err}`, isError: true }
                : m
            )
          );
          setIsStreaming(false);
        },
      },
      controller.signal
    );
  };

  const handleClear = () => {
    abortRef.current?.abort();
    setIsStreaming(false);
    setMessages([WELCOME_MESSAGE]);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open ? (
        <div
          role="dialog"
          aria-label="MJ AI Portfolio Assistant"
          className="glass-panel flex h-[520px] w-[calc(100vw-2.5rem)] max-w-[390px] flex-col overflow-hidden rounded-2xl shadow-2xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-800 bg-navy-950/90 px-4 py-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-electric/20 text-cyan-accent">
                <Bot className="h-4 w-4" />
              </span>
              <div>
                <p className="font-display text-sm font-semibold text-ink-primary">
                  MJ AI Assistant
                </p>
                <p className="text-[11px] text-cyan-soft">RAG-Grounded Portfolio Chat</p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleClear}
                aria-label="Clear conversation"
                title="Clear conversation"
                className="rounded-lg p-1.5 text-ink-muted transition hover:bg-navy-800 hover:text-ink-primary"
              >
                <Trash2 className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chatbot"
                className="rounded-lg p-1.5 text-ink-muted transition hover:bg-navy-800 hover:text-ink-primary"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Message History */}
          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto p-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2.5 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                    msg.role === 'user'
                      ? 'bg-electric text-obsidian'
                      : 'border border-cyan-accent/30 bg-navy-900 text-cyan-accent'
                  }`}
                >
                  {msg.role === 'user' ? (
                    <User className="h-3.5 w-3.5" />
                  ) : (
                    <Bot className="h-3.5 w-3.5" />
                  )}
                </span>

                <div
                  className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-electric text-obsidian font-medium'
                      : msg.isError
                      ? 'border border-rose-500/40 bg-rose-500/10 text-rose-200'
                      : 'border border-slate-800 bg-navy-950/85 text-ink-secondary'
                  }`}
                >
                  <p className="whitespace-pre-wrap">
                    {msg.content || (isStreaming ? 'Thinking...' : '')}
                  </p>

                  {msg.citations && msg.citations.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1 border-t border-slate-800 pt-1.5">
                      {msg.citations.map((c, i) => (
                        <span
                          key={`${c.source}-${i}`}
                          className="rounded bg-cyan-accent/10 px-1.5 py-0.5 font-mono text-[10px] text-cyan-soft"
                        >
                          {c.source}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {messages.length === 1 && (
              <div className="flex flex-wrap gap-1.5 pt-2">
                {SUGGESTED_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => void sendMessage(q)}
                    className="rounded-full border border-slate-700/80 bg-navy-900/70 px-2.5 py-1 text-left text-[11px] text-ink-secondary transition hover:border-cyan-accent/40 hover:text-cyan-soft"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void sendMessage(input);
            }}
            className="flex items-center gap-2 border-t border-slate-800 bg-navy-950/90 p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about MJ's AI work..."
              disabled={isStreaming}
              className="h-9 flex-1 rounded-xl border border-slate-700/80 bg-navy-900/80 px-3 text-xs text-ink-primary placeholder:text-ink-muted focus:border-cyan-accent focus:outline-none disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={isStreaming || !input.trim()}
              aria-label="Send message"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-electric to-cyan-accent text-obsidian transition hover:opacity-90 disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open MJ AI Assistant"
          className="group flex items-center gap-2.5 rounded-full border border-cyan-accent/40 bg-navy-900/95 px-4 py-3 text-sm font-semibold text-ink-primary shadow-[0_0_30px_rgba(34,211,238,0.2)] backdrop-blur-md transition hover:border-cyan-accent"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-r from-electric to-cyan-accent text-obsidian">
            <MessageSquare className="h-4 w-4" />
          </span>
          <span className="hidden sm:inline">Ask MJ AI</span>
        </button>
      )}
    </div>
  );
};
