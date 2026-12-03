import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { ink: "#0a0d0f", night: "#101a21", deep: "#17232b", sage: "#8fbf8f", sageDark: "#6da36d", clay: "#d9703f", cream: "#f6f5f1" },
      fontFamily: { sans: ["var(--font-sans)", "ui-sans-serif", "system-ui"] },
      letterSpacing: { tightest: "-0.035em" },
    },
  },
  plugins: [],
} satisfies Config;
