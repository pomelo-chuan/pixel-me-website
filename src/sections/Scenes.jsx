import { ScenePreview } from "../components/previews"

export function Scenes({ t }) {
  return (
    <section className="section" id="scenes">
      <div className="site-container">
        <div className="section__head section__head--row">
          <div>
            <div className="kicker">01 / SCENES &amp; DAYLIGHT</div>
            <h2 className="section__title">{t("four-pixel-landscapes-following-real-daylight")}</h2>
          </div>
          <p className="section__lead">{t("every-landscape-is-composited-live-in-spritekit")}</p>
        </div>
        <div className="solar-banner">
          <div className="solar-banner__head">
            <div>
              <div className="panel__label">{t("on-device-solar-engine")}</div>
              <h3 className="solar-banner__title">{t("accurate-local-sunrise-sunset-100-offline")}</h3>
            </div>
            <p className="solar-banner__desc">{t("when-enabled-pixel-clock-computes-local-sunrise")}</p>
          </div>
          <div className="solar-strip">
            <figure className="solar-stop">
              <img className="pixelated" src="/assets/img/scenes/city-dawn.png?v=20261130-city2" width="260" height="120" loading="lazy" alt="Tideline City at dawn" />
              <figcaption>
                <span>{t("dawn-sunrise")}</span>
                <code>06:50</code>
              </figcaption>
            </figure>
            <figure className="solar-stop">
              <img className="pixelated" src="/assets/img/scenes/city-day.png?v=20261130-city2" width="260" height="120" loading="lazy" alt="Tideline City at noon" />
              <figcaption>
                <span>{t("day-noon")}</span>
                <code>12:50</code>
              </figcaption>
            </figure>
            <figure className="solar-stop">
              <img className="pixelated" src="/assets/img/scenes/city-dusk.png?v=20261130-city2" width="260" height="120" loading="lazy" alt="Tideline City at sunset" />
              <figcaption>
                <span>{t("sunset-dusk")}</span>
                <code>18:55</code>
              </figcaption>
            </figure>
            <figure className="solar-stop">
              <img className="pixelated" src="/assets/img/scenes/city-night.png?v=20261130-city2" width="260" height="120" loading="lazy" alt="Tideline City at night" />
              <figcaption>
                <span>{t("night-city-glow")}</span>
                <code>21:30</code>
              </figcaption>
            </figure>
          </div>
        </div>
        <div className="scene-grid">
          <article className="scene-card">
            <ScenePreview scene="city" initialPhase="dusk" name="Tideline City" version="v=20261130-city2" badge={t("default")} />
            <div className="scene-card__body">
              <div className="scene-card__top">
                <h3 className="scene-card__name">{t("tideline-city")}</h3>
                <span className="scene-card__code">SCENE 01</span>
              </div>
              <p className="scene-card__desc">{t("a-red-and-white-radio-mast-faces")}</p>
              <ul className="tag-list">
                <li>{t("48s-passing-train")}</li>
                <li>{t("solar-arc")}</li>
                <li>{t("night-city-lights")}</li>
              </ul>
            </div>
          </article>
          <article className="scene-card">
            <ScenePreview scene="lake" initialPhase="night" name="Lakeside" version="v=20261130-grove" />
            <div className="scene-card__body">
              <div className="scene-card__top">
                <h3 className="scene-card__name">{t("lakeside")}</h3>
                <span className="scene-card__code">SCENE 02</span>
              </div>
              <p className="scene-card__desc">{t("spruce-birch-and-oak-form-a-little")}</p>
              <ul className="tag-list">
                <li>{t("5-drifting-cloud-layers")}</li>
                <li>{t("lakeside-grove")}</li>
                <li>{t("sun-moon-reflections")}</li>
              </ul>
            </div>
          </article>
          <article className="scene-card">
            <ScenePreview scene="reedcove" initialPhase="day" name="Reed Cove" />
            <div className="scene-card__body">
              <div className="scene-card__top">
                <h3 className="scene-card__name">{t("reed-cove")}</h3>
                <span className="scene-card__code">SCENE 03</span>
              </div>
              <p className="scene-card__desc">{t("a-tall-ship-crosses-the-cove-every")}</p>
              <ul className="tag-list">
                <li>{t("two-masted-tall-ship")}</li>
                <li>{t("waves-on-the-sand")}</li>
                <li>{t("duckling-splash-easter-egg")}</li>
              </ul>
            </div>
          </article>
          <article className="scene-card">
            <ScenePreview scene="pixelmart" initialPhase="dusk" name="Pixel Mart" />
            <div className="scene-card__body">
              <div className="scene-card__top">
                <h3 className="scene-card__name">Pixel Mart</h3>
                <span className="scene-card__code">SCENE 04</span>
              </div>
              <p className="scene-card__desc">{t("a-cozy-corner-convenience-store-beneath-rolling")}</p>
              <ul className="tag-list">
                <li>{t("16s-passing-birds")}</li>
                <li>{t("cloudbank-pines")}</li>
                <li>{t("warm-night-storefront")}</li>
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
