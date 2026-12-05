(function () {
  const DICTIONARY = {
    "Español": {
      "settings.title": "Ajustes y Cuenta",
      "settings.profile": "Perfil",
      "settings.home": "Inicio",
      "settings.favorites": "Favoritos",
      "settings.history": "Historial reciente",
      "settings.explore": "Explorar >",
      "settings.section_title": "Ajustes y funciones",
      "settings.account_mgmt": "Gestión de cuenta",
      "settings.account_sub": "Editar perfil, avatar, banner o gustos",
      "settings.languages": "Idiomas",
      "settings.app_lang": "Idioma de la app",
      "settings.audio_lang": "Idioma de audio de películas y series",
      "settings.sub_lang": "Idioma de subtítulos de películas y series",
      "settings.quality_data": "Calidad y datos",
      "settings.video_quality": "Calidad preferida de video",
      "settings.energy_saver": "Modo ahorro de energía",
      "settings.data_saver": "Ahorro de red / datos móviles",
      "settings.autoplay": "Siguiente episodio automático",
      "player.comments": "Comentarios del Episodio",
      "player.comment_placeholder": "Comenta algo del capítulo...",
      "player.quick_prefs": "Ajustes del Reproductor",
      "player.playing": "Reproduciendo"
    },
    "English": {
      "settings.title": "Settings & Account",
      "settings.profile": "Profile",
      "settings.home": "Home",
      "settings.favorites": "Favorites",
      "settings.history": "Recent history",
      "settings.explore": "Explore >",
      "settings.section_title": "Settings & features",
      "settings.account_mgmt": "Account management",
      "settings.account_sub": "Edit profile, avatar, banner or interests",
      "settings.languages": "Languages",
      "settings.app_lang": "App language",
      "settings.audio_lang": "Movie and series audio language",
      "settings.sub_lang": "Movie and series subtitle language",
      "settings.quality_data": "Quality & data",
      "settings.video_quality": "Preferred video quality",
      "settings.energy_saver": "Battery saver mode",
      "settings.data_saver": "Network / mobile data saver",
      "settings.autoplay": "Autoplay next episode",
      "player.comments": "Episode Comments",
      "player.comment_placeholder": "Comment on this episode...",
      "player.quick_prefs": "Player Settings",
      "player.playing": "Now playing"
    },
    "日本語": {
      "settings.title": "設定とアカウント",
      "settings.profile": "プロフィール",
      "settings.home": "ホーム",
      "settings.favorites": "お気に入り",
      "settings.history": "最近の履歴",
      "settings.explore": "もっと見る >",
      "settings.section_title": "設定と機能",
      "settings.account_mgmt": "アカウント管理",
      "settings.account_sub": "プロフィール・アバター・バナー・好みの編集",
      "settings.languages": "言語",
      "settings.app_lang": "アプリの言語",
      "settings.audio_lang": "映画・シリーズの音声言語",
      "settings.sub_lang": "映画・シリーズの字幕言語",
      "settings.quality_data": "画質とデータ",
      "settings.video_quality": "優先する画質",
      "settings.energy_saver": "省電力モード",
      "settings.data_saver": "通信データ節約",
      "settings.autoplay": "次のエピソードを自動再生",
      "player.comments": "エピソードのコメント",
      "player.comment_placeholder": "エピソードの感想を書く...",
      "player.quick_prefs": "プレーヤー設定",
      "player.playing": "再生中"
    }
  };

  function getLangCode(appLang) {
    if (appLang === "English") return "en";
    if (appLang === "日本語") return "ja";
    return "es";
  }

  function applyTranslations(langOverride) {
    const selectedLang = langOverride || localStorage.getItem("hikariAppLang") || "Español";
    const pack = DICTIONARY[selectedLang] || DICTIONARY["Español"];
    const fallback = DICTIONARY["Español"];

    document.documentElement.setAttribute("lang", getLangCode(selectedLang));

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const value = pack[key] || fallback[key];
      if (typeof value === "string") {
        el.textContent = value;
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      const value = pack[key] || fallback[key];
      if (typeof value === "string") {
        el.setAttribute("placeholder", value);
      }
    });
  }

  window.HikariI18n = {
    apply: applyTranslations,
    t(key, langOverride) {
      const selectedLang = langOverride || localStorage.getItem("hikariAppLang") || "Español";
      const pack = DICTIONARY[selectedLang] || DICTIONARY["Español"];
      return pack[key] || DICTIONARY["Español"][key] || key;
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => applyTranslations());
  } else {
    applyTranslations();
  }

  window.addEventListener("storage", (e) => {
    if (e.key === "hikariAppLang") {
      applyTranslations(e.newValue);
    }
  });
})();