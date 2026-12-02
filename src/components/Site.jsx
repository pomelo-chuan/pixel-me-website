import { useEffect, useState } from "react"
import { Preferences, detectLang, languages, normalizeLang, readPreference, savePreference } from "../lib/preferences"
import { Button } from "./ui/button"
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuRadioGroup, DropdownMenuRadioItem } from "./ui/dropdown-menu"

const labels = {
  zh: { brand: "像素时钟", scenes: "风景", pets: "伙伴", clock: "外观", widgets: "小组件", privacy: "隐私政策", home: "返回首页", overview: "产品介绍", support: "技术支持", font: "字体许可 (OFL)", copyright: "© 2026 Pixel Clock（像素时钟）", rights: "保留所有权利", light: "浅色模式", dark: "暗黑模式", system: "跟随系统" },
  "zh-hant": { brand: "像素時鐘", scenes: "風景", pets: "夥伴", clock: "外觀", widgets: "小工具", privacy: "隱私權政策", home: "返回首頁", overview: "產品介紹", support: "技術支援", font: "字型授權 (OFL)", copyright: "© 2026 Pixel Clock（像素時鐘）", rights: "保留所有權利", light: "淺色模式", dark: "深色模式", system: "跟隨系統" },
  en: { brand: "Offline iPhone Clock", scenes: "Scenes", pets: "Pets", clock: "Clock", widgets: "Widgets", privacy: "Privacy", home: "Home", overview: "Overview", support: "Support", font: "Font License (OFL)", copyright: "© 2026 Pixel Clock", rights: "All rights reserved", light: "Light mode", dark: "Dark mode", system: "System appearance" },
  ja: { brand: "ピクセル時計", scenes: "シーン", pets: "ペット", clock: "外観", widgets: "ウィジェット", privacy: "プライバシー", home: "ホーム", overview: "製品紹介", support: "サポート", font: "フォントライセンス (OFL)", copyright: "© 2026 Pixel Clock（ピクセル時計）", rights: "All rights reserved", light: "ライトモード", dark: "ダークモード", system: "システムに合わせる" },
}
const sections = ["scenes", "pets", "clock", "widgets"]
const themeIcons = { light: "sun", dark: "moon", system: "monitor" }

function LanguageMenu({ lang, onChange }) {
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <Button variant="language" aria-label="Language">
          <pixel-icon class="lang-menu__globe" name="globe" size="16" />
          <span lang={languages[lang].tag}>{languages[lang].name}</span>
          <pixel-icon class="lang-menu__chevron" name="chevron-down" size="16" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" aria-label="Language">
        <DropdownMenuRadioGroup value={lang} onValueChange={onChange}>
          {Object.entries(languages).map(([key, { name, tag }]) => (
            <DropdownMenuRadioItem key={key} value={key} lang={tag}>{name}</DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export function Site({ privacy = false, children }) {
  const [lang, setLang] = useState("zh")
  const [theme, setTheme] = useState("system")
  const [systemDark, setSystemDark] = useState(false)
  const [previewReset, setPreviewReset] = useState(0)
  const text = labels[lang]

  useEffect(() => {
    // Pixel Icon writes into its light DOM, so register it after hydration.
    if (!document.querySelector("script[data-pixel-icon]")) {
      const script = document.createElement("script")
      script.dataset.pixelIcon = ""
      script.src = "/assets/js/pixel-icon.min.js?v=20261130"
      document.head.append(script)
    }
    setLang(detectLang())
    const saved = readPreference("theme")
    if (saved === "light" || saved === "dark") setTheme(saved)
    const media = matchMedia("(prefers-color-scheme: dark)")
    const sync = () => setSystemDark(media.matches)
    sync()
    media.addEventListener("change", sync)
    return () => media.removeEventListener("change", sync)
  }, [])

  function changeLanguage(value) {
    const next = normalizeLang(value)
    if (!next) return
    setLang(next)
    savePreference("lang", next)
    const url = new URL(location.href)
    if (url.searchParams.has("lang")) {
      url.searchParams.set("lang", next)
      history.replaceState(history.state, "", url)
    }
  }

  useEffect(() => {
    document.documentElement.lang = languages[lang].tag
    document.documentElement.dataset.lang = lang
    document.title = document.querySelector("title").getAttribute(`data-${lang}`)
    const description = document.querySelector('meta[name="description"]')
    description.content = description.getAttribute(`data-${lang}`)
    window.PixelI18n = { getLang: () => lang, setLang: changeLanguage }
    window.dispatchEvent(new CustomEvent("langchange", { detail: { lang } }))
    return () => { delete window.PixelI18n }
  }, [lang])

  useEffect(() => {
    if (theme === "system") delete document.documentElement.dataset.theme
    else document.documentElement.dataset.theme = theme
  }, [theme])

  const sectionLinks = sections.map(key => <a key={key} href={`#${key}`}>{text[key]}</a>)
  return (
    <Preferences.Provider value={{ lang, dark: theme === "dark" || (theme === "system" && systemDark), previewReset }}>
      <header className="topbar">
        <div className="site-container topbar__inner">
          <a className="brand" href="/" aria-label="Pixel Clock">
            <img className="brand__icon pixelated" src="/assets/img/icons/cat.png" width="28" height="28" alt="" />
            <span className="brand__text"><span className="brand__en">PIXEL CLOCK</span><span className="brand__zh">{text.brand}</span></span>
          </a>
          <nav className="nav" aria-label="Main navigation">
            <div className="nav__links">
              {privacy ? <a href="/">{text.home}</a> : <span className="hide-mobile flex items-center gap-4">{sectionLinks}</span>}
              <a href="/privacy/" aria-current={privacy ? "page" : undefined} className={privacy ? "is-current" : undefined}>{text.privacy}</a>
            </div>
            <div className="theme-toggle" role="group" aria-label="Appearance">
              {Object.entries(themeIcons).map(([mode, icon]) => (
                <Button key={mode} variant="theme" data-set-theme={mode} aria-pressed={mode === theme} title={text[mode]} aria-label={text[mode]} onClick={() => {
                  setTheme(mode)
                  savePreference("theme", mode)
                  setPreviewReset(n => n + 1)
                }}><pixel-icon name={icon} size="16" /></Button>
              ))}
            </div>
            <LanguageMenu lang={lang} onChange={changeLanguage} />
          </nav>
        </div>
      </header>
      {children}
      <footer className="footer">
        <div className="site-container footer__inner">
          <span>{text.copyright}{privacy && ` · ${text.rights}`}</span>
          <div className="footer__links">
            {privacy ? <><a href="/">{text.overview}</a><a href="/#support">{text.support}</a></> : <>{sectionLinks}<a href="/privacy/">{lang === "en" ? "Privacy Policy" : text.privacy}</a></>}
            <a href="/assets/fonts/Silkscreen-OFL.txt">{text.font}</a>
          </div>
        </div>
      </footer>
    </Preferences.Provider>
  )
}
