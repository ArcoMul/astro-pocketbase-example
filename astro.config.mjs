// @ts-check
import { defineConfig } from "astro/config";
import astrobook from "astrobook";

import node from "@astrojs/node";

// https://astro.build/config
export default defineConfig({
  adapter: node({
    mode: "standalone",
  }),
  integrations: [
    // On development, Astrobook is available at http://localhost:4321/astrobook.
    // On production, Astrobook is not included.
    process.env.NODE_ENV === "development"
      ? astrobook({ subpath: "/astrobook" })
      : null,
  ],
});
