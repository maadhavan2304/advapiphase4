/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#fff7ed",
          100: "#ffedd5",
          200: "#fed7aa",
          300: "#fdba74",
          400: "#fb923c",
          500: "#f97316",
          600: "#ea580c",
          700: "#c2410c",
          800: "#9a3412",
          900: "#7c2d12",
          950: "#431407",
        },

        forest: {
          light: "#ffedd5",
          mid: "#fdba74",
          base: "#f97316",
          dark: "#c2410c",
          deep: "#7c2d12",
        },
      },

      fontFamily: {
        sans: ["DM Sans", "sans-serif"],
        display: ["Syne", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },

      backgroundImage: {
        "orange-mesh":
          "radial-gradient(at 40% 20%, hsla(30,100%,90%,0.8) 0px, transparent 50%), radial-gradient(at 80% 0%, hsla(25,100%,85%,0.6) 0px, transparent 50%), radial-gradient(at 0% 50%, hsla(35,100%,88%,0.7) 0px, transparent 50%)",
      },

      boxShadow: {
        glass: "0 8px 32px 0 rgba(234, 88, 12, 0.1)",
        "orange-glow": "0 0 20px rgba(249, 115, 22, 0.3)",
      },
    },
  },
  plugins: [],
};