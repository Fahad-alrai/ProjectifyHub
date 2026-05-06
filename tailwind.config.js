/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: '#0f172a', // slate-900
        darker: '#020617', // slate-950
        primary: '#8b5cf6', // violet-500
        secondary: '#06b6d4', // cyan-500
        accent: '#f43f5e', // rose-500
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
