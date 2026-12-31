import React from 'react';
import { Compass, Cpu, Lightbulb, Target } from 'lucide-react';
import { PROFILE_CONFIG } from '@/data/portfolioData';
import { SectionHeader } from '@/components/ui/SectionHeader';

const ABOUT_CARDS = [
  {
    key: 'intro',
    title: 'Engineering Identity',
    icon: Compass,
    body: PROFILE_CONFIG.about.intro,
  },
  {
    key: 'journey',
    title: 'Generative AI Journey',
    icon: Cpu,
    body: PROFILE_CONFIG.about.journey,
  },
  {
    key: 'mindset',
    title: 'Problem-Solving Mindset',
    icon: Lightbulb,
    body: PROFILE_CONFIG.about.mindset,
  },
  {
    key: 'goals',
    title: 'Professional Goals',
    icon: Target,
    body: PROFILE_CONFIG.about.goals,
  },
];

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-5">
          <SectionHeader
            eyebrow="About MJ"
            title="Bridging Research-Grade AI with Production Systems"
            description="Focused on building intelligent applications that are grounded, measurable, and genuinely useful."
          />

          <div className="glass-panel rounded-2xl p-6">
            <p className="text-xs font-medium uppercase tracking-wider text-cyan-accent">
              Content Integrity Notice
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              Personal biography fields are currently marked with explicit placeholders until MJ supplies verified background details.
            </p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
          {ABOUT_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <article
                key={card.key}
                className="glass-panel glass-panel-hover rounded-2xl p-6"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-electric/30 bg-electric/10 text-electric-bright">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-semibold text-ink-primary">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {card.body}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
