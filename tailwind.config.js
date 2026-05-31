/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class'],

  content: [
    './src/pages/**/*.{js,jsx,mdx}',
    './src/components/**/*.{js,jsx,mdx}',
    './src/app/**/*.{js,jsx,mdx}',
  ],

  theme: {
    extend: {
      colors: {
        orange: '#FF6B35',
        purple: '#7C3AED',
        cyan: '#06B6D4',
        savings: '#10B981',
        surface: '#111118',
        base: '#08080F',
      },

      fontFamily: {
        sans: ['var(--font-geist-sans)', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'monospace'],
      },

      animation: {
        shimmer: 'shimmer 1.5s infinite',
        'fade-up': 'fade-up 0.4s ease-out forwards',
        'glow-pulse': 'glow-pulse 2s ease-in-out infinite',
      },

      keyframes: {
        shimmer: {
          '0%': {
            backgroundPosition: '-200% 0',
          },
          '100%': {
            backgroundPosition: '200% 0',
          },
        },

        'fade-up': {
          from: {
            opacity: '0',
            transform: 'translateY(16px)',
          },
          to: {
            opacity: '1',
            transform: 'translateY(0)',
          },
        },

        'glow-pulse': {
          '0%, 100%': {
            boxShadow: '0 0 12px rgba(255,107,53,0.2)',
          },
          '50%': {
            boxShadow: '0 0 32px rgba(255,107,53,0.5)',
          },
        },
      },
    },
  },

  plugins: [],
};