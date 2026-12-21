/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#F2F7FC',
        card: '#FFFFFF',
        ink: '#0C2748',
        muted: '#5A6E86',
        line: '#D6E4F2',
        bronze: {
          DEFAULT: '#0E5AA7',
          dark: '#083E73',
          soft: '#E1EDF9',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-system', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(8,62,115,0.05), 0 8px 24px -16px rgba(8,62,115,0.20)',
      },
    },
  },
  plugins: [],
};
