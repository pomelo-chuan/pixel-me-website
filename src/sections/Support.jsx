
export function Support({ t }) {
  return (
    <section className="section" id="support">
      <div className="site-container">
        <div className="section__head">
          <div className="kicker">05 / FAQ &amp; SUPPORT</div>
          <h2 className="section__title">{t("faq-support")}</h2>
        </div>
        <div className="faq-list">
          <details className="faq-item">
            <summary>{t("how-do-i-add-the-pixel-clock")}</summary>
            <p>{t("after-installing-and-opening-the-app-once")}</p>
          </details>
          <details className="faq-item">
            <summary>{t("does-it-work-without-location-permission-is")}</summary>
            <p>{t("yes-all-core-features-work-without-location")}</p>
          </details>
          <details className="faq-item">
            <summary>{t("how-do-i-customize-the-clock-face")}</summary>
            <p>{t("tap-the-clock-or-date-directly-on")}</p>
          </details>
          <details className="faq-item">
            <summary>{t("which-iphone-models-and-ios-versions-are")}</summary>
            <p>{t("requires-an-iphone-running-ios-15-or")}</p>
          </details>
        </div>
        <div className="contact-strip">
          <span className="contact-strip__text">{t("questions-or-suggestions-open-settings-general-contact")}</span>
          <div className="contact-strip__actions">
            <a className="inline-link" href="mailto:chuan1992@hotmail.com">
              <code>chuan1992@hotmail.com</code>
            </a>
            <a className="inline-link" href="privacy/">{t("privacy-policy-2")}</a>
          </div>
        </div>
      </div>
    </section>
  )
}
