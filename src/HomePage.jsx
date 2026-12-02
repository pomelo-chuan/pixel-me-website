import { Site } from "./components/Site"
import { usePreferences } from "./lib/preferences"
import copy from "./content/home.json"
import { Hero } from "./sections/Hero"
import { Scenes } from "./sections/Scenes"
import { Pets } from "./sections/Pets"
import { Clock } from "./sections/Clock"
import { Widgets } from "./sections/Widgets"
import { Support } from "./sections/Support"

function HomeContent() {
  const { lang } = usePreferences()
  const t = key => copy[key][lang]
  return <main>{[Hero, Scenes, Pets, Clock, Widgets, Support].map(Section => <Section key={Section.name} t={t} />)}</main>
}

export function HomePage() {
  return <Site><HomeContent /></Site>
}
