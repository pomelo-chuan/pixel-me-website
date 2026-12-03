import { renderToString } from "react-dom/server"
import { HomePage } from "./HomePage"
import { PrivacyPage } from "./PrivacyPage"
import { PixelPawsPage } from "./PixelPawsPage"

export function renderPage(page) {
  if (page === "pixel-paws") return renderToString(<PixelPawsPage />)
  return renderToString(page === "privacy" ? <PrivacyPage /> : <HomePage />)
}
