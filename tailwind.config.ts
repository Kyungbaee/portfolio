import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      backgroundColor: {
        dark: "rgb(3, 29, 59)",
        light: "#ffffff",
        sand: "#F3F5F7",
      },
      colors: {
        /* Hyundai AutoEver palette: AutoEver Blue / Mid Blue / Deep Navy / Light-Blue tint */
        blue: "#1472CF",
        green: "#0A407F",
        lime: "#031D3B",
        sand: "#F1FAFF",
        black: "#1F1F1F",
        primary: "rgba(var(--color-primary), <alpha-value>)",
        secondary: "rgba(var(--color-secondary), <alpha-value>)",
        point: "rgba(var(--color-point), <alpha-value>)",
        foreground: "rgba(var(--foreground-rgb), <alpha-value>)",
        background: "rgba(var(--background-rgb), <alpha-value>)",
      },
      zIndex: {
        "modal-overlay": "899",
        "modal-content": "900",
      },
    },
  },
  plugins: [],
};
export default config;
