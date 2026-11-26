/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          purple: '#6C4CF1',
          deep: '#4F35D5',
          electric: '#38BDF8',
          mint: '#14B8A6',
          darkBg: '#0B1020',
          darkSurface: '#151C30',
        },
      },
      fontFamily: {
        sans: ['Inter', 'Noto Sans Tamil', 'sans-serif'],
        heading: ['Sora', 'Space Grotesk', 'sans-serif'],
        tamil: ['Noto Sans Tamil', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        card: '0 10px 25px -5px rgba(108, 76, 241, 0.08), 0 8px 10px -6px rgba(108, 76, 241, 0.04)',
        glow: '0 0 25px rgba(108, 76, 241, 0.35)',
      },
    },
  },
  plugins: [],
};
