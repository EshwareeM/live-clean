/***** Tailwind Config *****/
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        mint: '#e8f5e9',
        deep: '#2e7d32',
        card: '#ffffff'
      }
    }
  },
  plugins: []
};
