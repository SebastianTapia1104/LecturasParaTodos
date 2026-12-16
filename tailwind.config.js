/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx}', './public/index.html'],
  theme: {
    extend: {
      colors: {
        crema: '#f4efe6',
        pino: '#1b3a2f',
        baya: '#8e2f3a',
        oro: '#b0893e',
        tinta: '#1c1917',
      },
      fontFamily: {
        sans: ['Nunito Sans', 'Segoe UI', 'sans-serif'],
        serif: ['Source Serif 4', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};
