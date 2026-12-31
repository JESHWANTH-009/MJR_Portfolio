import React, { useState } from 'react';
import {
  ArrowRight,
  Bot,
  FileText,
  FlaskConical,
  Layers,
  Play,
  Sliders,
} from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { runDocumentLabQA, runPromptLab } from '@/services/api/client';
import { CitationSource } from '@/types/portfolio';

const RAG_STAGES = [
  {
    id: 'document',
    title: '1. Document',
    detail: 'Raw PDF, Markdown, and case study files enter the ingestion gate with MIME and size validation.',
    sample: 'File: portfolio_rag_guide.md (4.2 KB)',
  },
  {
    id: 'chunking',
    title: '2. Chunking',
    detail: 'Text is cleaned and split into overlapping 500-character semantic chunks with metadata.',
    sample: 'Chunk #2: "Retrieval uses cosine similarity over dense embeddings with project_id filtering..."',
  },
  {
    id: 'embeddings',
    title: '3. Embeddings',
    detail: 'Each chunk is converted into a high-dimensional dense vector representation.',
    sample: 'Vector[1536]: [0.0182, -0.0441, 0.0912, ...]',
  },
  {
    id: 'vectordb',
    title: '4. Vector Database',
    detail: 'Vectors and metadata are persisted in ChromaDB / Qdrant for fast similarity lookup.',
    sample: 'Collection: mj_portfolio_kb (indexed chunks)',
  },
  {
    id: 'retrieval',
    title: '5. Retrieval',
    detail: 'User query is embedded and matched against top-k nearest chunks with optional metadata filters.',
    sample: 'Top-K = 3 chunks matched (score >= 0.78)',
  },
  {
    id: 'llm',
    title: '6. LLM Synthesis',
    detail: 'Retrieved context + system guardrails constrain the LLM to avoid unsupported claims.',
    sample: 'Prompt: System Guardrail + 3 Context Chunks + User Query',
  },
  {
    id: 'answer',
    title: '7. Grounded Answer',
    detail: 'Streamed response returned to the user alongside explicit source citations.',
    sample: 'Response + [Source: portfolio_rag_guide.md]',
  },
];

const AGENT_TRACE_STEPS = [
  {
    step: '1. User Request',
    detail: '"Compare MJ’s RAG architecture with the Agent Orchestrator project."',
  },
  {
    step: '2. Agent Planning',
    detail: 'Planner decomposes request into 2 sub-queries: retrieve RAG project docs, retrieve Agent project docs.',
  },
  {
    step: '3. Tool Selection',
    detail: 'Selected tool: `portfolio_rag_retriever(project_id=...)` twice.',
  },
  {
    step: '4. Tool Execution',
    detail: 'Retrieved 3 chunks for `proj-rag-knowledge-engine` and 3 chunks for `proj-agentic-workflow`.',
  },
  {
    step: '5. Result Processing',
    detail: 'Synthesized structured comparison highlighting retrieval vs. stateful graph routing.',
  },
  {
    step: '6. Final Answer',
    detail: 'Delivered grounded comparison with citations for both projects.',
  },
];

const SAMPLE_DOC = `MJ AI Engineering Note — RAG Pipeline Architecture:
1. Ingestion validates file type (.pdf, .md, .txt) and enforces a 5 MB max size limit.
2. Text is cleaned and split into 500-character chunks with 80-character overlap.
3. Metadata includes source filename, section title, and optional project_id.
4. Retrieval returns top-k chunks and attaches source attribution to every answer.`;

