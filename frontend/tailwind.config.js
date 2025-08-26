// frontend/tailwind.config.js

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // This tells Tailwind to look in all .js, .jsx, etc., files within the src folder
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}