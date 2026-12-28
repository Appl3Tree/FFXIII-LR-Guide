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
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        clock: ['"Rajdhani"', '"Inter"', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      colors: {
        belfry: {
          950: '#0b0908',
          900: '#141110',
          850: '#1c1715',
          800: '#251f1c',
        },
      },
    },
  },
  plugins: [],
};
