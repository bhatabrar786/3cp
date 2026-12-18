/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#FAF8F5',
        card: '#FFFFFF',
        ink: '#1C1917',
        muted: '#78716C',
        line: '#E7E0D8',
        bronze: {
          DEFAULT: '#9A6B3F',
          dark: '#7C5430',
          soft: '#F3EAE0',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-system', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(28,25,23,0.04), 0 8px 24px -16px rgba(28,25,23,0.18)',
      },
    },
  },
  plugins: [],
};
