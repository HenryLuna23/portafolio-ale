/**
 * Tailwind NO define valores propios: todo apunta a las CSS custom properties
 * que publica src/scss/base/_root.scss a partir de src/scss/abstracts/_tokens.scss.
 * Para cambiar un color o un tamaño, edita _tokens.scss.
 */

// Colores en canales RGB para que funcionen los modificadores de opacidad (bg-navy/50).
const color = (name) => `rgb(var(--c-${name}) / <alpha-value>)`;
const colorNames = [
  'navy', 'navy-deep', 'navy-darker', 'navy-mid', 'royal',
  'blue', 'sky', 'cream', 'gold', 'white',
];

/** @type {import('tailwindcss').Config} */
export default {
  // relative: rutas relativas a este archivo (no a la carpeta desde donde se lanza Vite).
  content: { relative: true, files: ['./index.html', './src/**/*.{js,html}'] },
  theme: {
    extend: {
      colors: Object.fromEntries(colorNames.map((n) => [n, color(n)])),
      fontFamily: {
        display: 'var(--font-display)',
        body: 'var(--font-body)',
      },
      fontSize: {
        hero: ['var(--fs-hero)', { lineHeight: '0.85' }],
        display: ['var(--fs-display)', { lineHeight: '1' }],
        number: ['var(--fs-number)', { lineHeight: '0.95' }],
        h2: ['var(--fs-h2)', { lineHeight: '1.15' }],
        h3: ['var(--fs-h3)', { lineHeight: '1.1' }],
        body: ['var(--fs-body)', { lineHeight: '1.6' }],
        eyebrow: ['var(--fs-eyebrow)', { lineHeight: '1.4' }],
        caption: ['var(--fs-caption)', { lineHeight: '1.3' }],
      },
      borderRadius: {
        media: 'var(--radius-media)',
        feature: 'var(--radius-feature)',
      },
      spacing: {
        'title-gap': 'var(--space-title-gap)',
        'step-gap': 'var(--space-step-gap)',
        gutter: 'var(--space-gutter)',
      },
      maxWidth: {
        stage: 'var(--stage-max)',
      },
      height: {
        screen: '100dvh',
      },
      minHeight: {
        screen: '100dvh',
      },
      transitionTimingFunction: {
        'out-soft': 'var(--ease-out)',
        'in-soft': 'var(--ease-in)',
      },
      zIndex: {
        scene: 'var(--z-scene)',
        waves: 'var(--z-waves)',
        ui: 'var(--z-ui)',
      },
    },
  },
  plugins: [],
};
