import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        serif: ['"Newsreader"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      colors: {
        paper: 'var(--bg-paper)',
        surface: 'var(--bg-surface)',
        elevated: 'var(--bg-elevated)',
        ink: {
          DEFAULT: 'var(--ink-primary)',
          muted: 'var(--ink-secondary)',
          subtle: 'var(--ink-subtle)',
        },
        border: 'var(--border-hairline)',
        accent: {
          terracotta: 'var(--accent-terracotta)',
          gold: 'var(--accent-gold)',
          sage: 'var(--accent-sage)',
          indigo: 'var(--accent-indigo)',
        },
      },
      boxShadow: {
        folio: '0 24px 60px -24px rgba(29, 25, 22, 0.16), 0 2px 10px -2px rgba(29, 25, 22, 0.06)',
        'folio-dark': '0 28px 70px -24px rgba(0, 0, 0, 0.65), 0 2px 12px -2px rgba(0, 0, 0, 0.4)',
      },
    },
  },
  plugins: [],
};

export default config;
