/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#1B2A4A',
          'navy-dark': '#101B32',
          'navy-light': '#EEF1F6',
          orange: '#F5821F',
          'orange-dark': '#D96E10',
          'orange-light': '#FEF1E3',
          green: '#4CAF50',
          'green-dark': '#3D8B40',
          'green-light': '#EAF7EB',
        },
      },
      fontFamily: {
        display: ['"Poppins"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
