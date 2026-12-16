/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#000000",
        anthracite: { DEFAULT: "#26292e", light: "#3a3e45" },
        mist: "#f1f2f3",
        accent: { DEFAULT: "#ffc20e", dark: "#e6ad00" },
      },
      fontFamily: {
        sans: ["Barlow", "system-ui", "sans-serif"],
        display: ["Barlow Condensed", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
