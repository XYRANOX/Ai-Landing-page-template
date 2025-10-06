/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class", // 👈 force class strategy
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
