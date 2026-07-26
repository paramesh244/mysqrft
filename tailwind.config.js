/** @type {import('tailwindcss').Config} */
// NOTE: Under Tailwind v4 the source of truth is the `@theme` block in
// src/styles/globals.css. This file is kept only for editor tooling and is
// aligned to the "Dusk" palette so the two never disagree.
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: '#0E1116',
        surface: '#14171C',
        raised: '#1C212A',
        hover: '#232A34',
        linen: '#E7E2D8',
        muted: '#9AA1AC',
        amber: '#F2C879',
        'amber-deep': '#E8B15C',
        ember: '#C97B54',
        brand: {
          primary: '#F2C879',
          secondary: '#E8B15C',
          accent: '#F2C879',
          dark: '#0E1116',
          light: '#E7E2D8',
        },
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(0,0,0,0.55)',
        deep: '0 32px 64px -24px rgba(0,0,0,0.7)',
        glass: '0 8px 32px -8px rgba(0,0,0,0.5)',
        glow: '0 0 48px -10px rgba(242,200,121,0.35)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Fraunces', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}
