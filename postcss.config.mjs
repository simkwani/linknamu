import { fileURLToPath } from "node:url";

// 어느 폴더에서 실행하든 이 프로젝트의 Tailwind 설정을 사용
const config = fileURLToPath(new URL("./tailwind.config.ts", import.meta.url));

export default { plugins: { tailwindcss: { config }, autoprefixer: {} } };
