import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "#0A0A0A",
          1: "#0E0E0E",
          2: "#131313",
          3: "#181818",
          elevated: "#1A1A1A"
        },
        fg: {
          DEFAULT: "#FAFAFA",
          muted: "#A8A8A8",
          dim: "#6B6B6B",
          faint: "#4A4A4A"
        },
        accent: {
          DEFAULT: "#8B1D1D",
          hover: "#A82323"
        }
      },
      fontFamily: {
        display: ['"IBM Plex Sans"', "system-ui", "sans-serif"],
        sans: ['"IBM Plex Sans"', "system-ui", "sans-serif"],
        mono: ['"IBM Plex Mono"', "monospace"]
      },
      borderRadius: {
        sm: "6px",
        DEFAULT: "10px",
        lg: "16px",
        xl: "24px"
      },
      maxWidth: {
        container: "1320px",
        admin: "1480px"
      }
    }
  },
  plugins: []
};

export default config;
