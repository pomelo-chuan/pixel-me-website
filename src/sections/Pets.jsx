import { usePreferences } from "../lib/preferences"

export function Pets({ t }) {
  const { lang } = usePreferences()
  return (
    <section className="section" id="pets">
      <div className="site-container">
        <div className="section__head section__head--row">
          <div>
            <div className="kicker">02 / PIXEL PETS &amp; INTERACTION</div>
            <h2 className="section__title">{t("four-pixel-companions-with-daily-routines")}</h2>
          </div>
          <p className="section__lead">{t("each-pet-runs-on-hand-drawn-multi")}</p>
        </div>
        <div className="pet-grid">
          <article className="pet-card">
            <div className="pet-card__top">
              <div className="pet-card__id">
                <img className="pet-card__avatar pixelated" src="/assets/img/pets/cat.png" width="44" height="39" loading="lazy" alt="Orange & white cat" />
                <div>
                  <h3 className="pet-card__name">{t("orange-white-cat")}</h3>
                  <span className="pet-card__meta">{t("default-13-actions")}</span>
                </div>
              </div>
              <span className="scene-card__code">PET 01</span>
            </div>
            <div className="pet-card__strip-wrap">
              <img className="pet-card__strip pixelated" src="/assets/img/pets/cat-strip.png" width="168" height="28" loading="lazy" alt="Cat action frames: idle, yarn, box, butterfly, cheer" />
            </div>
            <p className="pet-card__desc">{t("stretches-and-washes-at-6-am-plays")}</p>
          </article>
          <article className="pet-card">
            <div className="pet-card__top">
              <div className="pet-card__id">
                <img className="pet-card__avatar pixelated" src="/assets/img/pets/akita.png" width="44" height="39" loading="lazy" alt="Floppy-eared puppy" />
                <div>
                  <h3 className="pet-card__name">{t("floppy-eared-puppy")}</h3>
                  <span className="pet-card__meta">{t("playful-8-actions")}</span>
                </div>
              </div>
              <span className="scene-card__code">PET 02</span>
            </div>
            <div className="pet-card__strip-wrap">
              <img className="pet-card__strip pixelated" src="/assets/img/pets/akita-strip.png" width="168" height="28" loading="lazy" alt="Puppy action frames: idle, ball, run, head tilt, cheer" />
            </div>
            <p className="pet-card__desc">{t("bounds-across-the-quay-after-its-morning")}</p>
          </article>
          <article className="pet-card">
            <div className="pet-card__top">
              <div className="pet-card__id">
                <img className="pet-card__avatar pixelated" src="/assets/img/pets/chick.png" width="44" height="39" loading="lazy" alt="Chick" />
                <div>
                  <h3 className="pet-card__name">{t("chick")}</h3>
                  <span className="pet-card__meta">{t("grows-daily-9-actions")}</span>
                </div>
              </div>
              <span className="scene-card__code">PET 03</span>
            </div>
            <div className="pet-card__strip-wrap">
              <img className="pet-card__strip pixelated" src="/assets/img/pets/chick-strip.png" width="168" height="28" loading="lazy" alt="Chick action frames: hatch, peck, dash, crow, cheer" />
            </div>
            <p className="pet-card__desc">{t("plays-out-a-charming-one-day-growth")}</p>
          </article>
          <article className="pet-card">
            <div className="pet-card__top">
              <div className="pet-card__id">
                <img className="pet-card__avatar pixelated" src="/assets/img/pets/duckling.png" width="44" height="39" loading="lazy" alt="Lake duckling" />
                <div>
                  <h3 className="pet-card__name">{t("lake-duckling")}</h3>
                  <span className="pet-card__meta">{t("scene-easter-egg-5-actions")}</span>
                </div>
              </div>
              <span className="scene-card__code">PET 04</span>
            </div>
            <div className="pet-card__strip-wrap">
              <img className="pet-card__strip pixelated" src="/assets/img/pets/duckling-strip.png" width="168" height="28" loading="lazy" alt="Duckling action frames: idle, waddle, flap, splash, sleep" />
            </div>
            <p className="pet-card__desc">{t("waddles-along-the-shore-and-flaps-its")}</p>
          </article>
        </div>
        <div className="story-grid">
          <article className="story-card">
            <div className="story-card__visuals">
              <img className="story-card__scene pixelated" src="/assets/img/pets/scene-hourly-sign.png?v=20261130-city2" width="260" height="120" loading="lazy" alt="Cat holding 18:00 hourly time sign in Tideline City" />
              <div className="sign-parade" aria-label="All four pets holding hourly signs">
                <figure className="sign-parade__item">
                  <img className="pixelated" src="/assets/img/pets/sign-cat.png" width="44" height="46" loading="lazy" alt="Cat holding 10:00 sign" />
                  <figcaption>10:00</figcaption>
                </figure>
                <figure className="sign-parade__item">
                  <img className="pixelated" src="/assets/img/pets/sign-akita.png" width="44" height="46" loading="lazy" alt="Puppy holding 12:00 sign" />
                  <figcaption>12:00</figcaption>
                </figure>
                <figure className="sign-parade__item">
                  <img className="pixelated" src="/assets/img/pets/sign-chick.png" width="44" height="46" loading="lazy" alt="Chick holding 18:00 sign" />
                  <figcaption>18:00</figcaption>
                </figure>
                <figure className="sign-parade__item sign-parade__item--night">
                  <img className="pixelated" src="/assets/img/pets/sign-duckling.png" width="44" height="46" loading="lazy" alt="Duckling holding glowing 22:00 night sign" />
                  <figcaption>22:00</figcaption>
                </figure>
              </div>
            </div>
            <div className="story-card__body">
              <div className="panel__label">{t("hourly-time-sign")}</div>
              <h3 className="story-card__title">{t("hourly-time-signs-with-warm-night-glow")}</h3>
              <p className="story-card__desc">{t("at-the-top-of-every-hour-your")}</p>
            </div>
          </article>
          <article className="story-card">
            <div className="story-card__visuals">
              <img className="story-card__scene pixelated" src="/assets/img/pets/scene-interact-cheer.png" width="260" height="120" loading="lazy" alt="Lake duckling splashing with a heart in Reed Cove" />
              <div className="story-mini-row">
                <figure className="story-mini-card">
                  <img className="pixelated" src="/assets/img/pets/scene-hourly-sign-night.png" width="260" height="120" loading="lazy" alt="Puppy holding 22:00 glowing night sign at Pixel Mart" />
                  <figcaption>{t("night-glow-sign-22-00")}</figcaption>
                </figure>
                <figure className="story-mini-card">
                  <img className="pixelated" src="/assets/img/widgets/medium-lake-night.png?v=20261130-grove" width="260" height="120" loading="lazy" alt="Puppy sleeping peacefully by Lakeside at night" />
                  <figcaption>{t("night-routine-shore-nap")}</figcaption>
                </figure>
              </div>
            </div>
            <div className="story-card__body">
              <div className="panel__label">{t("tap-drag-accessibility")}</div>
              <h3 className="story-card__title">{t("tap-to-cheer-drag-anywhere-reduce-motion")}</h3>
              <p className="story-card__desc">{t("tap-your-pet-to-trigger-a-joyful")}</p>
            </div>
          </article>
        </div>
        <a className="field-note-link" href={`/notes/pixel-paws/?lang=${lang}`}>{t("pixel-paws-note")} <pixel-icon name="chevron-right" size="16" aria-hidden="true" /></a>
      </div>
    </section>
  )
}
