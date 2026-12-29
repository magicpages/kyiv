/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./*.hbs', './partials/**/*.hbs', './members/**/*.hbs', './assets/js/**/*.js'],
  theme: {
    extend: {
      // Every colour is a CSS variable set in screen.css. The palette is derived
      // from Ghost's accent colour, so one owner setting drives the whole theme.
      colors: {
        page: 'var(--color-page)',
        paper: 'var(--color-paper)',
        tint: 'var(--color-tint)',
        deep: 'var(--color-deep)',
        ink: 'var(--color-ink)',
        body: 'var(--color-body)',
        muted: 'var(--color-muted)',
        rule: 'var(--color-rule)',
        accent: 'var(--color-accent)',
        'accent-large': 'var(--color-accent-large)',
        'accent-small': 'var(--color-accent-small)',
        soft: 'var(--color-soft)',
        'on-deep': 'var(--color-on-deep)',
        'on-deep-muted': 'var(--color-on-deep-muted)',
      },
      fontFamily: {
        serif: ["var(--gh-font-heading, 'Fraunces')", 'Georgia', 'serif'],
        sans: ["var(--gh-font-body, 'DM Sans')", 'system-ui', 'sans-serif'],
        mono: ["'DM Mono'", 'ui-monospace', 'monospace'],
      },
      maxWidth: {
        wrap: '1248px',
        read: '720px',
      },
    },
  },
  plugins: [],
};
