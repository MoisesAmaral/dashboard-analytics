/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class', // Enable dark mode based on 'class'
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Light Theme Colors
        'background-light': '#f0f2f5',
        'card-light': '#ffffff',
        'text-primary-light': '#333333',
        'text-secondary-light': '#666666',
        'border-light': '#e0e0e0',
        'primary-light': '#6366f1', // Indigo
        'accent-light': '#10b981', // Emerald

        // Dark Theme Colors
        'background-dark': '#1a202c', // Darker blue-gray
        'card-dark': '#2d3748', // Slightly lighter blue-gray for cards
        'text-primary-dark': '#e2e8f0', // Light gray
        'text-secondary-dark': '#a0aec0', // Medium gray
        'border-dark': '#4a5568',
        'primary-dark': '#818cf8', // Lighter indigo
        'accent-dark': '#34d399', // Lighter emerald

        // Semantic colors (will be overridden by dark/light specific ones)
        primary: 'var(--color-primary)',
        secondary: 'var(--color-secondary)',
        accent: 'var(--color-accent)',
        background: 'var(--color-background)',
        card: 'var(--color-card)',
        'text-primary': 'var(--color-text-primary)',
        'text-secondary': 'var(--color-text-secondary)',
        border: 'var(--color-border)',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'glass-light': '0 4px 6px rgba(0, 0, 0, 0.1), 0 1px 3px rgba(0, 0, 0, 0.08)',
        'glass-dark': '0 4px 6px rgba(0, 0, 0, 0.2), 0 1px 3px rgba(0, 0, 0, 0.15)',
      },
      transitionProperty: {
        'colors': 'background-color, border-color, color, fill, stroke',
        'transform': 'transform',
        'height': 'height',
        'spacing': 'margin, padding',
        'opacity': 'opacity',
        'all': 'all',
      },
      transitionDuration: {
        '400': '400ms',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-in-left': {
          '0%': { transform: 'translateX(-100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        'slide-out-left': {
          '0%': { transform: 'translateX(0)', opacity: '1' },
          '100%': { transform: 'translateX(-100%)', opacity: '0' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.5s ease-out forwards',
        'slide-in-left': 'slide-in-left 0.3s ease-out forwards',
        'slide-out-left': 'slide-out-left 0.3s ease-out forwards',
      },
    },
  },
  plugins: [],
}