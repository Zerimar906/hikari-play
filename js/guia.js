/* =========================================================
   Hikari Play - Guía Paso a Paso (js/guia.js)
   ========================================================= */
(function () {
  const TOURS = {
    index: [
      {
        selector: "#slider",
        title: "Estrenos y Destacados",
        desc: "Desliza horizontalmente para explorar los animes, series y películas recomendadas."
      },
      {
        selector: ".scrollmenu",
        title: "Catálogo por Categorías",
        desc: "Mueve cada fila hacia los lados para ver más títulos o pulsa 'Ver todo' para abrir la lista completa."
      },
      {
        selector: "label[for='offNav']",
        title: "Menú de Navegación",
        desc: "Desde aquí accedes rápido a Radio, Animes, Doramas, Series y a tu cuenta."
      }
    ],
    radio: [
      {
        selector: "#radioPlayer, .radio-player",
        title: "Reproductor en Vivo",
        desc: "Pulsa Play para escuchar la emisora en segundo plano mientras navegas por la app."
      },
      {
        selector: "#stationList, .radio-list",
        title: "Cambiar de Emisora",
        desc: "Elige entre las estaciones disponibles con un solo toque."
      }
    ],
    perfil: [
      {
        selector: ".profile-avatar, #profileAvatar",
        title: "Tu Identidad en Hikari Play",
        desc: "Aquí ves tu foto, nombre de usuario y estado de tu cuenta."
      },
      {
        selector: "a[href*='editar-perfil']",
        title: "Personaliza tu Perfil",
        desc: "Toca este botón cuando quieras cambiar tu avatar, nombre o preferencias."
      }
    ],
    editar: [
      {
        selector: "#avatarInput, .avatar-selector",
        title: "Cambia tu Foto",
        desc: "Selecciona una nueva imagen o avatar para tu perfil."
      },
      {
        selector: "button[type='submit'], #btnGuardarPerfil",
        title: "Guarda los Cambios",
        desc: "No olvides pulsar Guardar antes de salir para actualizar tu información."
      }
    ]
  };

  function detectSection() {
    const path = window.location.pathname.toLowerCase();
    if (path.includes("editar-perfil")) return "editar";
    if (path.includes("perfil")) return "perfil";
    if (path.includes("radio")) return "radio";
    return "index";
  }

  function positionCard(targetEl, cardEl) {
    cardEl.classList.remove("arrow-top", "arrow-bottom");
    if (!targetEl) {
      cardEl.style.left = "50%";
      cardEl.style.top = "50%";
      cardEl.style.transform = "translate(-50%, -50%)";
      return;
    }

    const rect = targetEl.getBoundingClientRect();
    const cardRect = cardEl.getBoundingClientRect();
    const margin = 14;
    const gap = 12;

    const targetCenterX = rect.left + rect.width / 2;
    const halfW = cardRect.width / 2;
    const clampedCenterX = Math.min(
      window.innerWidth - margin - halfW,
      Math.max(margin + halfW, targetCenterX)
    );

    const arrowLeft = Math.min(
      cardRect.width - 24,
      Math.max(24, targetCenterX - (clampedCenterX - halfW))
    );
    cardEl.style.setProperty("--arrow-left", `${arrowLeft}px`);

    const spaceBelow = window.innerHeight - rect.bottom;
    const placeBelow = spaceBelow >= cardRect.height + gap + 12 || rect.top < 170;

    let topPos;
    if (placeBelow) {
      topPos = Math.min(window.innerHeight - cardRect.height - margin, rect.bottom + gap);
      cardEl.classList.add("arrow-top");
    } else {
      topPos = Math.max(margin, rect.top - cardRect.height - gap);
      cardEl.classList.add("arrow-bottom");
    }

    cardEl.style.left = `${clampedCenterX}px`;
    cardEl.style.top = `${topPos}px`;
    cardEl.style.transform = "translateX(-50%)";
  }

  window.startHikariTour = function (sectionKey, force = false) {
    const key = sectionKey || detectSection();
    const storageKey = "hp_tour_done_" + key;
    if (!force && localStorage.getItem(storageKey) === "1") return;

    const steps = (TOURS[key] || []).filter(s => document.querySelector(s.selector));
    if (!steps.length) return;

    let current = 0;
    let activeEl = null;
    let scrollTimer = null;

    const backdrop = document.createElement("div");
    backdrop.className = "hp-tour-backdrop";

    const card = document.createElement("div");
    card.className = "hp-tour-card";

    document.body.appendChild(backdrop);
    document.body.appendChild(card);
    requestAnimationFrame(() => backdrop.classList.add("is-active"));

    const onReposition = () => {
      if (activeEl) positionCard(activeEl, card);
    };

    window.addEventListener("resize", onReposition);
    window.addEventListener("scroll", onReposition, { passive: true });

    function cleanup() {
      clearTimeout(scrollTimer);
      window.removeEventListener("resize", onReposition);
      window.removeEventListener("scroll", onReposition);
      if (activeEl) activeEl.classList.remove("hp-tour-highlight");
      backdrop.remove();
      card.remove();
      localStorage.setItem(storageKey, "1");
    }

    function renderStep(index) {
      clearTimeout(scrollTimer);
      if (activeEl) activeEl.classList.remove("hp-tour-highlight");
      const step = steps[index];
      activeEl = document.querySelector(step.selector);

      card.innerHTML = `
        <div class="hp-tour-head">
          <span class="hp-tour-step">Paso ${index + 1} de ${steps.length}</span>
          <button type="button" class="hp-tour-skip">Omitir</button>
        </div>
        <h4 class="hp-tour-title">${step.title}</h4>
        <p class="hp-tour-desc">${step.desc}</p>
        <div class="hp-tour-actions">
          ${index > 0 ? '<button type="button" class="hp-tour-btn hp-tour-btn--prev">Atrás</button>' : ""}
          <button type="button" class="hp-tour-btn hp-tour-btn--next">
            ${index === steps.length - 1 ? "Entendido" : "Siguiente"}
          </button>
        </div>
      `;

      if (activeEl) {
        activeEl.classList.add("hp-tour-highlight");
        activeEl.scrollIntoView({ behavior: "smooth", block: "center" });
      }

      positionCard(activeEl, card);
      scrollTimer = setTimeout(() => positionCard(activeEl, card), 350);

      card.querySelector(".hp-tour-skip").onclick = cleanup;
      const prevBtn = card.querySelector(".hp-tour-btn--prev");
      if (prevBtn) prevBtn.onclick = () => { current--; renderStep(current); };
      card.querySelector(".hp-tour-btn--next").onclick = () => {
        if (current < steps.length - 1) {
          current++;
          renderStep(current);
        } else {
          cleanup();
        }
      };
    }

    renderStep(current);
  };

  window.addEventListener("load", () => {
    const delay = detectSection() === "index" ? 3400 : 500;
    setTimeout(() => window.startHikariTour(), delay);
  });
})();