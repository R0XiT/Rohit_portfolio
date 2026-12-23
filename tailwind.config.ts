import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { ink: "#090909", panel: "#111111", line: "#262626" }, fontFamily: { sans: ["Arial", "Helvetica", "sans-serif"] } } },
  plugins: [],
};
export default config;
