import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: "1rem", screens: { "2xl": "1400px" } },
    extend: { boxShadow: { soft: "0 10px 25px rgba(0,0,0,0.06)" } },
  },
  plugins: [],
} satisfies Config;
