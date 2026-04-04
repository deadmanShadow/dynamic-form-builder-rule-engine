/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Audiowide"', 'cursive'],
        serif: ['"Audiowide"', 'cursive'],
        mono: ['"Audiowide"', 'cursive'],
      },
    },
  },
  plugins: [],
}
