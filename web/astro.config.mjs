import { defineConfig } from "astro/config"

export default defineConfig({
  site: "https://upwardvx.com",
  trailingSlash: "ignore",
  build: { format: "directory" },
})
