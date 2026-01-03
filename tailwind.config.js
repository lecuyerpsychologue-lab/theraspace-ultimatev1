/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#F7F0EA',
        textPrimary: '#1A1614',
        textSecondary: '#5C534A',
        module: {
          breathing: '#E3F0FA',
          grounding: '#D4F0EC',
          echo: '#FCE8EF',
          garden: '#DEF5E5',
          identity: '#EDE8FA',
          journal: '#FDFBF7',
          psia: '#E2F5E9',
        },
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
}