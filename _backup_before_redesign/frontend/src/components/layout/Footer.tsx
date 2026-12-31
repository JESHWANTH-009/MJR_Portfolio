import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE_CONFIG } from '@/data/portfolioData';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-800/70 bg-navy-950/70 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div>
          <p className="font-display text-sm font-semibold text-ink-primary">
            {PROFILE_CONFIG.name} — {PROFILE_CONFIG.role}
          </p>
          <p className="text-xs text-ink-muted">
            {PROFILE_CONFIG.headline}
          </p>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={PROFILE_CONFIG.links.github}
            target="_blank"
            rel="noreferrer"
            aria-label="MJ GitHub"
            className="text-ink-secondary transition hover:text-cyan-accent"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={PROFILE_CONFIG.links.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="MJ LinkedIn"
            className="text-ink-secondary transition hover:text-cyan-accent"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${PROFILE_CONFIG.links.email}`}
            aria-label="Email MJ"
            className="text-ink-secondary transition hover:text-cyan-accent"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
};
