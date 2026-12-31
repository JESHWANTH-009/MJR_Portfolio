import { PROJECTS, TIMELINE } from './portfolio';

const showDrafts = import.meta.env.DEV;
export const visibleProjects = PROJECTS.filter((p) => showDrafts || !p.draft);
export const visibleTimeline = TIMELINE.filter((t) => showDrafts || !t.draft);

export const GROUP_COLOR = {
  ai: '#A48BFF',
  backend: '#5B8CFF',
  frontend: '#5FE3F5',
  cloud: '#C6D3FF',
} as const;
