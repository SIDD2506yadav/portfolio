/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Theme tokens, defined in src/styles/tokens.css
        canvas: 'rgb(var(--color-canvas) / <alpha-value>)',
        surface: 'rgb(var(--color-surface) / <alpha-value>)',
        content: 'rgb(var(--color-content) / <alpha-value>)',
        muted: 'rgb(var(--color-muted) / <alpha-value>)',
        outline: 'rgb(var(--color-outline) / <alpha-value>)',
        accent: 'rgb(var(--color-accent) / <alpha-value>)',
        'on-accent': 'rgb(var(--color-on-accent) / <alpha-value>)',
        'accent-text': 'rgb(var(--color-accent-text) / <alpha-value>)',
        grid: 'rgb(var(--color-grid) / <alpha-value>)',
        slab: 'rgb(var(--color-slab) / <alpha-value>)',
        'on-slab': 'rgb(var(--color-on-slab) / <alpha-value>)',
        'slab-muted': 'rgb(var(--color-slab-muted) / <alpha-value>)',
        'slab-accent': 'rgb(var(--color-slab-accent) / <alpha-value>)',
      },
      fontFamily: {
        sans: ['var(--font-sans)'],
        code: ['var(--font-code)'],
      },
      borderRadius: { control: 'var(--radius-control)', panel: 'var(--radius-panel)' },
      transitionDuration: {
        fast: 'var(--duration-fast)',
        base: 'var(--duration-base)',
        slow: 'var(--duration-slow)',
      },
      transitionTimingFunction: { out: 'var(--ease-out)' },
    },
  },
  plugins: [],
}
