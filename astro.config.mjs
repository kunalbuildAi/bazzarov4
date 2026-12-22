import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const site = process.env.PUBLIC_SITE_URL || "https://bazzaro.in";

export default defineConfig({
  output: "static",
  // Production URL. Canonical, og:url and the sitemap depend on it.
  // Override at build time with PUBLIC_SITE_URL=https://your-domain.com
  site,
  integrations: [
    react(),
    sitemap({
      // Transactional and internal-search routes have no SEO value.
      filter: (page) =>
        !/^\/(search|cart|checkout|account|wishlist|admin)(?:\/|$)/.test(
          new URL(page).pathname
        ),
    }),
  ],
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
