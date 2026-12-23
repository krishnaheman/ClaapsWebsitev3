import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "var(--color-primary)",
          "primary-dark": "var(--color-primary-dark)",
          "primary-light": "var(--color-primary-light)",
          accent: "var(--color-accent)",
          "accent-dark": "var(--color-accent-dark)",
          "accent-soft": "var(--color-accent-soft)",
        },
        surface: {
          DEFAULT: "var(--color-bg)",
          muted: "var(--color-bg-muted)",
          subtle: "var(--color-bg-subtle)",
          card: "var(--color-surface)",
        },
        ink: {
          DEFAULT: "var(--color-text)",
          secondary: "var(--color-text-secondary)",
          muted: "var(--color-text-muted)",
          inverse: "var(--color-text-inverse)",
        },
        line: {
          DEFAULT: "var(--color-border)",
          strong: "var(--color-border-strong)",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-sans)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        card: "var(--radius-card)",
        control: "var(--radius-control)",
      },
      boxShadow: {
        card: "var(--shadow-card)",
        elevated: "var(--shadow-elevated)",
      },
      maxWidth: {
        container: "var(--container-max)",
      },
      backgroundImage: {
        "grid-subtle":
          "linear-gradient(to right, rgba(27, 20, 100, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(27, 20, 100, 0.04) 1px, transparent 1px)",
      },
      backgroundSize: {
        "grid-24": "24px 24px",
      },
    },
  },
  plugins: [],
};

export default config;
