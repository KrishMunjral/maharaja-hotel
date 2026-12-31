/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: 'rgb(var(--rgb-ivory) / <alpha-value>)',
        alabaster: 'rgb(var(--rgb-alabaster) / <alpha-value>)',
        paper: 'rgb(var(--rgb-paper) / <alpha-value>)',
        charcoal: {
          DEFAULT: 'rgb(var(--rgb-charcoal) / <alpha-value>)',
          soft: 'rgb(var(--rgb-charcoal-soft) / <alpha-value>)',
        },
        stone: {
          border: 'rgb(var(--rgb-stone-border) / <alpha-value>)',
          muted: 'rgb(var(--rgb-stone-muted) / <alpha-value>)',
        },
        espresso: 'rgb(var(--rgb-espresso) / <alpha-value>)',
        umber: 'rgb(var(--rgb-umber) / <alpha-value>)',
        burgundy: {
          DEFAULT: 'rgb(var(--rgb-burgundy) / <alpha-value>)',
          dark: 'rgb(var(--rgb-burgundy-dark) / <alpha-value>)',
          light: 'rgb(var(--rgb-burgundy-light) / <alpha-value>)',
        },
        brass: {
          DEFAULT: 'rgb(var(--rgb-brass) / <alpha-value>)',
          text: 'rgb(var(--rgb-brass-text) / <alpha-value>)',
          light: 'rgb(var(--rgb-brass-light) / <alpha-value>)',
          pale: 'rgb(var(--rgb-brass-pale) / <alpha-value>)',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'Cambria', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      letterSpacing: {
        editorial: '0.18em',
        wideLabel: '0.14em',
      },
      maxWidth: {
        editorial: '1320px',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
