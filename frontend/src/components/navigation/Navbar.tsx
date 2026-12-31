import React, { useState } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useScrollSpy } from '@/hooks/useScrollSpy';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'projects', label: 'Projects' },
  { id: 'ai-lab', label: 'AI Lab' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const activeSection = useScrollSpy(
    NAV_ITEMS.map((item) => item.id),
    150
  );

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate(`/#${id}`);
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/70 bg-obsidian/80 backdrop-blur-xl">
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8"
      >
        {/* MJ Brand Logo */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="group flex items-center gap-2.5 text-left focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-cyan-accent/40 bg-navy-900 font-display text-sm font-bold tracking-wider text-cyan-accent shadow-[0_0_20px_rgba(34,211,238,0.12)] transition group-hover:border-cyan-accent">
            MJ
          </span>
          <div className="hidden sm:block">
            <span className="block font-display text-sm font-semibold text-ink-primary">
              MJ
            </span>
            <span className="block text-[11px] text-ink-secondary">
              Generative AI Engineer
            </span>
          </div>
        </button>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = location.pathname === '/' && activeSection === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`relative rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-cyan-accent'
                      : 'text-ink-secondary hover:text-ink-primary'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-electric to-cyan-accent" />
                  )}
                </button>
              </li>
            );
          })}
        </ul>

        {/* Right CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => handleNavClick('contact')}
            className="hidden items-center gap-1.5 rounded-lg bg-gradient-to-r from-electric to-cyan-accent px-4 py-2 text-xs font-semibold text-obsidian transition hover:opacity-90 sm:inline-flex"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Let&apos;s Connect
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="rounded-lg border border-slate-700/70 bg-navy-900/80 p-2 text-ink-primary md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-800/80 bg-navy-950/95 px-4 py-4 backdrop-blur-xl md:hidden">
          <ul className="space-y-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className="block w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium text-ink-secondary transition hover:bg-navy-800/70 hover:text-ink-primary"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => handleNavClick('contact')}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-electric to-cyan-accent px-4 py-2.5 text-sm font-semibold text-obsidian"
          >
            <Sparkles className="h-4 w-4" />
            Let&apos;s Connect
          </button>
        </div>
      )}
    </header>
  );
};
