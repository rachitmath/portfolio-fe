/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,ts}"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#DF4C16',
          dark: '#C43E0E',
          light: '#F26430',
        },
        paper: {
          DEFAULT: '#F4F3F0',
          alt: '#ECEAE5',
        },
        ink: {
          DEFAULT: '#0A0A0A',
          soft: '#141414',
          muted: '#242424',
        },
        stone: {
          display: '#8F8E89',
          body: '#52524E',
          line: '#DDDAD3',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      animation: {
        'fade-in': 'fadeIn 0.45s cubic-bezier(0.16, 1, 0.3, 1)',
        'slide-up': 'slideUp 0.55s cubic-bezier(0.16, 1, 0.3, 1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(16px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
