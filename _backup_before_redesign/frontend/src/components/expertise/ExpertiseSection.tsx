import React, { useState } from 'react';
import {
  Bot,
  BrainCircuit,
  ChevronDown,
  Cloud,
  Code2,
  Database,
  GitBranch,
  Layers,
  Server,
  Sparkles,
  Terminal,
  Webhook,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '@/data/portfolioData';
import { SectionHeader } from '@/components/ui/SectionHeader';

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  'generative-ai': Sparkles,
  llms: BrainCircuit,
  rag: Layers,
  'ai-agents': Bot,
  'langchain-langgraph': GitBranch,
  'embeddings-vectordb': Database,
  python: Terminal,
  backend: Server,
  'api-development': Webhook,
  frontend: Code2,
  'cloud-deployment': Cloud,
};

export const ExpertiseSection: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>(SKILL_CATEGORIES[0].id);

  return (
    <section id="expertise" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Technical Expertise"
        title="Full-Stack Generative AI Capabilities"
        description="Core engineering domains across LLMs, retrieval pipelines, agent orchestration, backend APIs, and interactive frontends. Proficiency bars are intentionally omitted."
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {SKILL_CATEGORIES.map((category) => {
          const Icon = CATEGORY_ICONS[category.id] || Sparkles;
          const isOpen = expandedId === category.id;

          return (
            <div
              key={category.id}
              className="glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-5"
            >
              <div>
                <button
                  type="button"
                  onClick={() => setExpandedId(isOpen ? null : category.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-start justify-between gap-3 text-left"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-cyan-accent/25 bg-navy-800 text-cyan-accent">
                      <Icon className="h-4 w-4" />
                    </span>
                    <h3 className="font-display text-base font-semibold text-ink-primary">
                      {category.name}
                    </h3>
                  </div>
                  <ChevronDown
                    className={`mt-1 h-4 w-4 shrink-0 text-ink-muted transition-transform ${
                      isOpen ? 'rotate-180 text-cyan-accent' : ''
                    }`}
                  />
                </button>

                <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                  {category.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {category.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-700/70 bg-navy-950/70 px-2.5 py-1 font-mono text-[11px] text-ink-secondary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {isOpen && (
                <div className="mt-4 border-t border-slate-800/80 pt-3 text-xs leading-relaxed text-cyan-soft/90">
                  {category.details}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
