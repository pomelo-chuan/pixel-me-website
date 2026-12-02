import { HeroPreview } from "../components/previews"
import { Button } from "../components/ui/button"

export function Hero({ t }) {
  return (
    <section className="hero">
      <div className="site-container">
        <div className="hero__head">
          <div className="hero__copy">
            <div className="kicker">
              <span className="kicker__dot" />
              <span>{t("ios-15-100-offline-8-languages")}</span>
            </div>
            <h1 className="hero__title">{t("a-quiet-offline-pixel-clock-for-iphone")}</h1>
            <p className="hero__desc">{t("four-hand-crafted-pixel-landscapes-following-local")}</p>
          </div>
          <div className="hero__actions">
            <Button asChild><a href="#support">{t("coming-to-the-app-store")}</a></Button>
            <span className="hero__meta">{t("iphone-portrait-landscape-keep-awake-widgets")}</span>
          </div>
        </div>
        <HeroPreview title={t("tideline-city-orange-white-cat")} subtitle={t("tap-to-preview-local-daylight-transitions")} />
        <div className="stat-strip" aria-label="Key highlights">
          <div className="stat-card">
            <div className="stat-card__num">04</div>
            <div className="stat-card__label">{t("living-pixel-landscapes")}</div>
            <div className="stat-card__sub">{t("night-dawn-day-dusk")}</div>
          </div>
          <div className="stat-card">
            <div className="stat-card__num">04</div>
            <div className="stat-card__label">{t("pixel-pets-35-actions")}</div>
            <div className="stat-card__sub">{t("free-drag-hourly-signs")}</div>
          </div>
          <div className="stat-card">
            <div className="stat-card__num">3×6</div>
            <div className="stat-card__label">{t("clock-faces-typefaces")}</div>
            <div className="stat-card__sub">{t("color-stroke-shadow")}</div>
          </div>
          <div className="stat-card">
            <div className="stat-card__num">100%</div>
            <div className="stat-card__label">{t("fully-offline-on-device")}</div>
            <div className="stat-card__sub">{t("no-ads-no-tracking")}</div>
          </div>
        </div>
      </div>
    </section>
  )
}
