/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FAF6F2',
        cream: '#F3E8DF',
        cacao: '#2B1B17',
        'cacao-muted': '#5C443E',
        ruby: '#D95B7A',
        'ruby-deep': '#B83B5A',
        pistachio: '#7A8B68',
        gold: '#C69C6D',
      },
      fontFamily: {
        display: ['var(--font-display)', 'Cormorant Garamond', 'serif'],
        sans: ['var(--font-sans)', 'Plus Jakarta Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
};
