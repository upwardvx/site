import { defineConfig } from "astro/config"
import react from "@astrojs/react"

export default defineConfig({
  site: "https://upwardvx.com",
  trailingSlash: "ignore",
  build: { format: "directory" },
  integrations: [react()],
})
