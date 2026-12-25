import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      injectRegister: "auto",
      includeAssets: [
        "favicon.svg",
        "favicon.ico",
        "robots.txt",
        "sitemap.xml",
        "google48f0f2b1af079126.html",
      ],
      manifest: {
        name: "Booklira",
        short_name: "Booklira",
        description: "Ma bibliothèque personnelle",
        theme_color: "#211814",
        background_color: "#211814",
        display: "standalone",
        start_url: "/",
        scope: "/",
        icons: [
          { src: "pwa-192x192.png", sizes: "192x192", type: "image/png" },
          { src: "pwa-512x512.png", sizes: "512x512", type: "image/png" },
          {
            src: "pwa-512x512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "any maskable",
          },
        ],
      },
      workbox: {
        cleanupOutdatedCaches: true,
        clientsClaim: true,
        skipWaiting: true,

        // Ne pas mettre les navigations en cache :
        // Vercel doit toujours servir index.html et React Router gère les routes.
        // Cela évite de réafficher une ancienne page après un déploiement.
        globPatterns: ["**/*.{js,css,ico,png,svg,woff,woff2,xml,txt}"],
        globIgnores: ["**/index.html"],
        navigateFallback: null,
      },
    }),
  ],
});
