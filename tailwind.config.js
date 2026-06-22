/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: {
          DEFAULT: '#0A0A0A',
          lighter: '#111111'
        },
        accent: {
          DEFAULT: '#E8DDCC',
          dark: '#DCC9A3'
        },
        text: {
          DEFAULT: '#FFFFFF',
          muted: '#B8B8B8'
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
