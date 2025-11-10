/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        dark: {
          bg: '#0f0f0f',
          surface: '#1a1a1a',
          card: '#1f1f1f',
          border: '#2a2a2a',
          text: '#e5e5e5',
          'text-muted': '#a0a0a0',
        },
        light: {
          bg: '#ffffff',
          surface: '#f8f9fa',
          card: '#ffffff',
          border: '#e5e7eb',
          text: '#0f0f0f',
          'text-muted': '#6b7280',
        },
        purple: {
          'accent': '#8b5cf6',
          'accent-dark': '#7c3aed',
        }
      },
      backgroundImage: {
        'gradient-industrial': 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)',
        'gradient-dark': 'linear-gradient(180deg, #0f0f0f 0%, #1a1a1a 100%)',
        'gradient-light': 'linear-gradient(180deg, #ffffff 0%, #f8f9fa 100%)',
      },
    },
  },
  plugins: [],
}

