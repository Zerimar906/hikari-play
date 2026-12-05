(function () {
  const SETTINGS = {
    appLang: localStorage.getItem("hikariAppLang") || "Español",
    audioLang: localStorage.getItem("hikariAudioLang") || "Japonés (Original)",
    subLang: localStorage.getItem("hikariSubLang") || "Español",
    videoQuality: localStorage.getItem("hikariVideoQuality") || "Automática",
    energySaver: localStorage.getItem("hikariEnergySaver") === "true",
    dataSaver: localStorage.getItem("hikariDataSaver") === "true",
    autoplay: localStorage.getItem("hikariAutoplay") !== "false"
  };

  window.HikariSettings = SETTINGS;

  function applyEnergySaver() {
    if (!document.body) return;
    document.body.classList.toggle("energy-saver", SETTINGS.energySaver);
  }

  function applyDataSaver() {
    if (!SETTINGS.dataSaver) return;

    document.querySelectorAll("video").forEach((video) => {
      video.preload = "none";
    });

    document.querySelectorAll("img").forEach((img) => {
      if (!img.hasAttribute("loading")) {
        img.setAttribute("loading", "lazy");
      }
      img.setAttribute("decoding", "async");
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

    // 2. Calidad preferida (si tu reproductor expone setQuality o selectores con data-quality)
    const qualitySelectors = document.querySelectorAll("[data-quality]");
    if (qualitySelectors.length && SETTINGS.videoQuality !== "Automática") {
      const target = SETTINGS.videoQuality.split(" ")[0]; // ej. "1080p", "720p", "480p"
      qualitySelectors.forEach((el) => {
        if (el.dataset.quality === target) {
          el.classList.add("is-preferred-quality");
        }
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
      }
    });
  }

  function runAll() {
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
})();