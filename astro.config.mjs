import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  site: "https://albertozaranza.github.io",
  base: "/portfolio",
  trailingSlash: "ignore",
  // pt-BR lives at the root, other languages under /en/ and /es/ (see src/i18n).
  // Language alternates are declared with hreflang links in BaseLayout.
  integrations: [
    sitemap({
      // The pt-BR home comes from the [...lang] route without a trailing slash; keep URLs canonical.
      serialize: (item) => ({ ...item, url: item.url.endsWith("/") ? item.url : `${item.url}/` }),
    }),
  ],
  // Old routes from the previous version of the site now live as sections on the home page.
  redirects: {
    "/cv": "/portfolio/#experience",
    "/projects": "/portfolio/#work",
  },
  prefetch: false,
});
