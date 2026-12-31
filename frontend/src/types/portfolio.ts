/** The four areas of work. Each has one colour, used everywhere on the site. */
export type Group = 'ai' | 'backend' | 'frontend' | 'cloud';

export interface Stage {
  name: string;
  detail: string;
  tech: string[];
}

export interface Project {
  slug: string;
  title: string;
  /** One sentence: what it does and for whom. */
  summary: string;
  problem: string;
  approach: string;
  stages: Stage[];
  stack: string[];
  /** Measured outcomes only. Leave empty to hide the section. */
  results: string[];
  /** Built-in illustration, used until `image` is set. */
  visual: 'retrieval' | 'agent' | 'document';
  /** Optional screenshot in /public, e.g. '/projects/my-app.png'. */
  image?: string;
  imageAlt?: string;
  githubUrl: string;
  demoUrl: string;
  /** Drafts are visible with `npm run dev` and left out of production builds. */
  draft?: boolean;
}

export interface SkillGroup {
  id: Group;
  name: string;
  summary: string;
  skills: string[];
}

export interface TimelineEntry {
  kind: 'Work' | 'Education' | 'Certification';
  title: string;
  organization: string;
  period: string;
  description: string;
  draft?: boolean;
}

/** One thing the assistant can answer about, and one labelled point in the hero map. */
export interface Fact {
  id: string;
  label: string;
  group: Group;
  text: string;
  keywords: string;
}
