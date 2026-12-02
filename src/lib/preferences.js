import { createContext, useContext } from "react"

export const languages = {
  zh: { tag: "zh-Hans", name: "简体中文" },
  "zh-hant": { tag: "zh-Hant", name: "繁體中文" },
  en: { tag: "en", name: "English" },
  ja: { tag: "ja", name: "日本語" },
}

export const Preferences = createContext(null)
export const usePreferences = () => useContext(Preferences)

export function normalizeLang(raw = "") {
  const value = String(raw).trim().toLowerCase().replaceAll("_", "-")
  if (/^(zh-(hant|tw|mo|hk)(-|$)|tw$|hk$|hant$)/.test(value)) return "zh-hant"
  if (/^(zh(-|$)|cn$|hans$)/.test(value)) return "zh"
  if (/^(ja(-|$)|jp$)/.test(value)) return "ja"
  if (/^en(-|$)/.test(value)) return "en"
  return null
}

export function readPreference(key) {
  try { return localStorage.getItem(`pixel_timer_${key}`) } catch { return null }
}

export function savePreference(key, value) {
  try { localStorage.setItem(`pixel_timer_${key}`, value) } catch { /* Storage can be disabled. */ }
}

export function detectLang() {
  const candidates = [new URLSearchParams(location.search).get("lang"), readPreference("lang"), ...(navigator.languages || [navigator.language])]
  return candidates.map(normalizeLang).find(Boolean) || "en"
}
