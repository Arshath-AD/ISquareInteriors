/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // ── Core editorial palette ────────────────────────────────
        alabaster: '#F6F6F4',
        offwhite:  '#FFFFFF',
        obsidian:  '#121212',
        charcoal:  '#1E1E1E',
        stone:     '#6B5D4F', // darkened warm stone for WCAG AA contrast on alabaster/white
        taupe:     '#B5A898',
        // ── Accent ───────────────────────────────────────────────
        amber: {
          DEFAULT: '#D98A1C',
          light:   '#E8A84A',
          dark:    '#9A5B0C',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans:    ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-2xl': ['clamp(2.5rem,  7vw, 6rem)',      { lineHeight: '1.0',  letterSpacing: '-0.03em' }],
        'display-xl':  ['clamp(2rem,    6vw, 5rem)',      { lineHeight: '1.05', letterSpacing: '-0.03em' }],
        'display-lg':  ['clamp(1.75rem, 4.5vw, 3.75rem)', { lineHeight: '1.1',  letterSpacing: '-0.025em' }],
        'display-md':  ['clamp(1.5rem,  3vw, 2.5rem)',    { lineHeight: '1.15', letterSpacing: '-0.02em' }],
        'display-sm':  ['clamp(1.125rem,2vw, 1.5rem)',    { lineHeight: '1.25', letterSpacing: '-0.01em' }],
      },
      letterSpacing: {
        micro: '0.22em',
        wide:  '0.08em',
      },
      transitionTimingFunction: {
        elegant: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      },
      animation: {
        'fade-up':  'fadeUp 0.75s ease forwards',
        'fade-in':  'fadeIn 0.5s ease forwards',
        'slide-in': 'slideIn 0.6s ease forwards',
      },
      keyframes: {
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(28px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideIn: {
          '0%':   { opacity: '0', transform: 'translateX(-20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [],
};