export const AILabSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'rag' | 'prompt' | 'agent' | 'doc'>('rag');
  const [selectedStage, setSelectedStage] = useState(RAG_STAGES[0].id);

  // Prompt Lab State
  const [systemPrompt, setSystemPrompt] = useState(
    'You are a concise AI engineering mentor. Explain concepts clearly in 2-3 sentences.'
  );
  const [userPrompt, setUserPrompt] = useState(
    'Why does chunk overlap matter in Retrieval-Augmented Generation?'
  );
  const [temperature, setTemperature] = useState(0.3);
  const [promptOutput, setPromptOutput] = useState('');
  const [promptMode, setPromptMode] = useState<'live' | 'simulated' | null>(null);
  const [promptLoading, setPromptLoading] = useState(false);

  // Agent Trace State
  const [agentStepIndex, setAgentStepIndex] = useState(0);

  // Document QA State
  const [docText, setDocText] = useState(SAMPLE_DOC);
  const [docQuestion, setDocQuestion] = useState('What is the chunk size and max file size limit?');
  const [docAnswer, setDocAnswer] = useState('');
  const [docCitations, setDocCitations] = useState<CitationSource[]>([]);
  const [docMode, setDocMode] = useState<'live' | 'simulated' | null>(null);
  const [docLoading, setDocLoading] = useState(false);

  const currentStage = RAG_STAGES.find((s) => s.id === selectedStage) || RAG_STAGES[0];

  const handleRunPrompt = async () => {
    setPromptLoading(true);
    try {
      const res = await runPromptLab({
        system_prompt: systemPrompt,
        user_prompt: userPrompt,
        temperature,
      });
      setPromptOutput(res.response);
      setPromptMode(res.mode);
    } catch (err) {
      setPromptOutput(err instanceof Error ? err.message : 'Unable to reach Prompt Lab API.');
      setPromptMode('simulated');
    } finally {
      setPromptLoading(false);
    }
  };

  const handleRunDocQA = async () => {
    setDocLoading(true);
    try {
      const res = await runDocumentLabQA(docQuestion, docText);
      setDocAnswer(res.answer);
      setDocCitations(res.citations || []);
      setDocMode(res.mode);
    } catch (err) {
      setDocAnswer(err instanceof Error ? err.message : 'Unable to reach Document QA API.');
      setDocMode('simulated');
    } finally {
      setDocLoading(false);
    }
  };

  return (
    <section id="ai-lab" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="AI Lab"
        title="Interactive AI Engineering Demonstrations"
        description="Inspect RAG internals, test prompt engineering parameters, trace agent execution, and run document Q&A."
      />

      {/* Lab Tabs */}
      <div className="mb-6 flex flex-wrap gap-2">
        {[
          { id: 'rag', label: '1. RAG Architecture Explorer', icon: Layers },
          { id: 'prompt', label: '2. Prompt Engineering', icon: Sliders },
          { id: 'agent', label: '3. AI Agent Workflow', icon: Bot },
          { id: 'doc', label: '4. Document Intelligence', icon: FileText },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition ${
                active
                  ? 'border-cyan-accent bg-cyan-accent/15 text-cyan-soft'
                  : 'border-slate-700/70 bg-navy-900/70 text-ink-secondary hover:border-slate-500'
              }`}
            >
              <Icon className="h-4 w-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Demo 1: RAG Architecture Explorer */}
      {activeTab === 'rag' && (
        <div className="glass-panel rounded-2xl p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <h3 className="font-display text-lg font-semibold text-ink-primary">
              RAG Pipeline Stage Inspector
            </h3>
            <span className="rounded border border-cyan-accent/30 bg-cyan-accent/10 px-2.5 py-0.5 text-[11px] text-cyan-soft">
              Interactive Simulation
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {RAG_STAGES.map((stage, idx) => (
              <React.Fragment key={stage.id}>
                <button
                  type="button"
                  onClick={() => setSelectedStage(stage.id)}
                  className={`rounded-xl border px-3 py-2 text-xs font-medium transition ${
                    selectedStage === stage.id
                      ? 'border-cyan-accent bg-electric/20 text-ink-primary'
                      : 'border-slate-700/70 bg-navy-950/70 text-ink-secondary hover:border-slate-500'
                  }`}
                >
                  {stage.title}
                </button>
                {idx < RAG_STAGES.length - 1 && (
                  <ArrowRight className="hidden h-3.5 w-3.5 text-ink-muted sm:block" />
                )}
              </React.Fragment>
            ))}
          </div>

          <div className="mt-5 rounded-xl border border-slate-800 bg-navy-950/85 p-5">
            <h4 className="font-display text-base font-semibold text-cyan-soft">
              {currentStage.title}
            </h4>
            <p className="mt-2 text-sm text-ink-secondary">{currentStage.detail}</p>
            <div className="mt-3 rounded-lg border border-slate-800 bg-obsidian/80 p-3 font-mono text-xs text-electric-bright">
              {currentStage.sample}
            </div>
          </div>
        </div>
      )}

      {/* Demo 2: Prompt Engineering */}
      {activeTab === 'prompt' && (
        <div className="glass-panel rounded-2xl p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <h3 className="font-display text-lg font-semibold text-ink-primary">
              Prompt Engineering Playground
            </h3>
            <span className="rounded border border-electric/30 bg-electric/10 px-2.5 py-0.5 text-[11px] text-electric-bright">
              {promptMode ? `Mode: ${promptMode}` : 'Backend Connected'}
            </span>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-ink-secondary">
                  System Prompt
                </label>
                <textarea
                  rows={3}
                  value={systemPrompt}
                  onChange={(e) => setSystemPrompt(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-700/80 bg-navy-950/80 p-3 text-xs text-ink-primary focus:border-cyan-accent focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-ink-secondary">
                  User Prompt
                </label>
                <textarea
                  rows={3}
                  value={userPrompt}
                  onChange={(e) => setUserPrompt(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-700/80 bg-navy-950/80 p-3 text-xs text-ink-primary focus:border-cyan-accent focus:outline-none"
                />
              </div>

              <div>
                <label className="flex items-center justify-between text-xs font-medium text-ink-secondary">
                  <span>Temperature</span>
                  <span className="font-mono text-cyan-accent">{temperature}</span>
                </label>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.1}
                  value={temperature}
                  onChange={(e) => setTemperature(parseFloat(e.target.value))}
                  className="mt-1 w-full accent-cyan-400"
                />
              </div>

              <button
                type="button"
                onClick={handleRunPrompt}
                disabled={promptLoading}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-electric to-cyan-accent px-4 py-2.5 text-xs font-semibold text-obsidian"
              >
                <Play className="h-3.5 w-3.5" />
                {promptLoading ? 'Running...' : 'Run Prompt'}
              </button>
            </div>

            <div className="rounded-xl border border-slate-800 bg-navy-950/85 p-4">
              <div className="mb-2 flex items-center gap-2 text-xs font-medium text-cyan-accent">
                <FlaskConical className="h-4 w-4" />
                Model Output
              </div>
              <p className="whitespace-pre-wrap text-xs leading-relaxed text-ink-secondary">
                {promptOutput || 'Adjust prompts or temperature and click "Run Prompt" to inspect the response.'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Demo 3: AI Agent Workflow */}
      {activeTab === 'agent' && (
        <div className="glass-panel rounded-2xl p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <h3 className="font-display text-lg font-semibold text-ink-primary">
              Agent Execution Trace Visualizer
            </h3>
            <span className="rounded border border-cyan-accent/30 bg-cyan-accent/10 px-2.5 py-0.5 text-[11px] text-cyan-soft">
              Simulated Trace
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {AGENT_TRACE_STEPS.map((item, idx) => {
              const active = idx <= agentStepIndex;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setAgentStepIndex(idx)}
                  className={`rounded-xl border p-4 text-left transition ${
                    active
                      ? 'border-cyan-accent/50 bg-navy-900/90 text-ink-primary'
                      : 'border-slate-800 bg-navy-950/60 text-ink-muted'
                  }`}
                >
                  <p className="font-display text-xs font-semibold text-cyan-accent">
                    {item.step}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed">{item.detail}</p>
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex items-center gap-3">
            <button
              type="button"
              onClick={() =>
                setAgentStepIndex((i) => (i + 1) % AGENT_TRACE_STEPS.length)
              }
              className="inline-flex items-center gap-2 rounded-xl bg-electric/20 px-4 py-2 text-xs font-semibold text-electric-bright hover:bg-electric/30"
            >
              <Play className="h-3.5 w-3.5" />
              Step Through Trace
            </button>
          </div>
        </div>
      )}

      {/* Demo 4: Document Intelligence */}
      {activeTab === 'doc' && (
        <div className="glass-panel rounded-2xl p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <h3 className="font-display text-lg font-semibold text-ink-primary">
              Document-Based Question Answering
            </h3>
            <span className="rounded border border-electric/30 bg-electric/10 px-2.5 py-0.5 text-[11px] text-electric-bright">
              {docMode ? `Mode: ${docMode}` : 'Functional QA'}
            </span>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            <div className="space-y-3">
              <label className="block text-xs font-medium text-ink-secondary">
                Source Document Text
              </label>
              <textarea
                rows={6}
                value={docText}
                onChange={(e) => setDocText(e.target.value)}
                className="w-full rounded-xl border border-slate-700/80 bg-navy-950/80 p-3 font-mono text-xs text-ink-primary focus:border-cyan-accent focus:outline-none"
              />
              <input
                type="text"
                value={docQuestion}
                onChange={(e) => setDocQuestion(e.target.value)}
                placeholder="Ask a question about the document..."
                className="w-full rounded-xl border border-slate-700/80 bg-navy-950/80 px-3 py-2.5 text-xs text-ink-primary focus:border-cyan-accent focus:outline-none"
              />
              <button
                type="button"
                onClick={handleRunDocQA}
                disabled={docLoading}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-electric to-cyan-accent px-4 py-2.5 text-xs font-semibold text-obsidian"
              >
                <Play className="h-3.5 w-3.5" />
                {docLoading ? 'Analyzing...' : 'Answer from Document'}
              </button>
            </div>

            <div className="rounded-xl border border-slate-800 bg-navy-950/85 p-4">
              <p className="text-xs font-medium text-cyan-accent">Grounded Answer</p>
              <p className="mt-2 whitespace-pre-wrap text-xs leading-relaxed text-ink-secondary">
                {docAnswer || 'Click "Answer from Document" to extract a grounded answer with citations.'}
              </p>
              {docCitations.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5 border-t border-slate-800 pt-2">
                  {docCitations.map((c, idx) => (
                    <span
                      key={idx}
                      className="rounded bg-cyan-accent/10 px-2 py-0.5 font-mono text-[10px] text-cyan-soft"
                    >
                      {c.source}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
