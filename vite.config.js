import { fileURLToPath } from "node:url"
import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
import MarkdownIt from "markdown-it"
import { createElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { EmailLink } from "./src/components/EmailLink.js"
import lockfile from "./package-lock.json" with { type: "json" }

const markdown = new MarkdownIt({ html: false })
// Markdown sources link to files in the repository. Vite serves public/ at the site root.
const normalizeLink = markdown.normalizeLink
markdown.normalizeLink = url => normalizeLink(url.replace(/^(?:\.\.\/)+public\//, "/"))
const emailLinkHtml = renderToStaticMarkup(createElement(EmailLink))
const renderText = markdown.renderer.rules.text
markdown.renderer.rules.text = (...args) => renderText(...args).replaceAll("{{supportEmail}}", emailLinkHtml)

// Use the same package versions for browser hydration and local prerendering.
function cdnModule(name, subpath = "") {
  const { version } = lockfile.packages[`node_modules/${name}`]
  return `https://cdn.jsdelivr.net/npm/${name}@${version}${subpath}/+esm`
}

const imports = {
  react: cdnModule("react"),
  "react/jsx-runtime": cdnModule("react", "/jsx-runtime"),
  "react-dom": cdnModule("react-dom"),
  "react-dom/client": cdnModule("react-dom", "/client"),
  "class-variance-authority": cdnModule("class-variance-authority"),
  clsx: cdnModule("clsx"),
  "tailwind-merge": cdnModule("tailwind-merge"),
}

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
    rollupOptions: {
      input: ["index.html", "privacy/index.html", "notes/pixel-paws/index.html"],
      external: Object.keys(imports),
      output: { paths: imports },
    },
  },
})
