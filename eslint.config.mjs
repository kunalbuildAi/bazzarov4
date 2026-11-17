import { defineConfig, globalIgnores } from "eslint/config";

const eslintConfig = defineConfig([
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "dist/**",
    ".astro/**",
    "next-env.d.ts",
    // The Medusa backend is a separate project with its own tooling/config.
    "backend/**",
    "node_modules/**",
  ]),
]);

export default eslintConfig;
