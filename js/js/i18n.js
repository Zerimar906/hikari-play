// js/i18n.js
(function () {
  const MAP_LANG = {
    "Español": "es",
    "English": "en",
    "日本語": "ja"
  };

  const resources = {
    es: {
      translation: {
        chat: {
          global_room: "Chat Global",
          input_placeholder: "Escribe un mensaje o emoji...",
          muted_banner: "Estás silenciado en el Chat Global. Tiempo restante: {{time}}."
        }
      }
    },
    en: {
      translation: {
        chat: {
          global_room: "Global Chat",
          input_placeholder: "Type a message or emoji...",
          muted_banner: "You are muted in Global Chat. Remaining time: {{time}}."
        }
      }
    },
    ja: {
      translation: {
        chat: {
          global_room: "全体チャット",
          input_placeholder: "メッセージや絵文字を入力...",
          muted_banner: "全体チャットでミュートされています。残り時間：{{time}}。"
        }
      }
    }
  };

  function getCurrentLng() {
    const saved = localStorage.getItem("hikariAppLang") || "Español";
    return MAP_LANG[saved] || "es";
  }

  function applyDom(root = document) {
    if (!window.i18next || !window.i18next.isInitialized) return;

    document.documentElement.lang = window.i18next.language;

    root.querySelectorAll("[data-i18n]").forEach((el) => {
      const val = window.i18next.t(el.getAttribute("data-i18n"));
      if (el.tagName === "TITLE") document.title = val;
      else el.textContent = val;
    });

    root.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      el.setAttribute("placeholder", window.i18next.t(el.getAttribute("data-i18n-placeholder")));
    });
  }

  window.i18next.init({
    lng: getCurrentLng(),
    fallbackLng: "es",
    resources
  }).then(() => {
    applyDom();
    window.dispatchEvent(new CustomEvent("hikari:lang-ready", { detail: { lng: window.i18next.language } }));
  });

  window.HikariI18n = {
    t: (key, opts) => (window.i18next ? window.i18next.t(key, opts) : key),
    apply: applyDom,
    setLanguage(appLang) {
      localStorage.setItem("hikariAppLang", appLang);
      const lng = MAP_LANG[appLang] || "es";
      if (window.i18next) {
        return window.i18next.changeLanguage(lng).then(() => {
          applyDom();
          window.dispatchEvent(new CustomEvent("hikari:lang-changed", { detail: { lng, appLang } }));
        });
      }
    }
  };

  window.addEventListener("storage", (e) => {
    if (e.key === "hikariAppLang") {
      window.HikariI18n.setLanguage(e.newValue || "Español");
    }
  });
})();