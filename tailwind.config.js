const { nextui } = require("@nextui-org/react");

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./node_modules/@nextui-org/theme/dist/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f0fdfa",
          100: "#e1fdfe",
          200: "#ccf7f8",
          500: "#00959B",
          600: "#007d82",
          700: "#006769",
          800: "#004d4f",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
        display: ["Plus Jakarta Sans", "Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 10px 30px -10px rgba(0, 149, 155, 0.12)",
        "card-hover": "0 20px 40px -15px rgba(0, 149, 155, 0.22)",
      },
    },
  },
  plugins: [nextui()],
};
