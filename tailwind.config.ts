import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{md,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#f7f5f0",
        raised: "#fffdf8",
        ink: "#14130f",
        muted: "#57534a",
        faint: "#6f6a5f",
        chip: "#ebe6db",
        accent: {
          DEFAULT: "#a5341d",
          dark: "#8a2b15",
        },
        live: "#2f6b46",
      },
      fontFamily: {
        sans: [
          "var(--font-sans)",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "sans-serif",
        ],
        display: ["var(--font-display)", "Georgia", "Times New Roman", "serif"],
        mono: [
          "var(--font-mono)",
          "ui-monospace",
          "SFMono-Regular",
          "Consolas",
          "monospace",
        ],
      },
      letterSpacing: {
        dossier: "0.16em",
      },
      maxWidth: {
        shell: "72rem",
        document: "52rem",
      },
    },
  },
  plugins: [],
};

export default config;
