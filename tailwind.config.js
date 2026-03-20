/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        base:       '#0A0E14',
        surface:    '#111827',
        'surface-2':'#1a2332',
        shark:      '#1B6CB2',
        'shark-light': '#2589D4',
        'shark-dark':  '#134F85',
      },
    },
  },
  plugins: [],
}
