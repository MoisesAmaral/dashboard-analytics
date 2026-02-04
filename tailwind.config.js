/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class', // Enable dark mode based on 'class'
  theme: {
    extend: {
      colors: {
        primary: {
          light: '#6366F1', // Indigo 500
          dark: '#818CF8', // Indigo 400
        },
        secondary: {
          light: '#EC4899', // Pink 500
          dark: '#F472B6', // Pink 400
        },
        background: {
          light: '#F8FAFC', // Slate 50
          dark: '#0F172A', // Slate 900
        },
        card: {
          light: '#FFFFFF', // White
          dark: '#1E293B', // Slate 800
        },
        text: {
          light: '#1E293B', // Slate 800
          dark: '#E2E8F0', // Slate 200
        },
        'text-secondary': {
          light: '#64748B', // Slate 500
          dark: '#94A3B8', // Slate 400
        },
        border: {
          light: '#E2E8F0', // Slate 200
          dark: '#334155', // Slate 700
        },
      },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
};