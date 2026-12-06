(function () {
  function readSettings() {
    return {
      appLang: localStorage.getItem("hikariAppLang") || "Español",
      audioLang: localStorage.getItem("hikariAudioLang") || "Japonés (Original)",
      subLang: localStorage.getItem("hikariSubLang") || "Español",
      videoQuality: localStorage.getItem("hikariVideoQuality") || "Automática",
      energySaver: localStorage.getItem("hikariEnergySaver") === "true",
      dataSaver: localStorage.getItem("hikariDataSaver") === "true",
      autoplay: localStorage.getItem("hikariAutoplay") !== "false"
    };
  }

  let SETTINGS = readSettings();
  window.HikariSettings = SETTINGS;

  function applyEnergySaver() {
    if (!document.body) return;
    document.body.classList.toggle("energy-saver", SETTINGS.energySaver);
  }

  function applyDataSaver() {
    if (!SETTINGS.dataSaver) return;

    document.querySelectorAll("video").forEach((video) => {
      if (!video.getAttribute("src") && video.preload !== "none") {
        video.preload = "none";
      }
    });

    document.querySelectorAll("img").forEach((img) => {
      if (!img.hasAttribute("loading")) {
        img.setAttribute("loading", "lazy");
      }
      if (!img.hasAttribute("decoding")) {
        img.setAttribute("decoding", "async");
      }
    });
  }

  function applyLanguageAttribute() {
    const langMap = {
      "Español": "es",
      "English": "en",
      "日本語": "ja"
    };
    const code = langMap[SETTINGS.appLang] || "es";
    document.documentElement.setAttribute("lang", code);
  }

  function initPlayerPreferences() {
    // 1. Siguiente episodio automático
    if (typeof window.hikariAutoplayNext === "function") {
      document.querySelectorAll("video").forEach((video) => {
        if (video.dataset.hikariAutoplayBound === "true") return;
        video.dataset.hikariAutoplayBound = "true";
        video.addEventListener("ended", () => {
          if (SETTINGS.autoplay) {
            window.hikariAutoplayNext();
          }
        });
      });
    }

    // 2. Calidad preferida (selectores con data-quality)
    const qualitySelectors = document.querySelectorAll("[data-quality]");
    if (qualitySelectors.length) {
      const target = SETTINGS.videoQuality !== "Automática"
        ? SETTINGS.videoQuality.split(" ")[0]
        : null;

      qualitySelectors.forEach((el) => {
        el.classList.toggle("is-preferred-quality", Boolean(target && el.dataset.quality === target));
      });
    }

    // 3. Subtítulos preferidos en etiquetas <track>
    document.querySelectorAll("track").forEach((track) => {
      const label = (track.label || track.srclang || "").toLowerCase();
      if (SETTINGS.subLang === "Desactivados") {
        track.mode = "disabled";
      } else if (
        (SETTINGS.subLang === "Español" && (label.includes("es") || label.includes("español"))) ||
        (SETTINGS.subLang === "English" && (label.includes("en") || label.includes("english")))
      ) {
        track.mode = "showing";
      } else {
        track.mode = "hidden";
      }
    });
  }

  function runAll() {
    SETTINGS = readSettings();
    window.HikariSettings = SETTINGS;
    applyLanguageAttribute();
    applyEnergySaver();
    applyDataSaver();
    initPlayerPreferences();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", runAll);
  } else {
    runAll();
  }

  window.addEventListener("hikari:lang-changed", runAll);
  window.addEventListener("hikari:settings-changed", runAll);
  window.addEventListener("storage", (e) => {
    if (!e.key || e.key.startsWith("hikari")) {
      runAll();
    }
  });
})();