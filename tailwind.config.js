/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Warm sunset palette inspired by the logo
        cream: "#FBF6F0",
        sand: "#F2E6D8",
        coral: "#E97A5C",
        peach: "#F4A38A",
        rose: "#F5C7BB",
        ink: "#2B221E",
        muted: "#6B5E57",
      },
      fontFamily: {
        // Loaded via next/font in app/layout.jsx
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
