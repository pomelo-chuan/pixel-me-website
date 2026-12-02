import { useState } from "react"
import { usePreferences } from "../lib/preferences"
import { Button } from "./ui/button"

const phases = {
  dawn: { time: "06:50", zh: ["清晨", "晨"], "zh-hant": ["清晨", "晨"], en: ["Dawn", "Dawn"], ja: ["早朝", "朝"] },
  day: { time: "12:50", zh: ["正午", "昼"], "zh-hant": ["正午", "晝"], en: ["Noon", "Day"], ja: ["正午", "昼"] },
  dusk: { time: "18:07", zh: ["日落", "暮"], "zh-hant": ["日落", "暮"], en: ["Dusk", "Dusk"], ja: ["薄暮", "夕"] },
  night: { time: "22:15", zh: ["夜晚", "夜"], "zh-hant": ["夜晚", "夜"], en: ["Night", "Night"], ja: ["夜", "夜"] },
}

export function HeroPreview(props) {
  const { previewReset } = usePreferences()
  return <HeroFrame key={previewReset} {...props} />
}

function HeroFrame({ title, subtitle }) {
  const { lang, dark } = usePreferences()
  const [manualPhase, setPhase] = useState(null)
  const phase = manualPhase ?? (dark ? "night" : "dusk")
  const [hour, minute] = phases[phase].time.split(":")
  return (
    <figure className="hero-frame">
      <div className="hero-frame__screen" data-hero-tone={phase === "night" ? "dark" : "bright"}>
        <img className="hero-frame__img pixelated" src={`/assets/img/scenes/hero-city-${phase}.png?v=20261130-city2`} width="260" height="120" alt={`Pixel Clock — Tideline City (${phase})`} />
        <div className="hero-frame__clock" aria-hidden="true">
          <div className="hero-frame__date">2026/11/30</div>
          <div className="hero-frame__time">{hour}<span className="hero-frame__colon">:</span>{minute}</div>
        </div>
      </div>
      <figcaption className="hero-frame__caption">
        <div className="hero-frame__label"><span>{title}</span><span className="hero-frame__sub">{subtitle}</span></div>
        <div className="phase-pills" role="group" aria-label="Time of day preview">
          {Object.entries(phases).map(([id, info]) => <Button variant="phase" key={id} aria-pressed={id === phase} onClick={() => setPhase(id)}>{info[lang][0]}</Button>)}
        </div>
      </figcaption>
    </figure>
  )
}

export function ScenePreview({ scene, name, version, initialPhase, badge }) {
  const { lang } = usePreferences()
  const [phase, setPhase] = useState(initialPhase)
  const image = id => `/assets/img/scenes/${scene}-${id}.png${version ? `?${version}` : ""}`
  return (
    <>
      <div className="scene-card__stage">
        <img className="scene-card__img pixelated" src={image(phase)} width="260" height="120" loading="lazy" alt={name} />
        {badge && <span className="scene-card__badge">{badge}</span>}
      </div>
      <div className="scene-card__strip" role="group" aria-label={`${name} lighting states`}>
        {["night", "dawn", "day", "dusk"].map(id => (
          <Button key={id} variant="scene" aria-pressed={phase === id} onClick={() => setPhase(id)}>
            <img className="pixelated" src={image(id)} width="65" height="30" loading="lazy" alt="" />
            <span>{phases[id][lang][1]}</span>
          </Button>
        ))}
      </div>
    </>
  )
}
