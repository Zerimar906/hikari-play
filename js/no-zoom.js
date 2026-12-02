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
})();