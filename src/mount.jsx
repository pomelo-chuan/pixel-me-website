import { createRoot, hydrateRoot } from "react-dom/client"
import "./styles.css"

export function mount(page) {
  const root = document.getElementById("root")
  if (root.firstElementChild) hydrateRoot(root, page)
  else createRoot(root).render(page)
}
