import { FACTS } from '../data/portfolio';
import type { Fact } from '../types/portfolio';
import { scoreAll } from './retrieval';

export interface Hit {
  fact: Fact;
  score: number;
}

export function findFacts(question: string, limit = 3): Hit[] {
  // Bare "who are you" style questions contain only stop words.
  if (/\bwho\b.*\b(you|mj)\b|about (you|yourself|mj)\b/i.test(question)) {
    return FACTS.filter((f) => f.id === 'who').map((fact) => ({ fact, score: 1 }));
  }
  const scores = scoreAll(question, FACTS.map((f) => `${f.label} ${f.label} ${f.text} ${f.keywords}`));
  const ranked = FACTS.map((fact, i) => ({ fact, score: scores[i] }))
    .filter((h) => h.score > 0.06)
    .sort((a, b) => b.score - a.score);
  return ranked.filter((h) => h.score > ranked[0].score * 0.4).slice(0, limit);
}

export const NO_MATCH =
  'Nothing in this portfolio covers that. Try asking about retrieval, agents, projects or how to get in touch.';
