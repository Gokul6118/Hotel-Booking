/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      // You can define your project's color palette here.
      colors: {
        primary: '#007bff', // A sample primary blue
        secondary: '#6c757d', // A sample secondary gray
      },
      // You can define custom fonts here if you've imported them.
      fontFamily: {
        sans: ['"Inter"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};