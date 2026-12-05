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

  window.startHikariTour = function (sectionKey, force = false) {
    const key = sectionKey || detectSection();
    const storageKey = "hp_tour_done_" + key;
    if (!force && localStorage.getItem(storageKey) === "1") return;

    const steps = (TOURS[key] || []).filter(s => document.querySelector(s.selector));
    if (!steps.length) return;

    let current = 0;
    let activeEl = null;

    const backdrop = document.createElement("div");
    backdrop.className = "hp-tour-backdrop";

    const card = document.createElement("div");
    card.className = "hp-tour-card";

    document.body.appendChild(backdrop);
    document.body.appendChild(card);
    requestAnimationFrame(() => backdrop.classList.add("is-active"));

    function cleanup() {
      if (activeEl) activeEl.classList.remove("hp-tour-highlight");
      backdrop.remove();
      card.remove();
      localStorage.setItem(storageKey, "1");
    }

    function renderStep(index) {
      if (activeEl) activeEl.classList.remove("hp-tour-highlight");
      const step = steps[index];
      activeEl = document.querySelector(step.selector);

      if (activeEl) {
        activeEl.classList.add("hp-tour-highlight");
        activeEl.scrollIntoView({ behavior: "smooth", block: "center" });
      }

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
    // Espera 3.4s en index para no cruzarse con la intro animada (#hpIntro)
    const delay = detectSection() === "index" ? 3400 : 500;
    setTimeout(() => window.startHikariTour(), delay);
  });
})();