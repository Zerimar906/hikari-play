(function () {
  // Equivalente a lang/es.yml, lang/en.yml, lang/ja.yml en un plugin
  const LANG_FILES = {
    "Español": {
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

      "nav.home": "Inicio",
      "nav.anime": "Anime",
      "nav.movies": "Películas",
      "nav.series": "Series",
      "nav.doramas": "Doramas",
      "nav.chat": "Chat",
      "nav.radio": "Radio",
      "nav.privacy": "Aviso de privacidad",
      "nav.profile": "Perfil",
      "nav.settings": "Ajustes",
      "nav.edit_profile": "Editar perfil",
      "nav.search_placeholder": "Buscar en Hikari Play...",

      "chat.page_title": "Chat - Hikari Play",
      "chat.header_desc": "Hikari Play - Chat de la comunidad",
      "chat.global_room": "Chat Global",
      "chat.global_btn": "Global",
      "chat.search_user_placeholder": "Buscar usuario por @usuario o nombre (ej. @mmm)...",
      "chat.clear_search": "Limpiar búsqueda",
      "chat.tab_emojis": "Emojis",
      "chat.tab_stickers": "Stickers",
      "chat.tab_gifs": "GIFs",
      "chat.picker_title": "Emojis, stickers y GIFs",
      "chat.send_private_photo": "Enviar foto en privado",
      "chat.input_placeholder": "Escribe un mensaje o emoji...",
      "chat.send_btn": "Enviar",
      "chat.banner_alt": "Fondo de perfil",
      "chat.view_profile": "Ver perfil",
      "chat.report_user": "Reportar usuario",
      "chat.close": "Cerrar",
      "chat.like_btn": "Me gusta",
      "chat.liked_btn": "Te gusta",
      "chat.add_friend_btn": "Agregar",
      "chat.friend_btn": "Amigo",
      "chat.message_btn": "Mensaje",
      "chat.default_msg_1": "¡Hola a todos! ¿Qué serie están viendo hoy? 🍿✨",
      "chat.default_msg_2": "Yo voy por el capítulo 4 de Estamos muertos 🔥",
      "chat.friends_empty_hint": "Busca por @usuario arriba o agrega amigos desde su perfil para hablar al privado.",
      "chat.private_room_prefix": "Privado · {name}",
      "chat.private_input_placeholder": "Mensaje privado para {name}..."
    },

    "English": {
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

      "nav.home": "Home",
      "nav.anime": "Anime",
      "nav.movies": "Movies",
      "nav.series": "Series",
      "nav.doramas": "Doramas",
      "nav.chat": "Chat",
      "nav.radio": "Radio",
      "nav.privacy": "Privacy notice",
      "nav.profile": "Profile",
      "nav.settings": "Settings",
      "nav.edit_profile": "Edit profile",
      "nav.search_placeholder": "Search Hikari Play...",

      "chat.page_title": "Chat - Hikari Play",
      "chat.header_desc": "Hikari Play - Community Chat",
      "chat.global_room": "Global Chat",
      "chat.global_btn": "Global",
      "chat.search_user_placeholder": "Search user by @username or name (e.g. @mmm)...",
      "chat.clear_search": "Clear search",
      "chat.tab_emojis": "Emojis",
      "chat.tab_stickers": "Stickers",
      "chat.tab_gifs": "GIFs",
      "chat.picker_title": "Emojis, stickers, and GIFs",
      "chat.send_private_photo": "Send private photo",
      "chat.input_placeholder": "Type a message or emoji...",
      "chat.send_btn": "Send",
      "chat.banner_alt": "Profile banner",
      "chat.view_profile": "View profile",
      "chat.report_user": "Report user",
      "chat.close": "Close",
      "chat.like_btn": "Like",
      "chat.liked_btn": "Liked",
      "chat.add_friend_btn": "Add",
      "chat.friend_btn": "Friend",
      "chat.message_btn": "Message",
      "chat.default_msg_1": "Hey everyone! What series are you watching today? 🍿✨",
      "chat.default_msg_2": "I'm on episode 4 of All of Us Are Dead 🔥",
      "chat.friends_empty_hint": "Search by @username above or add friends from their profile to chat privately.",
      "chat.private_room_prefix": "Private · {name}",
      "chat.private_input_placeholder": "Private message to {name}..."
    },

    "日本語": {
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

      "nav.home": "ホーム",
      "nav.anime": "アニメ",
      "nav.movies": "映画",
      "nav.series": "シリーズ",
      "nav.doramas": "ドラマ",
      "nav.chat": "チャット",
      "nav.radio": "ラジオ",
      "nav.privacy": "プライバシーポリシー",
      "nav.profile": "プロフィール",
      "nav.settings": "設定",
      "nav.edit_profile": "プロフィール編集",
      "nav.search_placeholder": "Hikari Play を検索...",

      "chat.page_title": "チャット - Hikari Play",
      "chat.header_desc": "Hikari Play - コミュニティチャット",
      "chat.global_room": "全体チャット",
      "chat.global_btn": "全体",
      "chat.search_user_placeholder": "@ユーザー名または名前で検索（例: @mmm）...",
      "chat.clear_search": "検索をクリア",
      "chat.tab_emojis": "絵文字",
      "chat.tab_stickers": "スタンプ",
      "chat.tab_gifs": "GIF",
      "chat.picker_title": "絵文字・スタンプ・GIF",
      "chat.send_private_photo": "プライベートチャットで写真を送信",
      "chat.input_placeholder": "メッセージや絵文字を入力...",
      "chat.send_btn": "送信",
      "chat.banner_alt": "プロフィール背景",
      "chat.view_profile": "プロフィールを見る",
      "chat.report_user": "ユーザーを通報",
      "chat.close": "閉じる",
      "chat.like_btn": "いいね",
      "chat.liked_btn": "いいね済み",
      "chat.add_friend_btn": "追加",
      "chat.friend_btn": "フレンド",
      "chat.message_btn": "メッセージ",
      "chat.default_msg_1": "みんなこんにちは！今日は何を見てる？ 🍿✨",
      "chat.default_msg_2": "『今、私たちの学校は』の4話まで見たよ 🔥",
      "chat.friends_empty_hint": "上の @ユーザー名 で検索するか、プロフィールからフレンドを追加してプライベートチャットを始めましょう。",
      "chat.private_room_prefix": "プライベート · {name}",
      "chat.private_input_placeholder": "{name} へのプライベートメッセージ..."
    }
  };

  const HTML_LANG = {
    "Español": "es",
    "English": "en",
    "日本語": "ja"
  };

  function getCurrentLang() {
    return localStorage.getItem("hikariAppLang") || "Español";
  }

  function getText(key, langOverride) {
    const lang = langOverride || getCurrentLang();
    const table = LANG_FILES[lang] || LANG_FILES["Español"];
    return table[key] || LANG_FILES["Español"][key] || key;
  }

  function applyToPage(langOverride) {
    const lang = langOverride || getCurrentLang();
    document.documentElement.lang = HTML_LANG[lang] || "es";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const text = getText(key, lang);
      if (el.tagName === "TITLE") {
        document.title = text;
      } else {
        el.textContent = text;
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      el.setAttribute("placeholder", getText(el.getAttribute("data-i18n-placeholder"), lang));
    });

    document.querySelectorAll("[data-i18n-title]").forEach((el) => {
      el.setAttribute("title", getText(el.getAttribute("data-i18n-title"), lang));
    });

    document.querySelectorAll("[data-i18n-aria-label]").forEach((el) => {
      el.setAttribute("aria-label", getText(el.getAttribute("data-i18n-aria-label"), lang));
    });

    document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
      el.setAttribute("alt", getText(el.getAttribute("data-i18n-alt"), lang));
    });
  }

  function setLanguage(lang) {
    const validLang = LANG_FILES[lang] ? lang : "Español";
    localStorage.setItem("hikariAppLang", validLang);
    applyToPage(validLang);
    window.dispatchEvent(new CustomEvent("hikari:lang-changed", { detail: { lang: validLang } }));
  }

  window.HikariLang = {
    files: LANG_FILES,
    getCurrentLang,
    t: getText,
    apply: applyToPage,
    setLanguage
  };

  // Mantener compatibilidad con llamadas anteriores a HikariI18n
  window.HikariI18n = {
    dictionary: LANG_FILES,
    t: getText,
    apply: applyToPage,
    setLanguage,
    getDateLocale(lang) {
      const l = lang || getCurrentLang();
      if (l === "English") return "en-US";
      if (l === "日本語") return "ja-JP";
      return "es-ES";
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => applyToPage());
  } else {
    applyToPage();
  }

  window.addEventListener("storage", (e) => {
    if (e.key === "hikariAppLang" && e.newValue) {
      applyToPage(e.newValue);
    }
  });
})();