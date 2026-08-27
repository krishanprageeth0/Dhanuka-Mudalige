/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        charcoal: {
          DEFAULT: '#080806', // exact near black background
          light: '#121210',
          lighter: '#1a1a18',
        },
        ivory: {
          DEFAULT: '#F2EEE5', // exact warm ivory secondary background
          light: '#FAF8F5',
          dark: '#E2DDC6',
        },
        champagne: {
          DEFAULT: '#B89A5A', // exact champagne gold
          light: '#D7C39A', // exact secondary light gold
          dark: '#93783E',
        },
        burgundy: {
          DEFAULT: '#4A080A', // exact deep burgundy
          light: '#6B1114',
        },
        tradred: {
          DEFAULT: '#b32626',
        },
        antsilver: {
          DEFAULT: '#b0b2b3',
        }
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'serif'],
        sans: ['"Inter"', 'sans-serif'],
      },
      animation: {
        'spin-slow': 'spin 12s linear infinite',
      }
    },
  },
  plugins: [],
}
