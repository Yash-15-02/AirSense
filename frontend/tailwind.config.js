/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        aqi: {
          good: '#31a354',
          satisfactory: '#ffb84d',
          moderatelyPolluted: '#ff7f50',
          poor: '#e74c3c',
          veryPoor: '#8b0000',
          severe: '#660000'
        }
      },
      animation: {
        spin: 'spin 1s linear infinite',
      }
    },
  },
  plugins: [],
}
