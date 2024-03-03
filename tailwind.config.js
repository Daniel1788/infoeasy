/** @type {import('tailwindcss').Config} */


export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      'black': '#191919',
      'white': '#f5f5f5',
      'red': {
          101: "#780000",
          100: "#e4cccc",
          200: "#c99999",
          300: "#ae6666",
          400: "#933333",
          500: "#780000",
          600: "#600000",
          700: "#480000",
          800: "#300000",
          900: "#180000"
      },
      'darkred': '#2B0000',
      'lightred': '#FF7F87',
      'darkblue': '#003049',
      'bluemd1': '#336683',
      'bluemd2': '#1A4B66',
      'blue': '#669BBC',
      'lightblue': '#81ACC8',

    extend: {},
  },
  darkMode: 'selector',
  plugins: {
    'postcss-import': {},
     autoprefixer: {},
     tailwindcss: {},
 }
}
}
