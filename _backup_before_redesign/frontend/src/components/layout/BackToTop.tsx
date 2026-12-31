import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export const BackToTop: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-6 left-6 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-slate-700/70 bg-navy-900/90 text-ink-secondary backdrop-blur-md transition hover:border-cyan-accent/50 hover:text-cyan-accent"
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  );
};
