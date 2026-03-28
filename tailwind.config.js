/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        bg: "#1A1A1A",
        card: "#242424",
        accent: "#32CD32",
        primary: "#F5F5F5",
        secondary: "#A0A0A0",
        border: "#2E2E2E",
        error: "#FF4444",
        warning: "#FF8C00",
      },
    },
  },
  plugins: [],
};
