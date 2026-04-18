/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#0d1017",
          900: "#141824",
          800: "#1c2333",
          700: "#232b3e",
        },
        gold: {
          300: "#e0c06a",
          400: "#c9a84c",
          500: "#a8873a",
        },
        cream: "#f5f0e8",
      },
      fontFamily: {
        script: ["var(--font-script)"],
        serif: ["var(--font-serif)"],
        sans: ["var(--font-sans)"],
      },
      backgroundImage: {
        "gold-gradient":
          "linear-gradient(135deg, #c9a84c 0%, #e0c06a 40%, #c9a84c 60%, #a8873a 100%)",
      },
    },
  },
  plugins: [],
};