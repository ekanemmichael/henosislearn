/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Montserrat Alternates', 'sans-serif'],
      },
      colors: {
        'dark': '#1A1D2F',
        'accent-red': '#FF6B6B',
        'light': '#F5F5F7',
        'teal': '#3ED7B8',
      },
    },
  },
  plugins: [],
};
