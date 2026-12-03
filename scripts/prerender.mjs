import { readFile, writeFile } from "node:fs/promises"
import { createServer } from "vite"

const server = await createServer({ server: { middlewareMode: true, hmr: false }, appType: "custom" })
try {
  const { renderPage } = await server.ssrLoadModule("/src/render.jsx")
  for (const [file, page] of [["dist/index.html", "home"], ["dist/privacy/index.html", "privacy"], ["dist/notes/pixel-paws/index.html", "pixel-paws"]]) {
    const template = await readFile(file, "utf8")
    if (!template.includes("<!--app-->")) throw new Error(`Missing app placeholder in ${file}`)
    await writeFile(file, template.replace("<!--app-->", () => renderPage(page)))
  }
} finally {
  await server.close()
}
