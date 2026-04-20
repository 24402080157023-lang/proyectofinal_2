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
          DEFAULT: "#6B4423",
          dark: "#4A2F18",
          light: "#8B5E3C",
        },
        secondary: {
          DEFAULT: "#B91C1C",
          dark: "#991B1B",
          light: "#DC2626",
        },
        surface: {
          DEFAULT: "#F4F6F9",
          card: "#FFFFFF",
          muted: "#E5E7EB",
        },
        ink: {
          DEFAULT: "#1A1A2E",
          muted: "#6B7280",
        },
        wood: {
          DEFAULT: "#6B4423",
          light: "#A67C52",
          pale: "#EDE4DC",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 4px 24px rgba(10, 10, 10, 0.08)",
        soft: "0 2px 12px rgba(10, 10, 10, 0.06)",
      },
    },
  },
  plugins: [],
};

export default config;
