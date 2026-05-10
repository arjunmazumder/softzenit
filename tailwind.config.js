// tailwind.config.js

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}", // Next.js App Router er jonno
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Logo-r color combination onujayi custom colors
        softzenBlue: "#0073C0", // Smart IT Blue
        softzenGreen: "#39B54A", // Green Wings Green
        softzenDark: "#1a1a1a", // Professional Text/Bg
      },
      backgroundImage: {
        // Logo-r moto gradient proyojon hole eta use korte parben
        "softzen-gradient": "linear-gradient(to right, #0073C0, #39B54A)",
      },
    },
  },
  plugins: [],

  // Tailwind er default CSS reset bondho rakhar jonno
  corePlugins: {
    preflight: false,
  },
};
