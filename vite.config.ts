import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
import { business } from "./src/data/business";
import { exterior } from "./src/data/gallery";

function localSeo(origin: string): Plugin {
  const absolute = (path: string) =>
    origin ? new URL(path, origin).href : path;
  const root = absolute("/");
  return {
    name: "restaurant-metadata",
    transformIndexHtml() {
      const tags: import("vite").HtmlTagDescriptor[] = [
        {
          tag: "meta",
          attrs: { property: "og:image", content: absolute(exterior.src) },
        },
        {
          tag: "meta",
          attrs: { property: "og:image:alt", content: exterior.alt },
        },
        {
          tag: "script",
          attrs: { type: "application/ld+json" },
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Restaurant",
            name: business.name,
            telephone: business.tel.slice(4),
            hasMap: business.maps,
            servesCuisine: "Vegetarian",
            address: {
              "@type": "PostalAddress",
              streetAddress: business.address.split(",")[0],
              addressLocality: "Chikkodi",
              addressRegion: "Karnataka",
              postalCode: "591201",
              addressCountry: "IN",
            },
            ...(origin
              ? {
                  url: root,
                  image: absolute(exterior.src),
                  hasMenu: absolute("/#menu"),
                }
              : {}),
          }),
        },
      ];
      if (origin)
        tags.push(
          { tag: "link", attrs: { rel: "canonical", href: root } },
          { tag: "meta", attrs: { property: "og:url", content: root } },
        );
      return tags;
    },
    generateBundle() {
      this.emitFile({
        type: "asset",
        fileName: "robots.txt",
        source:
          "User-agent: *\nAllow: /\n" +
          (origin ? "Sitemap: " + absolute("/sitemap.xml") + "\n" : ""),
      });
      if (origin)
        this.emitFile({
          type: "asset",
          fileName: "sitemap.xml",
          source:
            '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>' +
            root +
            "</loc></url></urlset>",
        });
    },
  };
}
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const origin =
    env.SITE_URL ||
    env.DEPLOY_PRIME_URL ||
    env.URL ||
    (env.VERCEL_PROJECT_PRODUCTION_URL
      ? "https://" + env.VERCEL_PROJECT_PRODUCTION_URL
      : "");
  return {
    plugins: [
      react(),
      tailwind(),
      localSeo(origin ? new URL(origin).origin : ""),
    ],
  };
});
