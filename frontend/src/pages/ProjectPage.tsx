import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Github } from 'lucide-react';
import { PROJECTS } from '@/data/portfolioData';
import { ArchitectureExplorer } from '@/components/architecture/ArchitectureExplorer';
import { DigitalTwinPresenter } from '@/components/digital-twin/DigitalTwinPresenter';

export const ProjectPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-24 text-center">
        <h1 className="font-display text-3xl font-bold text-ink-primary">
          Project Not Found
        </h1>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-electric px-5 py-2.5 text-sm font-semibold text-obsidian"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Portfolio
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <Link
        to="/#projects"
        className="inline-flex items-center gap-2 text-xs font-medium text-ink-secondary transition hover:text-cyan-accent"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Projects
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-12">
        {/* Left: Project Details + Interactive Architecture */}
        <div className="space-y-8 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md border border-electric/30 bg-electric/10 px-2.5 py-1 text-xs font-medium text-electric-bright">
                {project.category}
              </span>
              {project.isPlaceholder && (
                <span className="rounded-md border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-xs text-amber-300">
                  Template Placeholder
                </span>
              )}
            </div>

            <h1 className="mt-3 font-display text-3xl font-bold text-ink-primary sm:text-4xl">
              {project.title}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-ink-secondary">
              {project.overview}
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-navy-900 px-4 py-2 text-xs font-semibold text-ink-primary hover:border-cyan-accent/50"
              >
                <Github className="h-4 w-4" />
                View Source
              </a>
              <a
                href={project.liveDemoUrl}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-electric to-cyan-accent px-4 py-2 text-xs font-semibold text-obsidian"
              >
                <ExternalLink className="h-4 w-4" />
                Live Demo
              </a>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="glass-panel rounded-2xl p-5">
              <h2 className="font-display text-sm font-semibold text-cyan-accent">
                Problem Statement
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                {project.problemStatement}
              </p>
            </div>
            <div className="glass-panel rounded-2xl p-5">
              <h2 className="font-display text-sm font-semibold text-cyan-accent">
                Solution
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                {project.solution}
              </p>
            </div>
          </div>

          <ArchitectureExplorer
            nodes={project.architectureNodes}
            summary={project.architectureSummary}
          />

          <div className="glass-panel rounded-2xl p-6">
            <h2 className="font-display text-base font-semibold text-ink-primary">
              Implementation &amp; Verified Outcomes
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-ink-secondary">
              {project.implementationDetails.map((d) => (
                <li key={d}>• {d}</li>
              ))}
              {project.verifiedResults.map((r) => (
                <li key={r} className="text-cyan-soft">
                  ✓ {r}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right: Digital Twin Project Presentation Mode */}
        <div className="lg:col-span-5">
          <div className="sticky top-24">
            <DigitalTwinPresenter externalProject={project} />
          </div>
        </div>
      </div>
    </main>
  );
};
