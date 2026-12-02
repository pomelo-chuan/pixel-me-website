
export function Clock({ t }) {
  return (
    <section className="section" id="clock">
      <div className="site-container">
        <div className="section__head section__head--row">
          <div>
            <div className="kicker">03 / CLOCK APPEARANCE</div>
            <h2 className="section__title">{t("3-clock-faces-6-pixel-typefaces-visual")}</h2>
          </div>
          <p className="section__lead">{t("tap-the-clock-or-date-to-open")}</p>
        </div>
        <div className="sub-block">
          <div className="sub-block__head">
            <h3 className="sub-block__title">{t("three-clock-faces-80-140-fine-scaling")}</h3>
            <span className="sub-block__note">{t("date-am-pm-scale-in-proportion")}</span>
          </div>
          <div className="face-grid">
            <article className="face-card">
              <img className="face-card__img pixelated" src="/assets/img/clock/face-digital.png?v=20261130-city2" width="316" height="316" loading="lazy" alt="Digital horizontal clock face on Tideline City" />
              <div className="face-card__body">
                <div className="scene-card__top">
                  <span className="scene-card__name">{t("digital")}</span>
                  <span className="scene-card__code">01</span>
                </div>
                <p className="scene-card__desc">{t("classic-wide-horizontal-digits-with-a-1")}</p>
              </div>
            </article>
            <article className="face-card">
              <img className="face-card__img pixelated" src="/assets/img/clock/face-round.png?v=20261130-grove" width="316" height="316" loading="lazy" alt="Round pixel analog dial on moonlit Lakeside" />
              <div className="face-card__body">
                <div className="scene-card__top">
                  <span className="scene-card__name">{t("round-dial")}</span>
                  <span className="scene-card__code">02</span>
                </div>
                <p className="scene-card__desc">{t("minimal-pixel-grid-analog-dial-with-12")}</p>
              </div>
            </article>
            <article className="face-card">
              <img className="face-card__img pixelated" src="/assets/img/clock/face-stacked.png" width="316" height="316" loading="lazy" alt="Stacked digits clock face on Pixel Mart at night" />
              <div className="face-card__body">
                <div className="scene-card__top">
                  <span className="scene-card__name">{t("stacked-digits")}</span>
                  <span className="scene-card__code">03</span>
                </div>
                <p className="scene-card__desc">{t("bold-two-line-stacked-hours-and-minutes")}</p>
              </div>
            </article>
          </div>
        </div>
        <div className="sub-block">
          <div className="sub-block__head">
            <h3 className="sub-block__title">{t("six-curated-pixel-typefaces")}</h3>
            <span className="sub-block__note">{t("open-source-ofl-fonts-with-built-in")}</span>
          </div>
          <div className="font-grid">
            <article className="font-card">
              <div className="font-card__specimen">
                <img className="pixelated" src="/assets/img/clock/font-original.png" width="240" height="88" loading="lazy" alt="Original pixel bitmap digits 08:42" />
              </div>
              <div className="font-card__meta">
                <strong>{t("original")}</strong>
                <span>{t("custom-bitmap")}</span>
              </div>
            </article>
            <article className="font-card">
              <div className="font-card__specimen">
                <img className="pixelated" src="/assets/img/clock/font-fusion.png" width="240" height="88" loading="lazy" alt="Fusion Pixel digits 08:42" />
              </div>
              <div className="font-card__meta">
                <strong>{t("fusion")}</strong>
                <span>Fusion Pixel 12px</span>
              </div>
            </article>
            <article className="font-card">
              <div className="font-card__specimen">
                <img className="pixelated" src="/assets/img/clock/font-arcade.png" width="240" height="88" loading="lazy" alt="Silkscreen Arcade digits 08:42" />
              </div>
              <div className="font-card__meta">
                <strong>{t("arcade")}</strong>
                <span>Silkscreen</span>
              </div>
            </article>
            <article className="font-card">
              <div className="font-card__specimen">
                <img className="pixelated" src="/assets/img/clock/font-dots.png" width="240" height="88" loading="lazy" alt="Doto Dots digits 08:42" />
              </div>
              <div className="font-card__meta">
                <strong>{t("dots")}</strong>
                <span>Doto</span>
              </div>
            </article>
            <article className="font-card">
              <div className="font-card__specimen">
                <img className="pixelated" src="/assets/img/clock/font-lcd.png" width="240" height="88" loading="lazy" alt="DSEG7 Classic LCD digits 08:42" />
              </div>
              <div className="font-card__meta">
                <strong>{t("lcd")}</strong>
                <span>DSEG7 Classic</span>
              </div>
            </article>
            <article className="font-card">
              <div className="font-card__specimen">
                <img className="pixelated" src="/assets/img/clock/font-crt.png" width="240" height="88" loading="lazy" alt="Sixtyfour CRT digits 08:42" />
              </div>
              <div className="font-card__meta">
                <strong>{t("crt")}</strong>
                <span>Sixtyfour</span>
              </div>
            </article>
          </div>
        </div>
        <div className="sub-block">
          <div className="sub-block__head">
            <h3 className="sub-block__title">{t("colors-strokes-pixel-shadows")}</h3>
            <span className="sub-block__note">{t("adapts-automatically-to-sunlight-or-customize-freely")}</span>
          </div>
          <div className="effect-grid">
            <figure className="effect-card">
              <img className="pixelated" src="/assets/img/clock/effect-auto.png?v=20261130-city2" width="520" height="240" loading="lazy" alt="Auto sunlight adaptive ink" />
              <figcaption>
                <strong>{t("auto-sunlight")}</strong>
                <span>{t("slate-ink-by-day-warm-cream-at")}</span>
              </figcaption>
            </figure>
            <figure className="effect-card">
              <img className="pixelated" src="/assets/img/clock/effect-cream-stroke.png" width="520" height="240" loading="lazy" alt="Warm cream fill with thin charcoal stroke" />
              <figcaption>
                <strong>{t("warm-cream-thin-stroke")}</strong>
                <span>{t("crisp-legibility-over-bright-skies-water")}</span>
              </figcaption>
            </figure>
            <figure className="effect-card">
              <img className="pixelated" src="/assets/img/clock/effect-gold-pixel.png" width="520" height="240" loading="lazy" alt="Sunset gold fill with retro brown stroke and pixel shadow" />
              <figcaption>
                <strong>{t("sunset-gold-bold-stroke-pixel-shadow")}</strong>
                <span>{t("retro-handheld-depth-paired-with-twilight-clouds")}</span>
              </figcaption>
            </figure>
            <figure className="effect-card">
              <img className="pixelated" src="/assets/img/clock/effect-mint-night.png?v=20261130-grove" width="520" height="240" loading="lazy" alt="Mint green fill with lake green stroke on moonlit lake" />
              <figcaption>
                <strong>{t("mint-green-lake-green-stroke")}</strong>
                <span>{t("gentle-night-glow-with-balanced-contrast")}</span>
              </figcaption>
            </figure>
          </div>
          <div className="palette-bar">
            <div className="palette-bar__group">
              <span className="palette-bar__label">{t("curated-swatches")}</span>
              <div className="swatches">
                <span className="swatch">
                  <i style={{ background: "#FFF3D8" }} />
                  <em>{t("cream")}</em>
                </span>
                <span className="swatch">
                  <i style={{ background: "#302C43" }} />
                  <em>{t("slate")}</em>
                </span>
                <span className="swatch">
                  <i style={{ background: "#CFEFFF" }} />
                  <em>{t("sky")}</em>
                </span>
                <span className="swatch">
                  <i style={{ background: "#B4E6C5" }} />
                  <em>{t("mint")}</em>
                </span>
                <span className="swatch">
                  <i style={{ background: "#FFD07A" }} />
                  <em>{t("gold")}</em>
                </span>
                <span className="swatch">
                  <i style={{ background: "#FF9B85" }} />
                  <em>{t("coral")}</em>
                </span>
                <span className="swatch">
                  <i className="swatch__rainbow" />
                  <em>{t("custom-picker")}</em>
                </span>
              </div>
            </div>
            <div className="palette-bar__group">
              <span className="palette-bar__label">{t("stroke-shadow")}</span>
              <div className="pill-specs">
                <span>{t("stroke-width-slide-from-0-off-to")}</span>
                <span>{t("shadow-off-pixel-soft-with-strength-slider")}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
