/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'luxe-gold': '#C8A82E',
        'luxe-champagne': '#E8D9B8',
        'luxe-surface': '#181310',
      },
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
        display: ['Bodoni Moda', 'serif'],
      },
      boxShadow: {
        luxe: '0 22px 48px rgba(0, 0, 0, 0.45)',
      },
    },
  },
  plugins: [],
}

