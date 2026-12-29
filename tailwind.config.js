/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      opacity: {
        8: '0.08',
        12: '0.12',
        14: '0.14',
        16: '0.16',
        18: '0.18',
      },
      fontFamily: {
        display: ['var(--font-display)'],
        sans: ['var(--font-sans)'],
        mono: ['var(--font-mono)'],
        clock: ['var(--font-mono)'],
      },
      colors: {
        belfry: {
          950: '#0a090e',
          900: '#131119',
          850: '#1b1824',
          800: '#242030',
        },
      },
    },
  },
  plugins: [],
};
