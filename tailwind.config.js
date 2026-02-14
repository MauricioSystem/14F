/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'wine-red': '#722F37',
        'wine-dark': '#5A1F26',
        'wine-light': '#8B3E47',
      },
    },
  },
  plugins: [],
}
