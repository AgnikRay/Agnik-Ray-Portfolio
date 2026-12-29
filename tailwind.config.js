/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        carbon: {
          950: '#0a0c0e',
          900: '#101318',
          850: '#141920',
          800: '#1a2029',
          700: '#272f3b',
        },
        hud: {
          cyan: '#ff5c28',    // Flight-Test Vermilion / Signal Orange (primary accent)
          sky: '#e5dcd0',     // Warm Machined Titanium (secondary light accent)
          amber: '#d4b886',   // Anodized Champagne / Sand (technical accent)
          emerald: '#68b896', // Muted Instrument Sage (status)
        },
        paper: {
          50: '#f3efe6',      // Warm off-white primary ink
          200: '#d6d1c6',     // Soft titanium ink
          400: '#989fa8',     // Muted slate ink
          500: '#6e7682',     // Hairline / label ink
        },
      },
      fontFamily: {
        display: ['"Barlow Condensed"', '"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        sans: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        'hud-cyan': '0 0 28px rgba(255, 92, 40, 0.16)',
        'hud-amber': '0 0 24px rgba(212, 184, 134, 0.14)',
      },
    },
  },
  plugins: [],
};
