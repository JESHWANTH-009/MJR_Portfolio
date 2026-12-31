import React, { useState } from 'react';
import { ArrowRight, Cpu } from 'lucide-react';
import { ArchitectureNode } from '@/types/portfolio';

interface ArchitectureExplorerProps {
  nodes: ArchitectureNode[];
  summary: string;
}

export const ArchitectureExplorer: React.FC<ArchitectureExplorerProps> = ({
  nodes,
  summary,
}) => {
  const [selectedId, setSelectedId] = useState<string>(nodes[0]?.id || '');
  const selected = nodes.find((n) => n.id === selectedId) || nodes[0];

  if (!nodes.length) return null;

  return (
    <div className="glass-panel rounded-2xl p-6">
      <div className="mb-4 flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-cyan-accent">
            Interactive Architecture Explorer
          </p>
          <p className="mt-1 text-sm text-ink-secondary">{summary}</p>
        </div>
      </div>

      {/* Pipeline Flow */}
      <div className="mt-5 flex flex-wrap items-center gap-2">
        {nodes.map((node, index) => {
          const isSelected = node.id === selected?.id;
          return (
            <React.Fragment key={node.id}>
              <button
                type="button"
                onClick={() => setSelectedId(node.id)}
                className={`flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-left transition ${
                  isSelected
                    ? 'border-cyan-accent bg-electric/15 text-ink-primary shadow-[0_0_16px_rgba(34,211,238,0.16)]'
                    : 'border-slate-700/70 bg-navy-900/70 text-ink-secondary hover:border-slate-500'
                }`}
              >
                <Cpu className={`h-4 w-4 shrink-0 ${isSelected ? 'text-cyan-accent' : 'text-ink-muted'}`} />
                <div>
                  <span className="block font-display text-xs font-semibold">
                    {node.label}
                  </span>
                  <span className="block text-[10px] text-ink-muted">{node.role}</span>
                </div>
              </button>
              {index < nodes.length - 1 && (
                <ArrowRight className="hidden h-4 w-4 text-ink-muted sm:block" />
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Selected Node Inspector */}
      {selected && (
        <div className="mt-5 rounded-xl border border-slate-800 bg-navy-950/80 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="font-display text-sm font-semibold text-ink-primary">
              {selected.label} — <span className="text-cyan-accent">{selected.role}</span>
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {selected.tech.map((t) => (
                <span
                  key={t}
                  className="rounded border border-cyan-accent/25 bg-cyan-accent/10 px-2 py-0.5 font-mono text-[11px] text-cyan-soft"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
            {selected.description}
          </p>
        </div>
      )}
    </div>
  );
};
