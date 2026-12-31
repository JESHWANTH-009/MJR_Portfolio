/** Small TF-IDF + cosine ranker. Used by the hero, the demo and the serverless function. */
const STOP = new Set(
  'a an and are as at be been but by can could did do does for from had has have he her his how i if in into is it its me my of on or our she so tell than that the their them then there these they this to us was we were what when where which who why will with would you your'.split(' '),
);

const stem = (w: string) =>
  w.length > 5 && w.endsWith('ing') ? w.slice(0, -3)
  : w.length > 4 && w.endsWith('ed') ? w.slice(0, -2)
  : w.length > 3 && w.endsWith('s') && !w.endsWith('ss') ? w.slice(0, -1)
  : w;

export function tokenize(text: string): string[] {
  return (text.toLowerCase().match(/[a-z0-9]+/g) ?? []).filter((w) => !STOP.has(w)).map(stem);
}

const count = (tokens: string[]) => {
  const m = new Map<string, number>();
  for (const t of tokens) m.set(t, (m.get(t) ?? 0) + 1);
  return m;
};

/** Returns a 0–1 similarity for every document, in input order. */
export function scoreAll(query: string, docs: string[]): number[] {
  const bags = docs.map((d) => count(tokenize(d)));
  const df = new Map<string, number>();
  for (const bag of bags) for (const t of bag.keys()) df.set(t, (df.get(t) ?? 0) + 1);
  const idf = (t: string) => Math.log(1 + docs.length / (1 + (df.get(t) ?? 0)));
  const weigh = (bag: Map<string, number>) =>
    new Map([...bag].map(([t, n]) => [t, (1 + Math.log(n)) * idf(t)] as const));
  const norm = (v: Map<string, number>) => Math.sqrt([...v.values()].reduce((s, x) => s + x * x, 0));

  const q = weigh(count(tokenize(query)));
  const qn = norm(q);
  return bags.map((bag) => {
    const d = weigh(bag);
    const dn = norm(d);
    if (!qn || !dn) return 0;
    let dot = 0;
    for (const [t, w] of q) dot += w * (d.get(t) ?? 0);
    return dot / (qn * dn);
  });
}
