(function () {
  var STORAGE_KEY = "pixel_timer_lang";
  var HTML_LANG_MAP = {
    zh: "zh-Hans",
    "zh-hant": "zh-Hant",
    en: "en",
    ja: "ja"
  };
  var LANG_LABELS = {
    zh: "简体中文",
    "zh-hant": "繁體中文",
    en: "English",
    ja: "日本語"
  };

  function normalizeLang(raw) {
    if (!raw) return null;
    var s = String(raw).trim().toLowerCase().replace(/_/g, "-");
    if (s === "zh-hant" || s === "zh-tw" || s === "zh-hk" || s === "zh-mo" || s === "tw" || s === "hk" || s === "hant" || s.indexOf("zh-hant-") === 0) {
      return "zh-hant";
    }
    if (s === "zh" || s === "zh-hans" || s === "zh-cn" || s === "zh-sg" || s === "cn" || s === "hans" || s.indexOf("zh-") === 0) {
      return "zh";
    }
    if (s === "ja" || s === "jp" || s.indexOf("ja-") === 0) {
      return "ja";
    }
    if (s === "en" || s.indexOf("en-") === 0) {
      return "en";
    }
    return null;
  }

  function detectLang() {
    var params = new URLSearchParams(window.location.search);
    var q = normalizeLang(params.get("lang"));
    if (q) return q;
    try {
      var saved = normalizeLang(localStorage.getItem(STORAGE_KEY));
      if (saved) return saved;
    } catch (_) {}
    var prefs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || "en"];
    for (var i = 0; i < prefs.length; i++) {
      var matched = normalizeLang(prefs[i]);
      if (matched) return matched;
    }
    return "en";
  }

  function getAttrText(el, lang) {
    var text = el.getAttribute("data-" + lang);
    if (text !== null) return text;
    if (lang === "zh-hant") {
      text = el.getAttribute("data-zh");
      if (text !== null) return text;
    }
    text = el.getAttribute("data-en");
    if (text !== null) return text;
    return el.getAttribute("data-zh");
  }

  function applyLang(lang, persist) {
    lang = normalizeLang(lang) || "en";
    document.documentElement.lang = HTML_LANG_MAP[lang] || "en";
    document.documentElement.dataset.lang = lang;

    var nodes = document.querySelectorAll("[data-zh][data-en]");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var text = getAttrText(el, lang);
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
      var nextTitle = getAttrText(titleEl, lang);
      if (nextTitle !== null) document.title = nextTitle;
    }

    var descEl = document.querySelector('meta[name="description"][data-zh][data-en]');
    if (descEl) {
      var nextDesc = getAttrText(descEl, lang);
      if (nextDesc !== null) descEl.setAttribute("content", nextDesc);
    }

    var btns = document.querySelectorAll("[data-set-lang]");
    for (var j = 0; j < btns.length; j++) {
      var b = btns[j];
      var active = b.getAttribute("data-set-lang") === lang ? "true" : "false";
      if (b.getAttribute("role") === "option") {
        b.setAttribute("aria-selected", active);
      } else {
        b.setAttribute("aria-pressed", active);
      }
    }

    var currentLabels = document.querySelectorAll("[data-lang-current]");
    for (var k = 0; k < currentLabels.length; k++) {
      currentLabels[k].textContent = LANG_LABELS[lang] || LANG_LABELS.en;
      currentLabels[k].setAttribute("lang", HTML_LANG_MAP[lang] || "en");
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
    var table = {
      zh: { light: "浅色模式", dark: "暗黑模式", system: "跟随系统" },
      "zh-hant": { light: "淺色模式", dark: "深色模式", system: "跟隨系統" },
      ja: { light: "ライトモード", dark: "ダークモード", system: "システムに合わせる" },
      en: { light: "Light mode", dark: "Dark mode", system: "System appearance" }
    };
    var labels = table[lang] || table.en;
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

  function closeLangMenus(exceptMenu) {
    var menus = document.querySelectorAll("[data-lang-menu]");
    for (var i = 0; i < menus.length; i++) {
      var menu = menus[i];
      if (exceptMenu && menu === exceptMenu) continue;
      var trigger = menu.querySelector("[data-lang-trigger]");
      var list = menu.querySelector(".lang-menu__list");
      if (trigger) trigger.setAttribute("aria-expanded", "false");
      if (list) list.hidden = true;
    }
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeLangMenus(null);
    }
  });

  document.addEventListener("click", function (e) {
    var langTrigger = e.target.closest("[data-lang-trigger]");
    if (langTrigger) {
      var menu = langTrigger.closest("[data-lang-menu]");
      var list = menu ? menu.querySelector(".lang-menu__list") : null;
      var isOpen = langTrigger.getAttribute("aria-expanded") === "true";
      closeLangMenus(menu);
      if (list) {
        langTrigger.setAttribute("aria-expanded", isOpen ? "false" : "true");
        list.hidden = isOpen;
      }
      return;
    }

    var langBtn = e.target.closest("[data-set-lang]");
    if (langBtn) {
      var next = normalizeLang(langBtn.getAttribute("data-set-lang"));
      if (next) {
        applyLang(next, true);
        updateThemeLabels(next);
      }
      closeLangMenus(null);
      return;
    }

    if (!e.target.closest("[data-lang-menu]")) {
      closeLangMenus(null);
    }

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
