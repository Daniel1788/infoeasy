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
      'red': '#780000',
      'darkred': '#2B0000',
      'lightred': '#FF7F87',
      'darkblue': '#003049',
      'bluemd1': '#336683',
      'bluemd2': '#1A4B66',
      'blue': '#669BBC',
      'lightblue': '#81ACC8',
    extend: {},
  },
  darkMode: 'class',
  plugins: [],
}
}
