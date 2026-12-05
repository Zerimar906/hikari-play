(function () {
  const MAP_LANG = {
    "Español": "es",
    "English": "en",
    "日本語": "ja"
  };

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

      // Navegación general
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

      // Editar perfil
      "edit_profile.page_title": "Editar Perfil - Hikari Play",
      "edit_profile.back_to_profile": "Volver al perfil",
      "edit_profile.banner_btn": "Fondo",
      "edit_profile.change_photo": "Cambiar foto",
      "edit_profile.account_settings": "Configuración de Cuenta",
      "edit_profile.invalid_image": "⚠️ Imagen no válida. No se permiten desnudos explícitos ni partes íntimas.",
      "edit_profile.gif_blocked": "⚠️ Los GIF estarán disponibles para suscripción próximamente. Por ahora solo se permiten imágenes (JPG, PNG, WEBP).",
      "edit_profile.unsupported_avatar_format": "⚠️ Formato no admitido. Usa JPG, PNG o WEBP.",
      "edit_profile.unsupported_banner_format": "⚠️ Formato no admitido para el fondo. Usa JPG, PNG o WEBP.",
      "edit_profile.identity_section": "Identidad",
      "edit_profile.username_label": "Nombre de Usuario Único (@user)",
      "edit_profile.username_placeholder": "adalberto01",
      "edit_profile.username_taken": "Este usuario no es válido, parece que está ocupado. Intenta con otro.",
      "edit_profile.fullname_label": "Nombre Visual",
      "edit_profile.fullname_placeholder": "Tu Nombre",
      "edit_profile.name_lock_error": "Solo puedes cambiar tu nombre visual cada 7 días.",
      "edit_profile.age_label": "Edad",
      "edit_profile.hide_age": "Ocultar edad en mi perfil público",
      "edit_profile.about_likes_section": "Sobre ti y Gustos",
      "edit_profile.bio_label": "Biografía",
      "edit_profile.bio_placeholder": "Cuéntanos algo sobre ti...",
      "edit_profile.bio_bad_words": "No se permiten palabras obscenas en el perfil.",
      "edit_profile.likes_label": "Intereses y Gustos (Máximo 3)",
      "edit_profile.select_likes": "Seleccionar gustos...",
      "edit_profile.selected_count": "{count}/3 seleccionados",
      "edit_profile.max_3_likes": "Solo puedes elegir un máximo de 3 gustos.",
      "edit_profile.security_section": "Seguridad de Cuenta",
      "edit_profile.change_email": "Cambiar correo",
      "edit_profile.change_password": "Cambiar contraseña",
      "edit_profile.new_email_label": "Nuevo correo electrónico",
      "edit_profile.new_email_placeholder": "nuevo@correo.com",
      "edit_profile.invalid_email": "Escribe un correo electrónico válido.",
      "edit_profile.email_already_used": "Ese correo ya está registrado en otra cuenta.",
      "edit_profile.email_updated": "Correo actualizado correctamente.",
      "edit_profile.save_new_email": "Guardar nuevo correo",
      "edit_profile.current_password_label": "Contraseña actual",
      "edit_profile.current_password_placeholder": "Escribe tu contraseña actual",
      "edit_profile.toggle_pass": "Mostrar u ocultar contraseña",
      "edit_profile.new_password_label": "Nueva contraseña",
      "edit_profile.new_password_placeholder": "Mínimo 6 caracteres",
      "edit_profile.confirm_password_label": "Confirmar nueva contraseña",
      "edit_profile.confirm_password_placeholder": "Repite la contraseña",
      "edit_profile.account_not_found": "No se encontró una cuenta vinculada a esta sesión.",
      "edit_profile.current_pass_required": "Debes escribir tu contraseña actual.",
      "edit_profile.current_pass_wrong": "La contraseña actual es incorrecta.",
      "edit_profile.new_pass_same_as_old": "La nueva contraseña no puede ser igual a la anterior.",
      "edit_profile.new_pass_min_6": "La nueva contraseña debe tener al menos 6 caracteres.",
      "edit_profile.passwords_mismatch": "Las contraseñas no coinciden.",
      "edit_profile.password_updated": "Contraseña actualizada correctamente.",
      "edit_profile.save_new_password": "Guardar nueva contraseña",
      "edit_profile.save_changes": "Guardar Cambios",
      "edit_profile.saving": "Guardando...",
      "edit_profile.delete_account": "Eliminar cuenta",
      "edit_profile.crop_title": "Ajustar foto de perfil",
      "edit_profile.crop_preview_alt": "Vista previa de recorte",
      "edit_profile.zoom_label": "Zoom",
      "edit_profile.cancel": "Cancelar",
      "edit_profile.apply_crop": "Aplicar recorte",
      "edit_profile.delete_modal_title": "¿Estás seguro de eliminar esta cuenta?",
      "edit_profile.confirm_word": "CONFIRMAR",
      "edit_profile.delete_modal_desc": "Si eliminas esta cuenta se borrará todo registro de ella de forma permanente. Para confirmar, escribe {word} abajo:",
      "edit_profile.confirm_delete_placeholder": "Escribe CONFIRMAR",
      "edit_profile.delete": "Eliminar",
      "edit_profile.deleting": "Eliminando...",

      // Chat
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
      "chat.gif_wink": "Guiño",
      "chat.gif_hearts": "Corazones",
      "chat.gif_fire": "Fuego",
      "chat.gif_laugh": "Risa",
      "chat.gif_party": "Brindis",
      "chat.gif_shock": "Sorpresa",
      "chat.demo_sakura_bio": "Recomendando animes y dramas todos los días.",
      "chat.demo_kenji_bio": "Buscando qué ver esta noche 🍿",
      "chat.demo_mmm_bio": "Usuario de la comunidad en Hikari Play.",
      "chat.tag_anime": "Anime",
      "chat.tag_music": "Música",
      "chat.tag_series": "Series",
      "chat.tag_gaming": "Videojuegos",
      "chat.tag_dramas": "Doramas",
      "chat.default_msg_1": "¡Hola a todos! ¿Qué serie están viendo hoy? 🍿✨",
      "chat.default_msg_2": "Yo voy por el capítulo 4 de Estamos muertos 🔥",
      "chat.remaining_time_format": "{mins}m {secs}s",
      "chat.muted_banner": "Estás silenciado en el Chat Global por enviar enlaces 2 veces. Tiempo restante: {time}.",
      "chat.url_forbidden_any": "No está permitido enviar enlaces (URLs) en ningún chat.",
      "chat.url_warning_1": "No se permiten URLs en ningún chat. Advertencia 1/2: a la 2.ª vez serás silenciado 1 hora en el Chat Global.",
      "chat.mod_notif_title": "Advertencia de baneo temporal del chat",
      "chat.mod_notif_msg": "El usuario {fullname} (@{username}) alcanzó el límite de reportes para baneo temporal del chat. Pendiente de sanción manual del personal.",
      "chat.report_sent": "Reporte enviado al personal.",
      "chat.default_user": "Usuario",
      "chat.default_member_bio": "Miembro de Hikari Play.",
      "chat.user_not_found": "No se encontró ningún usuario con \"@{query}\".",
      "chat.search_dm_btn": "Chat",
      "chat.stickers_private_only": "Los stickers solo están disponibles en chats privados.",
      "chat.gifs_private_only": "Los GIFs solo están disponibles en chats privados.",
      "chat.default_hikari_user": "Usuario Hikari",
      "chat.default_exploring_bio": "Explorando Hikari Play.",
      "chat.friends_empty_hint": "Busca por @usuario arriba o agrega amigos desde su perfil para hablar al privado.",
      "chat.private_room_prefix": "Privado · {name}",
      "chat.private_input_placeholder": "Mensaje privado para {name}...",
      "chat.sent_photo_alt": "Foto enviada",
      "chat.private_image_only": "Solo se permiten archivos de imagen en el chat privado."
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
      "nav.chat": "Chat",
      "nav.radio": "Radio",
      "nav.privacy": "Privacy notice",
      "nav.profile": "Profile",
      "nav.settings": "Settings",
      "nav.edit_profile": "Edit profile",
      "nav.search_placeholder": "Search Hikari Play...",

      // Edit profile
      "edit_profile.page_title": "Edit Profile - Hikari Play",
      "edit_profile.back_to_profile": "Back to profile",
      "edit_profile.banner_btn": "Banner",
      "edit_profile.change_photo": "Change photo",
      "edit_profile.account_settings": "Account Settings",
      "edit_profile.invalid_image": "⚠️ Invalid image. Explicit nudity or intimate body parts are not allowed.",
      "edit_profile.gif_blocked": "⚠️ GIFs will be available for subscribers soon. For now, only images (JPG, PNG, WEBP) are allowed.",
      "edit_profile.unsupported_avatar_format": "⚠️ Unsupported format. Use JPG, PNG, or WEBP.",
      "edit_profile.unsupported_banner_format": "⚠️ Unsupported format for the banner. Use JPG, PNG, or WEBP.",
      "edit_profile.identity_section": "Identity",
      "edit_profile.username_label": "Unique Username (@user)",
      "edit_profile.username_placeholder": "adalberto01",
      "edit_profile.username_taken": "That username isn't valid or seems taken. Try another one.",
      "edit_profile.fullname_label": "Display Name",
      "edit_profile.fullname_placeholder": "Your Name",
      "edit_profile.name_lock_error": "You can only change your display name every 7 days.",
      "edit_profile.age_label": "Age",
      "edit_profile.hide_age": "Hide age on my public profile",
      "edit_profile.about_likes_section": "About You & Favorites",
      "edit_profile.bio_label": "Bio",
      "edit_profile.bio_placeholder": "Tell us something about yourself...",
      "edit_profile.bio_bad_words": "Profanity is not allowed in your profile.",
      "edit_profile.likes_label": "Interests & Favorites (Max 3)",
      "edit_profile.select_likes": "Select favorites...",
      "edit_profile.selected_count": "{count}/3 selected",
      "edit_profile.max_3_likes": "You can only choose up to 3 favorites.",
      "edit_profile.security_section": "Account Security",
      "edit_profile.change_email": "Change email",
      "edit_profile.change_password": "Change password",
      "edit_profile.new_email_label": "New email address",
      "edit_profile.new_email_placeholder": "new@email.com",
      "edit_profile.invalid_email": "Enter a valid email address.",
      "edit_profile.email_already_used": "That email is already registered to another account.",
      "edit_profile.email_updated": "Email updated successfully.",
      "edit_profile.save_new_email": "Save new email",
      "edit_profile.current_password_label": "Current password",
      "edit_profile.current_password_placeholder": "Enter your current password",
      "edit_profile.toggle_pass": "Show or hide password",
      "edit_profile.new_password_label": "New password",
      "edit_profile.new_password_placeholder": "At least 6 characters",
      "edit_profile.confirm_password_label": "Confirm new password",
      "edit_profile.confirm_password_placeholder": "Repeat password",
      "edit_profile.account_not_found": "No account linked to this session was found.",
      "edit_profile.current_pass_required": "You must enter your current password.",
      "edit_profile.current_pass_wrong": "Current password is incorrect.",
      "edit_profile.new_pass_same_as_old": "New password cannot be the same as the previous one.",
      "edit_profile.new_pass_min_6": "New password must be at least 6 characters long.",
      "edit_profile.passwords_mismatch": "Passwords do not match.",
      "edit_profile.password_updated": "Password updated successfully.",
      "edit_profile.save_new_password": "Save new password",
      "edit_profile.save_changes": "Save Changes",
      "edit_profile.saving": "Saving...",
      "edit_profile.delete_account": "Delete account",
      "edit_profile.crop_title": "Adjust profile photo",
      "edit_profile.crop_preview_alt": "Crop preview",
      "edit_profile.zoom_label": "Zoom",
      "edit_profile.cancel": "Cancel",
      "edit_profile.apply_crop": "Apply crop",
      "edit_profile.delete_modal_title": "Are you sure you want to delete this account?",
      "edit_profile.confirm_word": "CONFIRM",
      "edit_profile.delete_modal_desc": "Deleting this account will permanently erase all records associated with it. To confirm, type {word} below:",
      "edit_profile.confirm_delete_placeholder": "Type CONFIRM",
      "edit_profile.delete": "Delete",
      "edit_profile.deleting": "Deleting...",

      // Chat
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
      "chat.gif_wink": "Wink",
      "chat.gif_hearts": "Hearts",
      "chat.gif_fire": "Fire",
      "chat.gif_laugh": "Laugh",
      "chat.gif_party": "Toast",
      "chat.gif_shock": "Shock",
      "chat.demo_sakura_bio": "Recommending anime and dramas every day.",
      "chat.demo_kenji_bio": "Looking for something to watch tonight 🍿",
      "chat.demo_mmm_bio": "Community member on Hikari Play.",
      "chat.tag_anime": "Anime",
      "chat.tag_music": "Music",
      "chat.tag_series": "Series",
      "chat.tag_gaming": "Gaming",
      "chat.tag_dramas": "Dramas",
      "chat.default_msg_1": "Hey everyone! What series are you watching today? 🍿✨",
      "chat.default_msg_2": "I'm on episode 4 of All of Us Are Dead 🔥",
      "chat.remaining_time_format": "{mins}m {secs}s",
      "chat.muted_banner": "You are muted in Global Chat for sending links twice. Remaining time: {time}.",
      "chat.url_forbidden_any": "Sending links (URLs) is not allowed in any chat.",
      "chat.url_warning_1": "URLs are not allowed in any chat. Warning 1/2: on the 2nd time you will be muted for 1 hour in Global Chat.",
      "chat.mod_notif_title": "Temporary chat ban warning",
      "chat.mod_notif_msg": "User {fullname} (@{username}) reached the report threshold for a temporary chat ban. Pending manual staff action.",
      "chat.report_sent": "Report sent to staff.",
      "chat.default_user": "User",
      "chat.default_member_bio": "Hikari Play member.",
      "chat.user_not_found": "No user found with \"@{query}\".",
      "chat.search_dm_btn": "Chat",
      "chat.stickers_private_only": "Stickers are only available in private chats.",
      "chat.gifs_private_only": "GIFs are only available in private chats.",
      "chat.default_hikari_user": "Hikari User",
      "chat.default_exploring_bio": "Exploring Hikari Play.",
      "chat.friends_empty_hint": "Search by @username above or add friends from their profile to chat privately.",
      "chat.private_room_prefix": "Private · {name}",
      "chat.private_input_placeholder": "Private message to {name}...",
      "chat.sent_photo_alt": "Sent photo",
      "chat.private_image_only": "Only image files are allowed in private chat."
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
      "nav.chat": "チャット",
      "nav.radio": "ラジオ",
      "nav.privacy": "プライバシーポリシー",
      "nav.profile": "プロフィール",
      "nav.settings": "設定",
      "nav.edit_profile": "プロフィール編集",
      "nav.search_placeholder": "Hikari Play を検索...",

      // プロフィール編集
      "edit_profile.page_title": "プロフィール編集 - Hikari Play",
      "edit_profile.back_to_profile": "プロフィールに戻る",
      "edit_profile.banner_btn": "背景",
      "edit_profile.change_photo": "写真を変更",
      "edit_profile.account_settings": "アカウント設定",
      "edit_profile.invalid_image": "⚠️ 無効な画像です。露骨なヌードやプライベートパーツは許可されていません。",
      "edit_profile.gif_blocked": "⚠️ GIFは今後サブスクリプション向けに提供予定です。現在は画像（JPG、PNG、WEBP）のみ許可されています。",
      "edit_profile.unsupported_avatar_format": "⚠️ 非対応の形式です。JPG、PNG、WEBP を使用してください。",
      "edit_profile.unsupported_banner_format": "⚠️ 背景に非対応の形式です。JPG、PNG、WEBP を使用してください。",
      "edit_profile.identity_section": "基本情報",
      "edit_profile.username_label": "固有ユーザー名（@user）",
      "edit_profile.username_placeholder": "adalberto01",
      "edit_profile.username_taken": "このユーザー名は無効か、すでに使用されています。別の名前をお試しください。",
      "edit_profile.fullname_label": "表示名",
      "edit_profile.fullname_placeholder": "あなたの名前",
      "edit_profile.name_lock_error": "表示名の変更は7日に1回まで可能です。",
      "edit_profile.age_label": "年齢",
      "edit_profile.hide_age": "公開プロフィールで年齢を非表示にする",
      "edit_profile.about_likes_section": "自己紹介・お気に入り",
      "edit_profile.bio_label": "自己紹介",
      "edit_profile.bio_placeholder": "自己紹介を入力してください...",
      "edit_profile.bio_bad_words": "プロフィールに不適切な言葉は使用できません。",
      "edit_profile.likes_label": "興味・お気に入り（最大3つ）",
      "edit_profile.select_likes": "お気に入りを選択...",
      "edit_profile.selected_count": "{count}/3 件選択中",
      "edit_profile.max_3_likes": "お気に入りは最大3つまで選択できます。",
      "edit_profile.security_section": "アカウントセキュリティ",
      "edit_profile.change_email": "メールアドレスを変更",
      "edit_profile.change_password": "パスワードを変更",
      "edit_profile.new_email_label": "新しいメールアドレス",
      "edit_profile.new_email_placeholder": "new@example.com",
      "edit_profile.invalid_email": "有効なメールアドレスを入力してください。",
      "edit_profile.email_already_used": "そのメールアドレスは別のアカウントにすでに登録されています。",
      "edit_profile.email_updated": "メールアドレスを更新しました。",
      "edit_profile.save_new_email": "新しいメールアドレスを保存",
      "edit_profile.current_password_label": "現在のパスワード",
      "edit_profile.current_password_placeholder": "現在のパスワードを入力",
      "edit_profile.toggle_pass": "パスワードの表示・非表示",
      "edit_profile.new_password_label": "新しいパスワード",
      "edit_profile.new_password_placeholder": "6文字以上",
      "edit_profile.confirm_password_label": "新しいパスワード（確認）",
      "edit_profile.confirm_password_placeholder": "パスワードを再入力",
      "edit_profile.account_not_found": "このセッションに紐づくアカウントが見つかりませんでした。",
      "edit_profile.current_pass_required": "現在のパスワードを入力してください。",
      "edit_profile.current_pass_wrong": "現在のパスワードが正しくありません。",
      "edit_profile.new_pass_same_as_old": "新しいパスワードは以前のパスワードと同じにはできません。",
      "edit_profile.new_pass_min_6": "新しいパスワードは6文字以上で入力してください。",
      "edit_profile.passwords_mismatch": "パスワードが一致しません。",
      "edit_profile.password_updated": "パスワードを更新しました。",
      "edit_profile.save_new_password": "新しいパスワードを保存",
      "edit_profile.save_changes": "変更を保存",
      "edit_profile.saving": "保存中...",
      "edit_profile.delete_account": "アカウントを削除",
      "edit_profile.crop_title": "プロフィール写真の調整",
      "edit_profile.crop_preview_alt": "切り抜きプレビュー",
      "edit_profile.zoom_label": "ズーム",
      "edit_profile.cancel": "キャンセル",
      "edit_profile.apply_crop": "切り抜きを適用",
      "edit_profile.delete_modal_title": "本当にこのアカウントを削除しますか？",
      "edit_profile.confirm_word": "確認",
      "edit_profile.delete_modal_desc": "このアカウントを削除すると、関連するすべての記録が完全に消去されます。確認するには、下に {word} と入力してください：",
      "edit_profile.confirm_delete_placeholder": "確認 と入力",
      "edit_profile.delete": "削除",
      "edit_profile.deleting": "削除中...",

      // チャット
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
      "chat.gif_wink": "ウィンク",
      "chat.gif_hearts": "ハート",
      "chat.gif_fire": "ファイヤー",
      "chat.gif_laugh": "笑い",
      "chat.gif_party": "乾杯",
      "chat.gif_shock": "驚き",
      "chat.demo_sakura_bio": "毎日アニメやドラマをおすすめしています。",
      "chat.demo_kenji_bio": "今夜見る作品を探し中 🍿",
      "chat.demo_mmm_bio": "Hikari Play コミュニティのメンバーです。",
      "chat.tag_anime": "アニメ",
      "chat.tag_music": "音楽",
      "chat.tag_series": "シリーズ",
      "chat.tag_gaming": "ゲーム",
      "chat.tag_dramas": "ドラマ",
      "chat.default_msg_1": "みんなこんにちは！今日は何を見てる？ 🍿✨",
      "chat.default_msg_2": "『今、私たちの学校は』の4話まで見たよ 🔥",
      "chat.remaining_time_format": "{mins}分{secs}秒",
      "chat.muted_banner": "リンクを2回送信したため、全体チャットでミュートされています。残り時間：{time}。",
      "chat.url_forbidden_any": "どのチャットでもURL（リンク）の送信は禁止されています。",
      "chat.url_warning_1": "どのチャットでもURLは許可されていません。警告 1/2：2回目で全体チャットが1時間ミュートされます。",
      "chat.mod_notif_title": "一時的なチャットBAN警告",
      "chat.mod_notif_msg": "ユーザー {fullname}（@{username}）が一時チャットBANの通報上限に達しました。運営スタッフの手動対応待ちです。",
      "chat.report_sent": "通報を運営スタッフに送信しました。",
      "chat.default_user": "ユーザー",
      "chat.default_member_bio": "Hikari Play のメンバーです。",
      "chat.user_not_found": "「@{query}」に一致するユーザーは見つかりませんでした。",
      "chat.search_dm_btn": "チャット",
      "chat.stickers_private_only": "スタンプはプライベートチャットでのみ利用できます。",
      "chat.gifs_private_only": "GIFはプライベートチャットでのみ利用できます。",
      "chat.default_hikari_user": "Hikari ユーザー",
      "chat.default_exploring_bio": "Hikari Play を探索中。",
      "chat.friends_empty_hint": "上の @ユーザー名 で検索するか、プロフィールからフレンドを追加してプライベートチャットを始めましょう。",
      "chat.private_room_prefix": "プライベート · {name}",
      "chat.private_input_placeholder": "{name} へのプライベートメッセージ...",
      "chat.sent_photo_alt": "送信された写真",
      "chat.private_image_only": "プライベートチャットでは画像ファイルのみ送信できます。"
    }
  };

  function getSavedAppLang() {
    return localStorage.getItem("hikariAppLang") || "Español";
  }

  function getLngCode(appLang) {
    return MAP_LANG[appLang] || "es";
  }

  function getDateLocale(appLang) {
    const selectedLang = appLang || getSavedAppLang();
    if (selectedLang === "English") return "en-US";
    if (selectedLang === "日本語") return "ja-JP";
    return "es-ES";
  }

  function translateKey(key, langOverride) {
    const selectedLang = langOverride || getSavedAppLang();
    const lng = getLngCode(selectedLang);

    if (window.i18next && window.i18next.isInitialized) {
      const res = window.i18next.t(key, { lng });
      if (res && res !== key) return res;
    }

    const pack = DICTIONARY[selectedLang] || DICTIONARY["Español"];
    return pack[key] || DICTIONARY["Español"][key] || key;
  }

  function applyDom(langOverride, root = document) {
    const selectedLang = langOverride || getSavedAppLang();
    document.documentElement.setAttribute("lang", getLngCode(selectedLang));

    root.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = translateKey(key, selectedLang);
      if (el.tagName === "TITLE") {
        document.title = val;
      } else {
        el.textContent = val;
      }
    });

    root.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      el.setAttribute("placeholder", translateKey(key, selectedLang));
    });

    root.querySelectorAll("[data-i18n-title]").forEach((el) => {
      const key = el.getAttribute("data-i18n-title");
      el.setAttribute("title", translateKey(key, selectedLang));
    });

    root.querySelectorAll("[data-i18n-aria-label]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria-label");
      el.setAttribute("aria-label", translateKey(key, selectedLang));
    });

    root.querySelectorAll("[data-i18n-alt]").forEach((el) => {
      const key = el.getAttribute("data-i18n-alt");
      el.setAttribute("alt", translateKey(key, selectedLang));
    });
  }

  let initPromise = Promise.resolve();

  if (window.i18next) {
    initPromise = window.i18next.init({
      lng: getLngCode(getSavedAppLang()),
      fallbackLng: "es",
      keySeparator: false,
      resources: {
        es: { translation: DICTIONARY["Español"] },
        en: { translation: DICTIONARY["English"] },
        ja: { translation: DICTIONARY["日本語"] }
      }
    });
  }

  initPromise.then(() => {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", () => applyDom());
    } else {
      applyDom();
    }
  });

  window.HikariI18n = {
    dictionary: DICTIONARY,
    getDateLocale,
    t(key, langOverride) {
      return translateKey(key, langOverride);
    },
    apply(langOverride) {
      applyDom(langOverride);
    },
    async setLanguage(appLang) {
      localStorage.setItem("hikariAppLang", appLang);
      const lng = getLngCode(appLang);
      await initPromise;
      if (window.i18next && typeof window.i18next.changeLanguage === "function") {
        await window.i18next.changeLanguage(lng);
      }
      applyDom(appLang);
      window.dispatchEvent(new CustomEvent("hikari:lang-changed", { detail: { lng, appLang } }));
    }
  };

  window.addEventListener("storage", (e) => {
    if (e.key === "hikariAppLang" && e.newValue) {
      window.HikariI18n.setLanguage(e.newValue);
    }
  });

  window.addEventListener("pageshow", () => {
    window.HikariI18n.setLanguage(getSavedAppLang());
  });
})();