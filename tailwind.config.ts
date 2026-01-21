import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          dark: "#222F28",
          pink: "#FB0363",
          cyan: "#3FE5E0",
        },
        accent: {
          red: "#EE0014",
          gradientStart: "#DA2323",
          gradientEnd: "#F5025C",
        },
      },
      fontFamily: {
        ador: ["'Li_Ador_Noirrit'", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
