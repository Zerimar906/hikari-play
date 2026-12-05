(function () {
  const DICTIONARY = {
    "Español": {
      // Ajustes y cuenta
      "settings.page_title": "Ajustes y Cuenta - Hikari Play",
      "settings.title": "Ajustes y Cuenta",
      "settings.profile": "Perfil",
      "settings.home": "Inicio",
      "settings.guest": "Invitado Hikari",
      "settings.no_notifications": "No tienes notificaciones nuevas",
      "settings.favorites": "Favoritos",
      "settings.saved_one": "guardado",
      "settings.saved_many": "guardados",
      "settings.no_favorites": "Sin favoritos aún",
      "settings.save_from_card": "Guarda desde una ficha",
      "settings.history": "Historial reciente",
      "settings.explore": "Explorar >",
      "settings.no_history": "Sin historial reciente",
      "settings.start_watching": "Empieza a ver algo",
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
      "settings.energy_saver_desc": "Reduce animaciones y transiciones para cuidar la batería",
      "settings.data_saver": "Ahorro de red / datos móviles",
      "settings.data_saver_desc": "Evita descargas pesadas y prioriza menor consumo de datos",
      "settings.autoplay": "Siguiente episodio automático",
      "settings.autoplay_desc": "Reproduce el siguiente capítulo al terminar",
      "settings.legal_group": "Ayuda, privacidad y legal",
      "settings.legal_sub": "Centro de ayuda · Aviso de privacidad · Aviso legal",
      "settings.support": "Ayuda y soporte",
      "settings.support_sub": "Envíanos un correo para asistencia directa",
      "settings.privacy": "Aviso de privacidad",
      "settings.privacy_sub": "Uso de datos, preferencias y aviso legal de Hikari Play",
      "settings.energy_on": "Ahorro energía ON",
      "settings.energy_off": "Energía normal",
      "settings.net_on": "Ahorro red ON",
      "settings.net_off": "Red normal",
      "settings.toast_lang_saved": "Preferencias de idioma guardadas",
      "settings.toast_quality_saved": "Calidad y ahorro guardados",
      "settings.toast_fav_removed": "Quitado de Favoritos",
      "settings.toast_rec_copied": "Recomendación copiada",
      "settings.toast_rec_ready": "Recomendación lista",

      // Reproductor
      "player.comments": "Comentarios del Episodio",
      "player.comment_placeholder": "Comenta algo del capítulo...",
      "player.quick_prefs": "Ajustes del Reproductor",
      "player.playing": "Reproduciendo",
      "player.quality": "Calidad de video",
      "player.audio": "Idioma de audio",
      "player.subs": "Subtítulos",
      "player.autoplay": "Siguiente episodio automático",
      "player.data_saver": "Ahorro de red / datos",
      "player.energy_saver": "Modo ahorro de energía",
      "player.test_autoplay": "Probar fin de episodio (Autoplay)",
      "player.prefs_synced": "Ajustes sincronizados",
      "player.autoplay_off": "Siguiente episodio automático está desactivado en Ajustes",
      "player.end_playlist": "Fin de la lista de episodios",
      "player.link_copied": "Enlace copiado",
      "player.chat_soon": "Chat privado disponible pronto",

      // Navegación general (index / perfil / etc.)
      "nav.home": "Inicio",
      "nav.anime": "Anime",
      "nav.movies": "Películas",
      "nav.series": "Series",
      "nav.doramas": "Doramas",
      "nav.profile": "Perfil",
      "nav.settings": "Ajustes",
      "nav.edit_profile": "Editar perfil",
      "nav.search_placeholder": "Buscar en Hikari Play..."
    },

    "English": {
      // Settings & account
      "settings.page_title": "Settings & Account - Hikari Play",
      "settings.title": "Settings & Account",
      "settings.profile": "Profile",
      "settings.home": "Home",
      "settings.guest": "Hikari Guest",
      "settings.no_notifications": "You have no new notifications",
      "settings.favorites": "Favorites",
      "settings.saved_one": "saved",
      "settings.saved_many": "saved",
      "settings.no_favorites": "No favorites yet",
      "settings.save_from_card": "Save from a title card",
      "settings.history": "Recent history",
      "settings.explore": "Explore >",
      "settings.no_history": "No recent history",
      "settings.start_watching": "Start watching something",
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
      "settings.energy_saver_desc": "Reduces animations and transitions to save battery",
      "settings.data_saver": "Network / mobile data saver",
      "settings.data_saver_desc": "Avoids heavy downloads and prioritizes lower data usage",
      "settings.autoplay": "Autoplay next episode",
      "settings.autoplay_desc": "Plays the next episode when finished",
      "settings.legal_group": "Help, privacy & legal",
      "settings.legal_sub": "Help center · Privacy notice · Legal notice",
      "settings.support": "Help & support",
      "settings.support_sub": "Send us an email for direct assistance",
      "settings.privacy": "Privacy notice",
      "settings.privacy_sub": "Data usage, preferences and legal notice for Hikari Play",
      "settings.energy_on": "Battery saver ON",
      "settings.energy_off": "Normal power",
      "settings.net_on": "Data saver ON",
      "settings.net_off": "Normal network",
      "settings.toast_lang_saved": "Language preferences saved",
      "settings.toast_quality_saved": "Quality & data settings saved",
      "settings.toast_fav_removed": "Removed from Favorites",
      "settings.toast_rec_copied": "Recommendation copied",
      "settings.toast_rec_ready": "Recommendation ready",

      // Player
      "player.comments": "Episode Comments",
      "player.comment_placeholder": "Comment on this episode...",
      "player.quick_prefs": "Player Settings",
      "player.playing": "Now playing",
      "player.quality": "Video quality",
      "player.audio": "Audio language",
      "player.subs": "Subtitles",
      "player.autoplay": "Autoplay next episode",
      "player.data_saver": "Network / data saver",
      "player.energy_saver": "Battery saver mode",
      "player.test_autoplay": "Test end of episode (Autoplay)",
      "player.prefs_synced": "Settings synced",
      "player.autoplay_off": "Autoplay next episode is disabled in Settings",
      "player.end_playlist": "End of episode list",
      "player.link_copied": "Link copied",
      "player.chat_soon": "Private chat available soon",

      // General navigation
      "nav.home": "Home",
      "nav.anime": "Anime",
      "nav.movies": "Movies",
      "nav.series": "Series",
      "nav.doramas": "Doramas",
      "nav.profile": "Profile",
      "nav.settings": "Settings",
      "nav.edit_profile": "Edit profile",
      "nav.search_placeholder": "Search Hikari Play..."
    },

    "日本語": {
      // 設定とアカウント
      "settings.page_title": "設定とアカウント - Hikari Play",
      "settings.title": "設定とアカウント",
      "settings.profile": "プロフィール",
      "settings.home": "ホーム",
      "settings.guest": "Hikari ゲスト",
      "settings.no_notifications": "新しい通知はありません",
      "settings.favorites": "お気に入り",
      "settings.saved_one": "件保存済み",
      "settings.saved_many": "件保存済み",
      "settings.no_favorites": "お気に入りはまだありません",
      "settings.save_from_card": "作品カードから保存できます",
      "settings.history": "最近の履歴",
      "settings.explore": "もっと見る >",
      "settings.no_history": "最近の履歴はありません",
      "settings.start_watching": "視聴を始めましょう",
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
      "settings.energy_saver_desc": "アニメーションと切り替え効果を抑えてバッテリーを節約します",
      "settings.data_saver": "通信データ節約",
      "settings.data_saver_desc": "大容量の事前読み込みを抑え、データ通信量を節約します",
      "settings.autoplay": "次のエピソードを自動再生",
      "settings.autoplay_desc": "再生終了後に次の話を自動で再生します",
      "settings.legal_group": "ヘルプ・プライバシー・法的情報",
      "settings.legal_sub": "ヘルプセンター · プライバシーポリシー · 法的通知",
      "settings.support": "ヘルプとサポート",
      "settings.support_sub": "直接サポートが必要な場合はメールでお問い合わせください",
      "settings.privacy": "プライバシーポリシー",
      "settings.privacy_sub": "Hikari Playのデータ利用・設定・法的通知",
      "settings.energy_on": "省電力 ON",
      "settings.energy_off": "通常電力",
      "settings.net_on": "データ節約 ON",
      "settings.net_off": "通常通信",
      "settings.toast_lang_saved": "言語設定を保存しました",
      "settings.toast_quality_saved": "画質とデータ設定を保存しました",
      "settings.toast_fav_removed": "お気に入りから削除しました",
      "settings.toast_rec_copied": "おすすめをコピーしました",
      "settings.toast_rec_ready": "おすすめの準備ができました",

      // プレーヤー
      "player.comments": "エピソードのコメント",
      "player.comment_placeholder": "エピソードの感想を書く...",
      "player.quick_prefs": "プレーヤー設定",
      "player.playing": "再生中",
      "player.quality": "画質",
      "player.audio": "音声言語",
      "player.subs": "字幕",
      "player.autoplay": "次のエピソードを自動再生",
      "player.data_saver": "通信データ節約",
      "player.energy_saver": "省電力モード",
      "player.test_autoplay": "エピソード終了テスト（自動再生）",
      "player.prefs_synced": "設定を同期しました",
      "player.autoplay_off": "設定で次のエピソードの自動再生がオフになっています",
      "player.end_playlist": "エピソード一覧の最後です",
      "player.link_copied": "リンクをコピーしました",
      "player.chat_soon": "プライベートチャットは近日公開予定です",

      // ナビゲーション
      "nav.home": "ホーム",
      "nav.anime": "アニメ",
      "nav.movies": "映画",
      "nav.series": "シリーズ",
      "nav.doramas": "ドラマ",
      "nav.profile": "プロフィール",
      "nav.settings": "設定",
      "nav.edit_profile": "プロフィール編集",
      "nav.search_placeholder": "Hikari Play を検索..."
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
        if (el.tagName === "TITLE") {
          document.title = value;
        } else {
          el.textContent = value;
        }
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      const value = pack[key] || fallback[key];
      if (typeof value === "string") {
        el.setAttribute("placeholder", value);
      }
    });

    document.querySelectorAll("[data-i18n-title]").forEach((el) => {
      const key = el.getAttribute("data-i18n-title");
      const value = pack[key] || fallback[key];
      if (typeof value === "string") {
        el.setAttribute("title", value);
      }
    });
  }

  window.HikariI18n = {
    dictionary: DICTIONARY,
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