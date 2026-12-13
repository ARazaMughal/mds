import { resolve } from "node:path";
import { defineConfig } from "vite";

const pages = [
  "index.html",
  "products/index.html",
  "flour-machines/index.html",
  "oil-expeller/index.html",
  "livestock-feed-pellet/index.html",
  "wheat-grader/index.html",
  "wheat-grinder/index.html",
  "contact/index.html",
  "products.html",
  "flour_related_machines.html",
  "oil_expeller.html",
  "livestock_feed_pellet.html",
  "wheat_grader.html",
  "wheat_grinder_23-45.html",
  "wheat_grinder_50.html",
  "contact.html",
];

export default defineConfig({
  build: {
    rollupOptions: {
      input: Object.fromEntries(
        pages.map((page) => [page.replaceAll(/[^a-z0-9]/gi, "_"), resolve(page)]),
      ),
    },
  },
});
