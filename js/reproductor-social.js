(function () {
  const sampleUsers = {
    sakura_chan: {
      fullname: "Sakura Chan",
      username: "sakura_chan",
      avatar: "img/Logo.png",
      bioKey: "player.sample_sakura_bio",
      tags: ["Thriller", "Drama", "Anime"]
    },
    kenji_kun: {
      fullname: "Kenji Kun",
      username: "kenji_kun",
      avatar: "img/Logo.png",
      bioKey: "player.sample_kenji_bio",
      tags: ["Acción", "Series"]
    }
  };

  const defaultComments = [
    { userKey: "sakura_chan", textKey: "player.default_comment_1" },
    { userKey: "kenji_kun", textKey: "player.default_comment_2" }
  ];

  window.activeMiniUserKey = null;

  function getEpisodeCommentsKey() {
    const ep = typeof window.getCurrentEpisodeItem === "function"
      ? window.getCurrentEpisodeItem()
      : { title: "Episodio" };
    return "hikariComments_" + encodeURIComponent(ep.title);
  }

  function getEpisodeComments() {
    try {
      const raw = localStorage.getItem(getEpisodeCommentsKey());
      if (!raw) return defaultComments.map(item => ({ ...item }));
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : defaultComments.map(item => ({ ...item }));
    } catch {
      return defaultComments.map(item => ({ ...item }));
    }
  }

  function saveEpisodeComments(list) {
    try {
      localStorage.setItem(getEpisodeCommentsKey(), JSON.stringify(list));
    } catch {}
  }

  function getStoredLikes() {
    try {
      const parsed = JSON.parse(localStorage.getItem("hikariLikes") || '["Anime"]');
      return Array.isArray(parsed) && parsed.length ? parsed : ["Anime"];
    } catch {
      return ["Anime"];
    }
  }

  function getUserProfile(userKey) {
    if (sampleUsers[userKey]) {
      const base = sampleUsers[userKey];
      return {
        ...base,
        bio: base.bioKey ? t(base.bioKey) : (base.bio || "")
      };
    }
    return {
      fullname: localStorage.getItem("hikariFullname") || localStorage.getItem("hikariUsername") || t("player.you"),
      username: localStorage.getItem("hikariUsername") || "usuario",
      avatar: localStorage.getItem("hikariAvatar") || "img/Logo.png",
      bio: localStorage.getItem("hikariBio") || t("player.default_member_bio"),
      tags: getStoredLikes()
    };
  }

  window.renderComments = function () {
    const list = document.getElementById("commentsList");
    if (!list) return;

    const comments = getEpisodeComments();
    list.innerHTML = comments.map(c => {
      const u = getUserProfile(c.userKey);
      const commentBody = c.textKey ? t(c.textKey) : (c.text || "");
      return `
        <div class="comment-item">
          <img src="${escapeHtml(u.avatar)}" class="comment-avatar" alt="${escapeHtml(u.fullname)}" onclick="openUserCard('${escapeHtml(c.userKey)}')">
          <div class="comment-body">
            <span class="comment-user" onclick="openUserCard('${escapeHtml(c.userKey)}')">${escapeHtml(u.fullname)}</span>
            <div class="comment-text">${escapeHtml(commentBody)}</div>
          </div>
        </div>
      `;
    }).join("");

    const badge = document.getElementById("commentCountBadge");
    if (badge) badge.textContent = comments.length;
  };

  window.postComment = function (e) {
    e.preventDefault();
    const input = document.getElementById("commentInput");
    const text = input.value.trim();
    if (!text) return;

    const comments = getEpisodeComments();
    comments.push({ userKey: "currentUser", text });
    saveEpisodeComments(comments);

    input.value = "";
    window.renderComments();
  };

  window.toggleComments = function () {
    document.getElementById("quickPrefsDrawer").classList.remove("open");
    document.getElementById("commentsDrawer").classList.toggle("open");
  };

  window.shareCurrentEpisode = function () {
    const ep = typeof window.getCurrentEpisodeItem === "function"
      ? window.getCurrentEpisodeItem()
      : { title: "Episodio" };
    const msg = t("player.share_msg").replace("{title}", ep.title);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(msg)
        .then(() => showToast(t("player.link_copied")))
        .catch(() => showToast(msg));
    } else {
      showToast(msg);
    }
  };

  function getReactionsMap() {
    try {
      return JSON.parse(localStorage.getItem("hikariSocialReactions") || "{}");
    } catch {
      return {};
    }
  }

  function syncMiniReactionButtons(userKey) {
    const map = getReactionsMap();
    const r = map[userKey] || {};
    const btnFriend = document.getElementById("btnMiniFriend");
    const btnLike = document.getElementById("btnMiniLike");
    if (btnFriend) btnFriend.style.color = r.friend ? "#34c759" : "";
    if (btnLike) btnLike.style.color = r.like ? "#ff3b30" : "";
  }

  window.toggleMiniReaction = function (type) {
    if (!window.activeMiniUserKey) return;
    const map = getReactionsMap();
    const current = map[window.activeMiniUserKey] || { friend: false, like: false };
    current[type] = !current[type];
    map[window.activeMiniUserKey] = current;
    localStorage.setItem("hikariSocialReactions", JSON.stringify(map));
    syncMiniReactionButtons(window.activeMiniUserKey);
  };

  window.openUserCard = function (userKey) {
    window.activeMiniUserKey = userKey;
    const u = getUserProfile(userKey);

    document.getElementById("miniName").textContent = u.fullname;
    document.getElementById("miniUser").textContent = "@" + u.username;
    document.getElementById("miniAvatar").src = u.avatar;
    document.getElementById("miniBio").textContent = u.bio;
    document.getElementById("miniTags").innerHTML = u.tags.map(tag => `<span class="mini-tag">${escapeHtml(tag)}</span>`).join("");

    syncMiniReactionButtons(userKey);
    document.getElementById("miniProfileModal").classList.add("show");
  };

  window.closeMiniProfile = function (e) {
    if (e.target.id === "miniProfileModal") {
      document.getElementById("miniProfileModal").classList.remove("show");
    }
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  let toastTimer = null;
  window.showToast = function (msg) {
    const el = document.getElementById("playerToast");
    if (!el) return;
    el.textContent = msg;
    el.style.opacity = "1";
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.style.opacity = "0"; }, 2200);
  };
})();