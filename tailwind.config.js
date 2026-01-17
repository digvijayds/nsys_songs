/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        customGreen: {
          DEFAULT: '#355E3B', // Default shade
          hover: '#478778',  // Hover shade
        },
      },
    },
  },
  plugins: [],
}