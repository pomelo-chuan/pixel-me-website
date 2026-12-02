export function PolicyHeader({ t }) {
  return (
    <div className="doc-hero">
      <div className="kicker">
        <span className="kicker__dot" />
        <span>PRIVACY POLICY</span>
      </div>
      <h1 className="doc-hero__title">{t("pixel-clock-privacy-policy")}</h1>
      <div className="doc-hero__meta">
        <span>{t("applies-to-pixel-clock-ios-app-home")}</span>
        <span>{t("effective-date-november-29-2026")}</span>
      </div>
      <div className="summary-grid" aria-label="Privacy summary">
        <div className="summary-card">
          <div className="summary-card__k">{t("data-collection")}</div>
          <div className="summary-card__v summary-card__v--good">{t("no-personal-data-collected")}</div>
        </div>
        <div className="summary-card">
          <div className="summary-card__k">{t("network-sdks")}</div>
          <div className="summary-card__v summary-card__v--good">{t("100-offline-no-third-party-sdks")}</div>
        </div>
        <div className="summary-card">
          <div className="summary-card__k">{t("location-optional")}</div>
          <div className="summary-card__v">{t("optional-approximate-location-on-device-only")}</div>
        </div>
        <div className="summary-card">
          <div className="summary-card__k">{t("local-storage")}</div>
          <div className="summary-card__v">{t("preferences-stored-locally-on-your-iphone")}</div>
        </div>
      </div>
    </div>
  )
}
