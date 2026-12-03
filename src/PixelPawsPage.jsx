import { Site } from "./components/Site"
import { usePreferences } from "./lib/preferences"
import zh from "./content/pixel-paws/zh.md"
import zhHant from "./content/pixel-paws/zh-hant.md"
import en from "./content/pixel-paws/en.md"
import ja from "./content/pixel-paws/ja.md"

const articles = { zh, "zh-hant": zhHant, en, ja }

function Article() {
  const { lang } = usePreferences()
  return (
    <main className="site-container site-container--narrow">
      <article className="field-note" dangerouslySetInnerHTML={{ __html: articles[lang] }} />
    </main>
  )
}

export function PixelPawsPage() {
  return <Site article><Article /></Site>
}
