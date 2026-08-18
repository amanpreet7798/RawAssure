import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: { ink: "#182234", mist: "#f4f7fb", brand: "#155eef" },
    },
  },
  plugins: [],
} satisfies Config;
