import { renderToString } from "react-dom/server"
import { HomePage } from "./HomePage"
import { PrivacyPage } from "./PrivacyPage"

export function renderPage(page) {
  return renderToString(page === "privacy" ? <PrivacyPage /> : <HomePage />)
}
