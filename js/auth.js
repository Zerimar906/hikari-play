document.addEventListener("DOMContentLoaded", function() {
    // 1. Buscamos el contenedor del icono de salida en la cabecera
    const authContainer = document.getElementById("auth-container");
    const isLoggedIn = localStorage.getItem("hikariUserLoggedIn") === "true";

    if (!isLoggedIn) {
        sessionStorage.removeItem("hikariWelcomeShownSession");
    }

    // Detectamos si estamos dentro de una subcarpeta (ej. /anime/, /peliculas/, etc.)
    const isSubfolder = /\/(anime|peliculas|doramas|series|secciones)\//i.test(window.location.pathname);
    const fallbackLogo = isSubfolder ? "../img/Logo.png" : "./img/Logo.png";
    const perfilHref = isSubfolder ? "../perfil.html" : "perfil.html";
    const loginHref = isSubfolder ? "../login.html" : "login.html";

    // Si no ha iniciado sesión y abre la página principal por primera vez en el navegador,
    // lo enviamos directamente al registro (sin bucle si viene desde login.html o ya lo vio).
    const isHomePage = !isSubfolder && /(?:^\/|\/index\.html$|hikari-play\/?$)/i.test(window.location.pathname);
    const hasSeenOnboarding = localStorage.getItem("hikariOnboardingSeen") === "true";
    const cameFromLogin = Boolean(document.referrer && document.referrer.includes("login.html"));

    if (!isLoggedIn && isHomePage && !hasSeenOnboarding && !cameFromLogin) {
        localStorage.setItem("hikariOnboardingSeen", "true");
        window.location.replace(loginHref);
        return;
    }

    // Si ya inició sesión o viene de iniciar sesión, dejamos la señal para la bienvenida
    if (isLoggedIn || cameFromLogin) {
        sessionStorage.setItem("hikariJustLoggedIn", "1");
    }

    if (authContainer) {
        // Leemos hikariAvatar (y si no existe, probamos hikariUserAvatar)
        const rawAvatar = localStorage.getItem("hikariAvatar") || localStorage.getItem("hikariUserAvatar") || "";
        const hasValidAvatar =
            rawAvatar.startsWith("data:image/") ||
            rawAvatar.startsWith("http://") ||
            rawAvatar.startsWith("https://") ||
            rawAvatar.startsWith("/") ||
            rawAvatar.startsWith("./") ||
            rawAvatar.startsWith("../");

        const userAvatar = hasValidAvatar ? rawAvatar : fallbackLogo;
        const userName = localStorage.getItem("hikariFullname") || localStorage.getItem("hikariUserName") || "Mi Cuenta";

        // 3. Si ya inició sesión, mostramos su foto de perfil circular con respaldo onerror
        if (isLoggedIn) {
            authContainer.innerHTML = `
                <a href="${perfilHref}" title="${userName}" style="touch-action: manipulation;">
                  <span class='tIc bIc' style='overflow: hidden; border-radius: 50%; display: flex; align-items: center; justify-content: center; touch-action: manipulation;'>
                    <img
                      src="${userAvatar}"
                      alt="Perfil"
                      style="width: 28px; height: 28px; object-fit: cover; border-radius: 50%; display: block;"
                      onerror="this.onerror=null; this.src='${fallbackLogo}';"
                    >
                  </span>
                </a>
            `;
        } else {
            // 4. Si NO ha iniciado sesión, el botón lleva directo al registro (login.html)
            authContainer.innerHTML = `
                <a href="${loginHref}" id="auth-btn" title="Registrarse o iniciar sesión" style="touch-action: manipulation;">
                  <span aria-label='Registrarse o iniciar sesión' class='tSrch tIc bIc' style='touch-action: manipulation;'>
                    <svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="img" width="1em" height="1em" preserveAspectRatio="xMidYMid meet" viewBox="0 0 24 24">
                      <path fill="currentColor" d="M12 2a5 5 0 1 0 5 5a5 5 0 0 0-5-5m0 8a3 3 0 1 1 3-3a3 3 0 0 1-3 3m9 11v-1a7 7 0 0 0-7-7h-4a7 7 0 0 0-7 7v1h2v-1a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v1z"/>
                    </svg>
                  </span>
                </a>
            `;
        }
    }

    // 5. Deslizamiento automático del slider principal
    const fig = document.querySelector("#slider figure");
    if (fig) {
        const slides = fig.querySelectorAll(":scope > a");
        if (slides.length > 1) {
            let index = 0;
            let timer = null;

            function nextSlide() {
                index = (index + 1) % slides.length;
                fig.scrollTo({
                    left: index * fig.clientWidth,
                    behavior: "smooth"
                });
            }

            function startAutoSlide() {
                stopAutoSlide();
                timer = setInterval(nextSlide, 4000);
            }

            function stopAutoSlide() {
                if (timer) {
                    clearInterval(timer);
                    timer = null;
                }
            }

            fig.addEventListener("scroll", () => {
                if (fig.clientWidth > 0) {
                    index = Math.round(fig.scrollLeft / fig.clientWidth);
                }
            }, { passive: true });

            fig.addEventListener("mouseenter", stopAutoSlide);
            fig.addEventListener("mouseleave", startAutoSlide);
            fig.addEventListener("touchstart", stopAutoSlide, { passive: true });
            fig.addEventListener("touchend", startAutoSlide, { passive: true });

            startAutoSlide();
        }
    }
});