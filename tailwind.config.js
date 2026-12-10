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
        stone:     '#8A7968',
        taupe:     '#B5A898',
        // ── Accent ───────────────────────────────────────────────
        amber: {
          DEFAULT: '#D98A1C',
          light:   '#E8A84A',
          dark:    '#B56F12',
        },
        // ── Legacy aliases (kept so other pages don't break) ─────
        navy: {
          50:  '#eef1f8',
          100: '#d5dcee',
          200: '#aab9dd',
          300: '#7f96cc',
          400: '#5473bb',
          500: '#3a5aaa',
          600: '#2d4788',
          700: '#1B2F5E',
          800: '#162549',
          900: '#101b35',
        },
        gold: {
          50:  '#fdf8ef',
          100: '#f8edcf',
          200: '#f1db9f',
          300: '#e9c56f',
          400: '#D98A1C',
          500: '#b8893a',
          600: '#9c722e',
          700: '#7f5b22',
          800: '#624416',
          900: '#452d0a',
        },
        cream: '#F6F6F4',
      },
      fontFamily: {
        // Display / headings — Plus Jakarta Sans
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        // Body
        sans:    ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        // Legacy serif kept for other pages
        serif:   ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-2xl': ['clamp(2.5rem,  7vw, 6rem)',   { lineHeight: '1.0',  letterSpacing: '-0.03em' }],
        'display-xl':  ['clamp(2rem,    6vw, 5rem)',   { lineHeight: '1.05', letterSpacing: '-0.03em' }],
        'display-lg':  ['clamp(1.75rem, 4.5vw, 3.75rem)', { lineHeight: '1.1',  letterSpacing: '-0.025em' }],
        'display-md':  ['clamp(1.5rem,  3vw, 2.5rem)', { lineHeight: '1.15', letterSpacing: '-0.02em' }],
        'display-sm':  ['clamp(1.125rem,2vw, 1.5rem)', { lineHeight: '1.25', letterSpacing: '-0.01em' }],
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
