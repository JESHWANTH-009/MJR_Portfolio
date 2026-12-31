import React from 'react';
import { Award, Briefcase, GraduationCap, Milestone } from 'lucide-react';
import { EXPERIENCE_TIMELINE } from '@/data/portfolioData';
import { SectionHeader } from '@/components/ui/SectionHeader';

const TYPE_ICONS = {
  employment: Briefcase,
  education: GraduationCap,
  certification: Award,
  milestone: Milestone,
};

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Experience & Achievements"
        title="Career, Education & Milestones"
        description="Verified timeline entries. Placeholder entries are clearly marked until MJ supplies confirmed history."
      />

      <div className="relative space-y-6 border-l border-slate-800 pl-6 sm:pl-8">
        {EXPERIENCE_TIMELINE.map((item) => {
          const Icon = TYPE_ICONS[item.type];
          return (
            <div key={item.id} className="relative">
              <span className="absolute -left-[35px] top-5 flex h-6 w-6 items-center justify-center rounded-full border border-cyan-accent/40 bg-navy-900 text-cyan-accent sm:-left-[43px]">
                <Icon className="h-3.5 w-3.5" />
              </span>

              <div className="glass-panel rounded-2xl p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-medium uppercase tracking-wider text-cyan-accent">
                      {item.type}
                    </span>
                    <h3 className="font-display text-lg font-semibold text-ink-primary">
                      {item.title}
                    </h3>
                    <p className="text-sm text-ink-secondary">{item.organization}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {item.isPlaceholder && (
                      <span className="rounded border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-[10px] text-amber-300">
                        Placeholder
                      </span>
                    )}
                    <span className="rounded-full border border-slate-700/70 bg-navy-950/70 px-3 py-1 font-mono text-xs text-ink-secondary">
                      {item.period}
                    </span>
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                  {item.description}
                </p>

                <ul className="mt-3 space-y-1 text-xs text-ink-muted">
                  {item.highlights.map((h) => (
                    <li key={h}>• {h}</li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
