import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { ocean: "#0877c9", deep: "#082b59", aqua: "#eaf7ff" }, boxShadow: { soft: "0 12px 35px rgba(8,73,130,.10)" } } },
  plugins: []
};
export default config;
