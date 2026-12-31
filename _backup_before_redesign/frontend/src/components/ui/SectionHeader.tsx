import React from 'react';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  description,
}) => {
  return (
    <div className="mb-12 max-w-2xl">
      <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-cyan-accent/25 bg-navy-900/80 px-3 py-1 text-xs font-medium uppercase tracking-widest text-cyan-accent">
        <span className="h-1.5 w-1.5 rounded-full bg-cyan-accent" />
        {eyebrow}
      </div>
      <h2 className="font-display text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base leading-relaxed text-ink-secondary">
          {description}
        </p>
      )}
    </div>
  );
};
