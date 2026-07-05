import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        passed: "#16a34a",
        warning: "#d97706",
        failed: "#dc2626",
        info: "#2563eb"
      }
    }
  },
  plugins: []
};

export default config;
