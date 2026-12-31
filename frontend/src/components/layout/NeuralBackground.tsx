import React from 'react';

/**
 * Subtle futuristic neural network + fine grid backdrop.
 * Purely decorative (aria-hidden), lightweight, and non-distracting.
 */
export const NeuralBackground: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-obsidian"
    >
      {/* Fine grid */}
      <div className="absolute inset-0 bg-grid-fine bg-grid-40 opacity-70" />

      {/* Ambient radial gradients */}
      <div className="absolute -top-40 left-1/2 h-[540px] w-[860px] -translate-x-1/2 rounded-full bg-electric/10 blur-[130px]" />
      <div className="absolute bottom-0 right-0 h-[420px] w-[520px] rounded-full bg-violet-accent/10 blur-[140px]" />

      {/* Connected AI nodes SVG */}
      <svg
        className="absolute inset-0 h-full w-full opacity-20"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="nodeLine" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <g stroke="url(#nodeLine)" strokeWidth="1">
          <line x1="8%" y1="18%" x2="24%" y2="34%" />
          <line x1="24%" y1="34%" x2="42%" y2="20%" />
          <line x1="42%" y1="20%" x2="68%" y2="30%" />
          <line x1="68%" y1="30%" x2="88%" y2="16%" />
          <line x1="24%" y1="34%" x2="18%" y2="62%" />
          <line x1="68%" y1="30%" x2="76%" y2="64%" />
        </g>
        <g fill="#22D3EE">
          <circle cx="8%" cy="18%" r="2.5" opacity="0.6" />
          <circle cx="24%" cy="34%" r="3" opacity="0.5" />
          <circle cx="42%" cy="20%" r="2" opacity="0.5" />
          <circle cx="68%" cy="30%" r="3" opacity="0.6" />
          <circle cx="88%" cy="16%" r="2.5" opacity="0.5" />
          <circle cx="18%" cy="62%" r="2" opacity="0.4" />
          <circle cx="76%" cy="64%" r="2.5" opacity="0.45" />
        </g>
      </svg>
    </div>
  );
};
