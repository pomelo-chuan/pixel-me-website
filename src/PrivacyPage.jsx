import { Site } from "./components/Site"
import { PolicyHeader } from "./components/PolicyHeader"
import { usePreferences } from "./lib/preferences"
import copy from "./content/policy-header.json"
import zh from "./content/privacy/zh.md"
import zhHant from "./content/privacy/zh-hant.md"
import en from "./content/privacy/en.md"
import ja from "./content/privacy/ja.md"

const policies = { zh, "zh-hant": zhHant, en, ja }

function PolicyContent() {
  const { lang } = usePreferences()
  return (
    <main className="site-container site-container--narrow">
      <PolicyHeader t={key => copy[key][lang]} />
      <article className="prose" dangerouslySetInnerHTML={{ __html: policies[lang] }} />
    </main>
  )
}

export function PrivacyPage() {
  return <Site privacy><PolicyContent /></Site>
}
