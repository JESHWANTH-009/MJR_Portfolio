import React from 'react';
import { ArrowRight, FileDown, Github, Linkedin, Sparkles } from 'lucide-react';
import { PROFILE_CONFIG } from '@/data/portfolioData';

interface HeroSectionProps {
  digitalTwinSlot: React.ReactNode;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ digitalTwinSlot }) => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 sm:pt-16 lg:px-8 lg:pt-20"
    >
      <div className="grid items-center gap-10 lg:grid-cols-12">
        {/* Left: Brand Identity & CTAs */}
        <div className="lg:col-span-6">
          {PROFILE_CONFIG.availability.verified && (
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-medium text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              {PROFILE_CONFIG.availability.label}
            </div>
          )}

          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-electric/30 bg-navy-900/80 px-3.5 py-1 text-xs font-medium text-cyan-soft">
            <Sparkles className="h-3.5 w-3.5 text-cyan-accent" />
            {PROFILE_CONFIG.name} • {PROFILE_CONFIG.role}
          </div>

          <h1 className="font-display text-4xl font-bold leading-[1.1] tracking-tight text-ink-primary sm:text-5xl lg:text-6xl">
            <span className="text-gradient-ai">{PROFILE_CONFIG.headline}</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-secondary sm:text-lg">
            {PROFILE_CONFIG.supportingDescription}
          </p>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => scrollTo('projects')}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-electric to-cyan-accent px-5 py-3 text-sm font-semibold text-obsidian transition hover:opacity-90"
            >
              View My Work
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-navy-900/80 px-5 py-3 text-sm font-semibold text-ink-primary transition hover:border-cyan-accent/50"
            >
              Let&apos;s Connect
            </button>

            <a
              href={PROFILE_CONFIG.links.resumeUrl}
              download
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-navy-950/70 px-4 py-3 text-sm font-medium text-ink-secondary transition hover:border-electric/50 hover:text-ink-primary"
            >
              <FileDown className="h-4 w-4 text-cyan-accent" />
              Resume
            </a>
          </div>

          {/* Social Links */}
          <div className="mt-6 flex items-center gap-4">
            <a
              href={PROFILE_CONFIG.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-secondary transition hover:text-cyan-accent"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
            <a
              href={PROFILE_CONFIG.links.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-secondary transition hover:text-cyan-accent"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
          </div>
        </div>

        {/* Right: Interactive 3D Digital Twin */}
        <div className="lg:col-span-6">{digitalTwinSlot}</div>
      </div>
    </section>
  );
};
