import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ExternalLink, Github, Presentation } from 'lucide-react';
import { PROJECTS } from '@/data/portfolioData';
import { ProjectItem } from '@/types/portfolio';
import { SectionHeader } from '@/components/ui/SectionHeader';

interface ProjectsSectionProps {
  onPresentProject?: (project: ProjectItem) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onPresentProject }) => {
  const categories = ['All', ...Array.from(new Set(PROJECTS.map((p) => p.category)))];
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filtered =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Featured Projects"
        title="Applied Generative AI Engineering"
        description="Explore system architectures, problem statements, and interactive project presentations powered by MJ's Digital Twin."
      />

      {/* Category Filter */}
      <div className="mb-8 flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
              selectedCategory === cat
                ? 'border-cyan-accent bg-cyan-accent/15 text-cyan-soft'
                : 'border-slate-700/70 bg-navy-900/60 text-ink-secondary hover:border-slate-500'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Project Cards */}
      <div className="grid gap-6 lg:grid-cols-3">
        {filtered.map((project) => (
          <article
            key={project.id}
            className="glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-6"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-md border border-electric/30 bg-electric/10 px-2.5 py-1 text-[11px] font-medium text-electric-bright">
                  {project.category}
                </span>
                {project.isPlaceholder && (
                  <span className="rounded-md border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-[10px] font-medium text-amber-300">
                    Template Placeholder
                  </span>
                )}
              </div>

              <h3 className="mt-4 font-display text-xl font-semibold text-ink-primary">
                {project.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                {project.overview}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-slate-700/70 bg-navy-950/80 px-2 py-0.5 font-mono text-[11px] text-ink-secondary"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 pt-4">
              <div className="flex items-center gap-2">
                <Link
                  to={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1 rounded-lg bg-electric/20 px-3 py-1.5 text-xs font-semibold text-electric-bright transition hover:bg-electric/30"
                >
                  Details &amp; Architecture
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>

                {onPresentProject && (
                  <button
                    type="button"
                    onClick={() => onPresentProject(project)}
                    className="inline-flex items-center gap-1 rounded-lg border border-cyan-accent/30 bg-cyan-accent/10 px-3 py-1.5 text-xs font-semibold text-cyan-soft transition hover:bg-cyan-accent/20"
                  >
                    <Presentation className="h-3.5 w-3.5" />
                    Twin Explain
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${project.title} GitHub`}
                  className="rounded-lg border border-slate-700/70 p-1.5 text-ink-secondary transition hover:border-cyan-accent/50 hover:text-cyan-accent"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={project.liveDemoUrl}
                  aria-label={`${project.title} Demo`}
                  className="rounded-lg border border-slate-700/70 p-1.5 text-ink-secondary transition hover:border-cyan-accent/50 hover:text-cyan-accent"
                >
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
