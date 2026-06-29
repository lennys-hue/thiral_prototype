import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/content/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        black: "#000000",
        graphite: "#151515",
        ink: "#0c0c0c",
        white: "#ffffff",
        offwhite: "#f5f5f2",
        alu: {
          DEFAULT: "#b0b0b0",
          dim: "#8a8a8a",
        },
        accent: {
          DEFAULT: "#F0792D",
          soft: "rgba(240,121,45,.14)",
        },
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "sans-serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        wrap: "1280px",
      },
      transitionTimingFunction: {
        brand: "cubic-bezier(.22,.61,.36,1)",
      },
    },
  },
  plugins: [],
};

export default config;
