(function () {
  const INTRO_SHOWN_KEY = "hikariIntroShownInSession";
  const INTRO_DURATION_MS = 3200;
  const FADE_OUT_MS = 580;

  if (sessionStorage.getItem(INTRO_SHOWN_KEY) === "1") {
    return;
  }

  function markAsShown() {
    sessionStorage.setItem(INTRO_SHOWN_KEY, "1");
  }

  function mountAndRunIntro() {
    if (!document.body || document.getElementById("hpIntro")) return;

    markAsShown();

    const intro = document.createElement("div");
    intro.id = "hpIntro";
    intro.className = "hp-intro";
    intro.setAttribute("aria-hidden", "true");

    const logo = document.createElement("img");
    logo.src = "./img/Logo3.png";
    logo.alt = "Hikari Play";
    logo.className = "hp-intro-logo";
    logo.decoding = "sync";

    const line = document.createElement("div");
    line.className = "hp-intro-line";

    intro.appendChild(logo);
    intro.appendChild(line);
    document.body.prepend(intro);

    let closed = false;
    function finishIntro() {
      if (closed) return;
      closed = true;
      intro.classList.add("is-out");
      setTimeout(() => {
        if (intro.parentNode) {
          intro.remove();
        }
      }, FADE_OUT_MS);
    }

    setTimeout(finishIntro, INTRO_DURATION_MS);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountAndRunIntro);
  } else {
    mountAndRunIntro();
  }
})();