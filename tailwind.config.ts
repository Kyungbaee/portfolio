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
        dark: "rgb(45, 40, 33)",
        light: "#ffffff",
        sand: "#F3F5F7",
      },
      colors: {
        /* KB국민은행 tone-on-tone accents — text·fill 모두 가독성 확보 (warm charcoal → bronze → deep gold) */
        blue: "#40382D",
        green: "#6E5A2E",
        lime: "#8A6A16",
        sand: "#F3F5F7",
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
