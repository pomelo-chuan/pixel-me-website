import { createElement } from "react"

const address = "chuan1992@hotmail.com"

export function EmailLink() {
  return createElement(
    "a",
    { className: "btn btn--primary gap-2", href: `mailto:${address}` },
    createElement("pixel-icon", { name: "email", size: "16", "aria-hidden": true }),
    address,
  )
}
