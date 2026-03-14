import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        card: {
          DEFAULT: "var(--card)",
          foreground: "var(--card-foreground)",
        },
        border: "var(--border)",
        input: "var(--input)",
        ring: "var(--ring)",
        // Brand colors
        bg: "#0A0A0F",
        surface: "#13131A",
        "brand-border": "#1E1E2E",
        primary: {
          DEFAULT: "#FF3CAC",
          foreground: "#F0EEF6",
        },
        secondary: {
          DEFAULT: "#784BA0",
          foreground: "#F0EEF6",
        },
        accent: {
          DEFAULT: "#2B86C5",
          foreground: "#F0EEF6",
        },
        text: "#F0EEF6",
        muted: {
          DEFAULT: "#7A7891",
          foreground: "#7A7891",
        },
      },
      fontFamily: {
        display: ["Syne", "Helvetica Neue", "Arial", "sans-serif"],
        body: ["DM Sans", "sans-serif"],
        sans: ["DM Sans", "sans-serif"],
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(135deg, #FF3CAC, #784BA0, #2B86C5)",
        "brand-gradient-subtle": "linear-gradient(135deg, #FF3CAC22, #784BA022, #2B86C522)",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "spin-slow": "spin 3s linear infinite",
        "fade-in": "fadeIn 0.5s ease-in-out",
        "slide-up": "slideUp 0.5s ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
