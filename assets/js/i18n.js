(function () {
  var STORAGE_KEY = "pixel_timer_lang";

  function detectLang() {
    var params = new URLSearchParams(window.location.search);
    var q = params.get("lang");
    if (q === "zh" || q === "en") return q;
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "zh" || saved === "en") return saved;
    } catch (_) {}
    var nav = (navigator.language || "en").toLowerCase();
    return nav.startsWith("zh") ? "zh" : "en";
  }

  function applyLang(lang, persist) {
    document.documentElement.lang = lang === "zh" ? "zh-Hans" : "en";
    document.documentElement.dataset.lang = lang;

    var nodes = document.querySelectorAll("[data-zh][data-en]");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var text = el.getAttribute("data-" + lang);
      if (text !== null) {
        if (el.hasAttribute("data-html")) {
          el.innerHTML = text;
        } else {
          el.textContent = text;
        }
      }
    }

    var titleEl = document.querySelector("title[data-zh][data-en]");
    if (titleEl) {
      document.title = titleEl.getAttribute("data-" + lang);
    }

    var descEl = document.querySelector('meta[name="description"][data-zh][data-en]');
    if (descEl) {
      descEl.setAttribute("content", descEl.getAttribute("data-" + lang));
    }

    var btns = document.querySelectorAll("[data-set-lang]");
    for (var j = 0; j < btns.length; j++) {
      var b = btns[j];
      b.setAttribute("aria-pressed", b.getAttribute("data-set-lang") === lang ? "true" : "false");
    }

    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, lang);
      } catch (_) {}
    }

    window.dispatchEvent(new CustomEvent("langchange", { detail: { lang: lang } }));
  }

  var THEME_KEY = "pixel_timer_theme";

  function detectTheme() {
    try {
      var saved = localStorage.getItem(THEME_KEY);
      if (saved === "light" || saved === "dark" || saved === "system") return saved;
    } catch (_) {}
    return "system";
  }

  function updateThemeLabels(lang) {
    var labels = {
      light:  lang === "zh" ? "浅色模式" : "Light mode",
      dark:   lang === "zh" ? "暗黑模式" : "Dark mode",
      system: lang === "zh" ? "跟随系统" : "System appearance"
    };
    var btns = document.querySelectorAll("[data-set-theme]");
    for (var i = 0; i < btns.length; i++) {
      var mode = btns[i].getAttribute("data-set-theme");
      if (labels[mode]) {
        btns[i].setAttribute("title", labels[mode]);
        btns[i].setAttribute("aria-label", labels[mode]);
      }
    }
  }

  function isDarkActive() {
    var attr = document.documentElement.getAttribute("data-theme");
    if (attr === "dark") return true;
    if (attr === "light") return false;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  function syncHeroToTheme() {
    var stage = document.querySelector("[data-hero-stage]");
    if (!stage) return;
    var screen = stage.querySelector(".hero-frame__screen");
    if (!screen || screen.getAttribute("data-hero-manual") === "true") return;
    var phase = isDarkActive() ? "night" : "dusk";
    var pill = stage.querySelector('[data-hero-set="' + phase + '"]');
    if (pill) {
      applyHeroPill(stage, pill, false);
    }
  }

  function applyHeroPill(stage, pill, manual) {
    var screen = stage.querySelector(".hero-frame__screen");
    var customImg = stage.querySelector('[data-hero-img="custom"]');
    var hh = stage.querySelector("[data-hero-hh]");
    var mm = stage.querySelector("[data-hero-mm]");
    if (!screen || !customImg) return;

    var src = pill.getAttribute("data-src");
    var time = (pill.getAttribute("data-time") || "18:07").split(":");
    var tone = pill.getAttribute("data-tone") || "bright";

    customImg.setAttribute("src", src);
    screen.setAttribute("data-hero-phase", "custom");
    screen.setAttribute("data-hero-tone", tone);
    if (manual) {
      screen.setAttribute("data-hero-manual", "true");
    }
    if (hh && time[0]) hh.textContent = time[0];
    if (mm && time[1]) mm.textContent = time[1];

    var pills = stage.querySelectorAll("[data-hero-set]");
    for (var i = 0; i < pills.length; i++) {
      pills[i].setAttribute("aria-pressed", pills[i] === pill ? "true" : "false");
    }
  }

  function applyTheme(mode, persist) {
    if (mode !== "light" && mode !== "dark" && mode !== "system") mode = "system";
    if (mode === "system") {
      document.documentElement.removeAttribute("data-theme");
    } else {
      document.documentElement.setAttribute("data-theme", mode);
    }
    if (persist) {
      try {
        if (mode === "system") {
          localStorage.removeItem(THEME_KEY);
        } else {
          localStorage.setItem(THEME_KEY, mode);
        }
      } catch (_) {}
    }
    var btns = document.querySelectorAll("[data-set-theme]");
    for (var i = 0; i < btns.length; i++) {
      btns[i].setAttribute("aria-pressed", btns[i].getAttribute("data-set-theme") === mode ? "true" : "false");
    }
    syncHeroToTheme();
  }

  var initial = detectLang();
  applyLang(initial, false);
  applyTheme(detectTheme(), false);
  updateThemeLabels(initial);

  document.addEventListener("click", function (e) {
    var themeBtn = e.target.closest("[data-set-theme]");
    if (themeBtn) {
      var stage = document.querySelector("[data-hero-stage]");
      if (stage) {
        var screen = stage.querySelector(".hero-frame__screen");
        if (screen) screen.removeAttribute("data-hero-manual");
      }
      applyTheme(themeBtn.getAttribute("data-set-theme"), true);
      return;
    }

    var langBtn = e.target.closest("[data-set-lang]");
    if (langBtn) {
      var next = langBtn.getAttribute("data-set-lang");
      if (next === "zh" || next === "en") {
        applyLang(next, true);
        updateThemeLabels(next);
      }
      return;
    }

    var heroPill = e.target.closest("[data-hero-set]");
    if (heroPill) {
      var heroStage = heroPill.closest("[data-hero-stage]");
      if (heroStage) applyHeroPill(heroStage, heroPill, true);
      return;
    }

    var sceneChip = e.target.closest("[data-scene-src]");
    if (sceneChip) {
      var card = sceneChip.closest("[data-scene-card]");
      if (!card) return;
      var mainImg = card.querySelector("[data-scene-main]");
      var nextSrc = sceneChip.getAttribute("data-scene-src");
      if (mainImg && nextSrc) {
        mainImg.setAttribute("src", nextSrc);
      }
      var chips = card.querySelectorAll("[data-scene-src]");
      for (var i = 0; i < chips.length; i++) {
        chips[i].setAttribute("aria-pressed", chips[i] === sceneChip ? "true" : "false");
      }
    }
  });

  window.PixelI18n = {
    getLang: function () {
      return document.documentElement.dataset.lang || "zh";
    },
    setLang: function (lang) {
      applyLang(lang, true);
    }
  };
})();
