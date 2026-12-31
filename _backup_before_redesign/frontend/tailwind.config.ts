import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#040711',
        navy: {
          950: '#060A17',
          900: '#0A1024',
          800: '#101836',
          700: '#17224A',
        },
        electric: {
          DEFAULT: '#3B82F6',
          bright: '#60A5FA',
          deep: '#1D4ED8',
        },
        cyan: {
          accent: '#22D3EE',
          soft: '#67E8F9',
        },
        violet: {
          accent: '#8B5CF6',
          soft: '#A78BFA',
        },
        ink: {
          primary: '#F8FAFC',
          secondary: '#94A3B8',
          muted: '#64748B',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'grid-fine':
          'linear-gradient(to right, rgba(148, 163, 184, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.06) 1px, transparent 1px)',
        'radial-glow':
          'radial-gradient(circle at 50% 0%, rgba(59, 130, 246, 0.16), transparent 60%)',
      },
      backgroundSize: {
        'grid-40': '40px 40px',
      },
    },
  },
  plugins: [],
};

export default config;
