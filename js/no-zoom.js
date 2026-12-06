(function lockPageZoom() {
  // Bloquear zoom con rueda + Ctrl / Cmd (escritorio / trackpad)
  window.addEventListener("wheel", function (e) {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
    }
  }, { passive: false });

  // Bloquear gestos táctiles de pellizco / doble toque con múltiples dedos
  document.addEventListener("touchstart", function (e) {
    if (e.touches && e.touches.length > 1) {
      e.preventDefault();
    }
  }, { passive: false });

  let lastTouchEnd = 0;
  document.addEventListener("touchend", function (e) {
    const now = Date.now();
    if (now - lastTouchEnd <= 300) {
      e.preventDefault();
    }
    lastTouchEnd = now;
  }, { passive: false });

  // Eventos de gesto en Safari / iOS
  ["gesturestart", "gesturechange", "gestureend"].forEach(function (eventName) {
    document.addEventListener(eventName, function (e) {
      e.preventDefault();
    }, { passive: false });
  });

  // Bloquear atajos comunes de zoom en teclado (Ctrl/Cmd + +, -, =, 0)
  window.addEventListener("keydown", function (e) {
    if ((e.ctrlKey || e.metaKey) && ["+", "-", "=", "0"].includes(e.key)) {
      e.preventDefault();
    }
  }, { passive: false });

  // =========================================================
  // Bloquear selección al dejar pulsado, menú contextual y arrastre
  // =========================================================
  const isEditable = (el) =>
    el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.isContentEditable);

  // Evitar selección de texto al mantener pulsado
  document.addEventListener("selectstart", function (e) {
    if (!isEditable(e.target)) {
      e.preventDefault();
    }
  });

  // Evitar menú emergente al dejar pulsado en móvil (copiar/guardar imagen) o clic derecho
  document.addEventListener("contextmenu", function (e) {
    if (!isEditable(e.target)) {
      e.preventDefault();
    }
  });

  // Evitar arrastrar pósters o enlaces al deslizar
  document.addEventListener("dragstart", function (e) {
    if (!isEditable(e.target)) {
      e.preventDefault();
    }
  });
})();