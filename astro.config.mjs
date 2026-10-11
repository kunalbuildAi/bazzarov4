import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  output: "static",
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
    define: {
      "process.env": {},
    },
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./"),
        "next/image": path.resolve(__dirname, "./src/shims/next-image.tsx"),
        "next/link": path.resolve(__dirname, "./src/shims/next-link.tsx"),
        "next/navigation": path.resolve(__dirname, "./src/shims/next-navigation.ts"),
      },
    },
  },
});
