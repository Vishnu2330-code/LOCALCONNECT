/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        adminBg: '#0B1020',
        adminSurface: '#151C30',
        brand: {
          purple: '#6C4CF1',
          deep: '#4F35D5',
          electric: '#38BDF8',
          mint: '#14B8A6',
        },
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'sans-serif'],
        heading: ['Sora', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
