(function () {
  const fallbackPlaylist = [
    {
      ep: "1",
      title: "De Yakuza a Amo de Casa T1 E1",
      src: "",
      subtitles: { es: "./anime/sustitulos/De Yakuza a Amo de Casa T1 E1.vtt", en: "" }
    }
  ];

  window.episodePlaylist = typeof window.getCatalogPlaylist === "function"
    ? window.getCatalogPlaylist("yakuza-amo-de-casa").map(ep => ({ ...ep, subtitles: { ...(ep.subtitles || {}) } }))
    : fallbackPlaylist.map(ep => ({ ...ep, subtitles: { ...(ep.subtitles || {}) } }));

  window.currentEpIdx = 0;

  window.getCurrentEpisodeItem = function () {
    return window.episodePlaylist[window.currentEpIdx] || window.episodePlaylist[0] || fallbackPlaylist[0];
  };

  window.loadSelectedEpisodeFromContext = function () {
    try {
      const params = new URLSearchParams(window.location.search);
      const qShow = (params.get("show") || "").trim();
      const qTitle = (params.get("title") || "").trim();
      const qSrc = (params.get("src") || "").trim();

      let saved = null;
      try {
        saved = JSON.parse(localStorage.getItem("hikariCurrentEpisode") || "null");
      } catch {}

      const targetShow = qShow || (saved && saved.showId) || "";
      const targetTitle = qTitle || (saved && saved.title) || "";
      const targetSrc = qSrc || (saved && saved.src) || "";

      if (typeof window.getCatalogPlaylist === "function") {
        const catalogList = window.getCatalogPlaylist(targetShow, targetTitle);
        if (Array.isArray(catalogList) && catalogList.length) {
          window.episodePlaylist = catalogList.map(ep => ({
            ...ep,
            subtitles: { ...(ep.subtitles || {}) }
          }));
        }
      }

      if (!targetTitle && !targetSrc) return;

      const matchedIdx = window.episodePlaylist.findIndex(
        item => targetTitle && String(item.title || "").toLowerCase() === targetTitle.toLowerCase()
      );

      if (matchedIdx >= 0) {
        window.currentEpIdx = matchedIdx;
        if (targetSrc) {
          window.episodePlaylist[matchedIdx].src = targetSrc;
        }
      } else {
        window.episodePlaylist.unshift({
          title: targetTitle || (window.episodePlaylist[0] && window.episodePlaylist[0].title) || "Episodio",
          src: targetSrc || "",
          subtitles: { es: "", en: "" }
        });
        window.currentEpIdx = 0;
      }
    } catch {}
  };

  window.readAppSettings = function () {
    return {
      appLang: localStorage.getItem("hikariAppLang") || "Español",
      audioLang: localStorage.getItem("hikariAudioLang") || "Japonés (Original)",
      subLang: localStorage.getItem("hikariSubLang") || "Español",
      videoQuality: localStorage.getItem("hikariVideoQuality") || "Automática",
      energySaver: localStorage.getItem("hikariEnergySaver") === "true",
      dataSaver: localStorage.getItem("hikariDataSaver") === "true",
      autoplay: localStorage.getItem("hikariAutoplay") !== "false"
    };
  };

  function formatQualityLabel(val) {
    const map = {
      "Automática": "player.qual_auto",
      "1080p (Full HD)": "player.qual_1080",
      "720p (HD)": "player.qual_720",
      "480p (Datos bajos)": "player.qual_480"
    };
    return map[val] ? t(map[val]) : val;
  }

  function formatAudioLabel(val) {
    const map = {
      "Japonés (Original)": "player.audio_jp",
      "Español Latino": "player.audio_es_lat",
      "Español España": "player.audio_es_es",
      "Inglés": "player.audio_en",
      "Coreano": "player.audio_ko"
    };
    return map[val] ? t(map[val]) : val;
  }

  function formatSubLabel(val) {
    const map = {
      "Español": "player.sub_es",
      "English": "player.sub_en",
      "Desactivados": "player.sub_off"
    };
    return map[val] ? t(map[val]) : val;
  }

  window.syncEpisodeSubtitles = function (video, ep, subLang) {
    if (!video) return;

    const subs = (ep && ep.subtitles) || {};
    const esTrackEl = video.querySelector('track[srclang="es"]');
    const enTrackEl = video.querySelector('track[srclang="en"]');

    const encodedEs = subs.es ? encodeURI(subs.es) : "";
    const encodedEn = subs.en ? encodeURI(subs.en) : "";

    if (esTrackEl) {
      if (encodedEs) {
        if (esTrackEl.getAttribute("src") !== encodedEs) {
          esTrackEl.setAttribute("src", encodedEs);
        }
      } else {
        esTrackEl.removeAttribute("src");
      }
    }

    if (enTrackEl) {
      if (encodedEn) {
        if (enTrackEl.getAttribute("src") !== encodedEn) {
          enTrackEl.setAttribute("src", encodedEn);
        }
      } else {
        enTrackEl.removeAttribute("src");
      }
    }

    Array.from(video.textTracks || []).forEach((track) => {
      const lang = (track.language || "").toLowerCase();
      const label = (track.label || "").toLowerCase();

      if (subLang === "Desactivados") {
        track.mode = "disabled";
      } else if (subLang === "Español" && (lang === "es" || label.includes("español"))) {
        track.mode = encodedEs ? "showing" : "disabled";
      } else if (subLang === "English" && (lang === "en" || label.includes("english"))) {
        track.mode = encodedEn ? "showing" : "disabled";
      } else {
        track.mode = "disabled";
      }
    });
  };

  window.applyAllSettings = function () {
    const s = window.readAppSettings();
    const ep = window.getCurrentEpisodeItem();

    if (window.HikariI18n) {
      window.HikariI18n.apply(s.appLang);
    } else {
      document.documentElement.lang = s.appLang === "English" ? "en" : (s.appLang === "日本語" ? "ja" : "es");
    }

    document.body.classList.toggle("energy-saver", s.energySaver);

    document.getElementById("repQuality").value = s.videoQuality;
    document.getElementById("repAudio").value = s.audioLang;
    document.getElementById("repSubs").value = s.subLang;
    document.getElementById("repAutoplay").checked = s.autoplay;
    document.getElementById("repDataSaver").checked = s.dataSaver;
    document.getElementById("repEnergySaver").checked = s.energySaver;

    const qualityText = formatQualityLabel(s.videoQuality);
    const audioText = formatAudioLabel(s.audioLang);
    const subText = formatSubLabel(s.subLang);
    const autoplayState = s.autoplay ? t("player.on") : t("player.off");

    document.getElementById("topEpisodeTitle").textContent = ep.title;
    document.getElementById("simPlayingText").textContent = `${t("player.playing")}: ${ep.title}`;

    let summary = `${qualityText} · ${t("player.summary_audio")}: ${audioText} · ${t("player.summary_sub")}: ${subText} · ${t("player.summary_autoplay")}: ${autoplayState}`;
    if (s.dataSaver) summary += ` · ${t("player.summary_data_saver")}`;
    if (s.energySaver) summary += ` · ${t("player.summary_energy_saver")}`;
    document.getElementById("simPrefsSummary").textContent = summary;

    const video = document.getElementById("mainVideo");
    const placeholder = document.getElementById("videoPlaceholder");
    if (video) {
      video.preload = s.dataSaver ? "none" : "metadata";
      if (ep.src) {
        if (video.getAttribute("src") !== ep.src) video.src = ep.src;
        video.style.display = "block";
        placeholder.style.display = "none";
      } else {
        video.removeAttribute("src");
        video.load();
        video.style.display = "none";
        placeholder.style.display = "flex";
      }

      window.syncEpisodeSubtitles(video, ep, s.subLang);
    }

    if (typeof window.renderComments === "function") {
      window.renderComments();
    }
    if (window.activeMiniUserKey && document.getElementById("miniProfileModal").classList.contains("show")) {
      window.openUserCard(window.activeMiniUserKey);
    }
  };

  window.savePlayerPrefs = function () {
    localStorage.setItem("hikariVideoQuality", document.getElementById("repQuality").value);
    localStorage.setItem("hikariAudioLang", document.getElementById("repAudio").value);
    localStorage.setItem("hikariSubLang", document.getElementById("repSubs").value);
    localStorage.setItem("hikariAutoplay", String(document.getElementById("repAutoplay").checked));
    localStorage.setItem("hikariDataSaver", String(document.getElementById("repDataSaver").checked));
    localStorage.setItem("hikariEnergySaver", String(document.getElementById("repEnergySaver").checked));
    window.applyAllSettings();
    showToast(t("player.settings_synced"));
  };

  window.simulateNextEpisode = function () {
    const s = window.readAppSettings();
    if (!s.autoplay) {
      showToast(t("player.autoplay_disabled"));
      return;
    }
    if (window.currentEpIdx + 1 < window.episodePlaylist.length) {
      window.currentEpIdx += 1;
      window.applyAllSettings();
      showToast(`${t("player.summary_autoplay")}: ${window.episodePlaylist[window.currentEpIdx].title}`);
    } else {
      showToast(t("player.end_of_playlist"));
    }
  };

  window.toggleQuickPrefs = function () {
    document.getElementById("commentsDrawer").classList.remove("open");
    document.getElementById("quickPrefsDrawer").classList.toggle("open");
  };

  document.addEventListener("DOMContentLoaded", () => {
    window.loadSelectedEpisodeFromContext();
    const video = document.getElementById("mainVideo");
    if (video) {
      video.addEventListener("ended", window.simulateNextEpisode);
    }
    window.applyAllSettings();
  });

  window.addEventListener("hikari:lang-changed", window.applyAllSettings);
  window.addEventListener("storage", window.applyAllSettings);
})();