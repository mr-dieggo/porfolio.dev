import { defineConfig } from 'astro/config'
import sitemap from "@astrojs/sitemap"
import { rename, rm } from "node:fs/promises"

// Astro writes src/pages/en/404.astro to en/404/index.html, but the Workers
// "404-page" handling looks for the nearest 404.html, so move it there.
const localized404 = {
  name: "localized-404",
  hooks: {
    "astro:build:done": async ({ dir }) => {
      await rename(new URL("en/404/index.html", dir), new URL("en/404.html", dir))
      await rm(new URL("en/404/", dir), { recursive: true, force: true })
    },
  },
}

// https://astro.build/config
export default defineConfig({
  integrations: [
    sitemap({
      i18n: { defaultLocale: "es", locales: { es: "es", en: "en" } },
      // Only HTML pages; llms.txt and the Markdown copies are not pages
      filter: (page) => !/\.(md|txt)$/.test(page),
    }),
    localized404,
  ],
  site: 'https://mrdieggo.dev/',
  // Astro 7 defaults to JSX whitespace, which drops spaces between words and links
  compressHTML: true,
  vite: {
    build: {
      // Without explicit targets, Lightning CSS folds animation-timeline into the
      // animation shorthand, which browsers reject, and the scroll effects are lost.
      // Safari 15 also keeps min-width media queries (range syntax needs 16.4)
      cssTarget: ["chrome111", "edge111", "firefox114", "safari15"],
    },
  },
  i18n: {
    defaultLocale: "es",
    locales: ["es", "en"],
    routing: { prefixDefaultLocale: false },
  },
})
