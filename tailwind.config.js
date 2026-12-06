/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './lib/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        obsidian: '#0B0E14',
        panel: '#111622',
        edge: '#1E293B',
        navy: { DEFAULT: '#061A3A', deep: '#0B3B59', ink: '#0A1126' },
        gold: { DEFAULT: '#D98218', light: '#F59E0B', soft: '#FBBF24' },
        cyber: { DEFAULT: '#6366F1', deep: '#4F46E5', pink: '#A855F7' },
        teal: { DEFAULT: '#0B3B59', bright: '#14B8A6' },
      },
      fontFamily: {
        display: ['var(--font-orbitron)', 'sans-serif'],
        tech: ['var(--font-chakra)', 'sans-serif'],
        ui: ['var(--font-space)', 'sans-serif'],
        body: ['var(--font-inter)', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(99,102,241,0.25), 0 18px 40px -18px rgba(79,70,229,0.55)',
        gold: '0 12px 30px -12px rgba(217,130,24,0.7)',
      },
      backgroundImage: {
        'hero-grad': 'linear-gradient(115deg, #061A3A 0%, #0B3B59 52%, #061A3A 100%)',
        'cyber-grad': 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 55%, #A855F7 100%)',
        'gold-grad': 'linear-gradient(135deg, #D98218 0%, #F59E0B 100%)',
        'footer-grad': 'linear-gradient(120deg, #061A3A 0%, #0B3B59 60%, #061A3A 100%)',
      },
      keyframes: {
        floaty: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
        fadeUp: { '0%': { opacity: 0, transform: 'translateY(16px)' }, '100%': { opacity: 1, transform: 'translateY(0)' } },
        shimmer: { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
      },
      animation: {
        floaty: 'floaty 6s ease-in-out infinite',
        fadeUp: 'fadeUp .6s ease-out both',
        shimmer: 'shimmer 2.5s linear infinite',
      },
    },
  },
  plugins: [],
};
