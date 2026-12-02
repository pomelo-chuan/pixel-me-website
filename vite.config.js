import { fileURLToPath } from "node:url"
import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
import MarkdownIt from "markdown-it"

const markdown = new MarkdownIt({ html: false })

export default defineConfig({
  plugins: [
    {
      name: "markdown-pages",
      transform(source, id) {
        if (id.endsWith(".md")) {
          return { code: `export default ${JSON.stringify(markdown.render(source))}`, map: null }
        }
      },
    },
    react(),
    tailwindcss(),
  ],
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  build: {
    assetsDir: "assets/build",
    rollupOptions: { input: ["index.html", "privacy/index.html"] },
  },
})
