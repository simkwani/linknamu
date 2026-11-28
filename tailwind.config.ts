import path from "node:path";
import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [path.join(__dirname, "src/**/*.{ts,tsx}")],
  theme: { extend: {} },
  plugins: [],
};
export default config;
