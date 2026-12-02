
export function Widgets({ t }) {
  return (
    <section className="section" id="widgets">
      <div className="site-container">
        <div className="section__head section__head--row">
          <div>
            <div className="kicker">04 / WIDGETS, SCREENSAVER &amp; DETAILS</div>
            <h2 className="section__title">{t("home-screen-widgets-screensaver-everyday-details")}</h2>
          </div>
          <p className="section__lead">{t("more-than-a-full-screen-desk-clock")}</p>
        </div>
        <div className="widget-showcase">
          <div className="widget-showcase__copy">
            <div className="panel__label">{t("home-screen-widgets")}</div>
            <h3 className="widget-showcase__title">{t("pixel-landscapes-right-on-your-home-screen")}</h3>
            <p className="widget-showcase__desc">{t("available-in-small-and-medium-sizes-widgets")}</p>
            <ul className="check-list">
              <li>{t("small-centered-pixel-time-over-square-scenery")}</li>
              <li>{t("medium-adds-localized-date-weekday-over-wide")}</li>
              <li>{t("automatically-shifts-between-daylight-nightfall")}</li>
            </ul>
          </div>
          <div className="widget-board" aria-label="iPhone Home Screen widget previews">
            <div className="widget-row">
              <div className="ios-widget ios-widget--small">
                <img className="pixelated" src="/assets/img/widgets/small-city-day.png?v=20261130-city2" width="158" height="158" loading="lazy" alt="Small widget daylight preview" />
                <div className="ios-widget__overlay ios-widget__overlay--light">
                  <span className="ios-widget__time">10:00</span>
                </div>
              </div>
              <div className="ios-widget ios-widget--medium">
                <img className="pixelated" src="/assets/img/widgets/medium-city-day.png?v=20261130-city2" width="260" height="120" loading="lazy" alt="Medium widget daylight preview" />
                <div className="ios-widget__overlay ios-widget__overlay--light ios-widget__overlay--wide">
                  <span className="ios-widget__date">{t("mon-nov-30")}</span>
                  <span className="ios-widget__time">10:00</span>
                </div>
              </div>
            </div>
            <div className="widget-row">
              <div className="ios-widget ios-widget--small">
                <img className="pixelated" src="/assets/img/widgets/small-lake-night.png?v=20261130-grove" width="158" height="158" loading="lazy" alt="Small widget nightfall preview" />
                <div className="ios-widget__overlay ios-widget__overlay--dark">
                  <span className="ios-widget__time">22:00</span>
                </div>
              </div>
              <div className="ios-widget ios-widget--medium">
                <img className="pixelated" src="/assets/img/widgets/medium-pixelmart-dusk.png" width="260" height="120" loading="lazy" alt="Medium widget twilight preview" />
                <div className="ios-widget__overlay ios-widget__overlay--dark ios-widget__overlay--wide">
                  <span className="ios-widget__date">{t("mon-nov-30")}</span>
                  <span className="ios-widget__time">18:35</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="screensaver-box">
          <div className="screensaver-box__head">
            <div>
              <div className="panel__label">{t("auto-cycling-screensaver")}</div>
              <h3 className="screensaver-box__title">{t("four-scene-auto-cycling-screensaver")}</h3>
            </div>
            <p className="screensaver-box__desc">{t("using-your-iphone-as-a-desk-or")}</p>
          </div>
          <div className="screensaver-flow">
            <figure className="ss-frame">
              <img className="pixelated" src="/assets/img/scenes/city-day.png?v=20261130-city2" width="260" height="120" loading="lazy" alt="Screensaver frame 1: Tideline City" />
              <span className="ss-frame__pill">{t("screensaver-city-1-4")}</span>
            </figure>
            <figure className="ss-frame">
              <img className="pixelated" src="/assets/img/scenes/reedcove-day.png" width="260" height="120" loading="lazy" alt="Screensaver frame 2: Reed Cove" />
              <span className="ss-frame__pill">{t("screensaver-cove-2-4")}</span>
            </figure>
            <figure className="ss-frame">
              <img className="pixelated" src="/assets/img/scenes/pixelmart-dusk.png" width="260" height="120" loading="lazy" alt="Screensaver frame 3: Pixel Mart" />
              <span className="ss-frame__pill">{t("screensaver-mart-3-4")}</span>
            </figure>
            <figure className="ss-frame">
              <img className="pixelated" src="/assets/img/scenes/lake-night.png?v=20261130-grove" width="260" height="120" loading="lazy" alt="Screensaver frame 4: Lakeside" />
              <span className="ss-frame__pill">{t("screensaver-lake-4-4")}</span>
            </figure>
          </div>
        </div>
        <div className="split-grid">
          <div className="panel">
            <div className="panel__label">{t("three-alternate-app-icons")}</div>
            <p className="panel__intro">{t("switch-your-home-screen-app-icon-anytime")}</p>
            <div className="icon-row">
              <div className="mini-item">
                <img className="mini-item__icon pixelated" src="/assets/img/icons/cat.png" width="56" height="56" loading="lazy" alt="Cat app icon" />
                <strong>{t("cat")}</strong>
                <span>{t("default-2")}</span>
              </div>
              <div className="mini-item">
                <img className="mini-item__icon pixelated" src="/assets/img/icons/puppy.png" width="56" height="56" loading="lazy" alt="Puppy app icon" />
                <strong>{t("puppy")}</strong>
                <span>{t("alternate")}</span>
              </div>
              <div className="mini-item">
                <img className="mini-item__icon pixelated" src="/assets/img/icons/chick.png" width="56" height="56" loading="lazy" alt="Chick app icon" />
                <strong>{t("chick")}</strong>
                <span>{t("alternate")}</span>
              </div>
            </div>
          </div>
          <div className="panel">
            <div className="panel__label">{t("everyday-essentials")}</div>
            <dl className="spec-list">
              <div className="spec-row">
                <dt>{t("portrait-landscape-keep-awake")}</dt>
                <dd>{t("dedicated-portrait-landscape-layouts-with-keep-awake")}</dd>
              </div>
              <div className="spec-row">
                <dt>{t("time-date-formats")}</dt>
                <dd>{t("12-24-hour-toggle-optional-date-line")}</dd>
              </div>
              <div className="spec-row">
                <dt>{t("8-app-languages")}</dt>
                <dd>{t("in-settings-general-language-follow-the-system")}</dd>
              </div>
              <div className="spec-row">
                <dt>{t("privacy-first")}</dt>
                <dd>{t("no-servers-no-third-party-sdks-everything")} <a className="inline-link" href="/privacy/">{t("privacy-policy")}</a></dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
