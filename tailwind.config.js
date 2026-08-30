/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "0 0% 98%",
        foreground: "222 47% 11%",
        card: "0 0% 100%",
        "card-foreground": "222 47% 11%",
        popover: "0 0% 100%",
        "popover-foreground": "222 47% 11%",
        primary: "222 84% 49%",
        "primary-foreground": "0 0% 98%",
        secondary: "142 39% 41%",
        "secondary-foreground": "0 0% 98%",
        muted: "215 20.3% 65.1%",
        accent: "343 83% 57%",
        wood: "18 36% 21%",
        ivory: "43 40% 95%",
        taupe: "163 20% 35%",
      },
      fontFamily: {
        display: ["Playfair Display", "serif"],
        body: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
}
