(function () {
  const overlay = document.getElementById("envelope-overlay");
  if (!overlay) return;

  // Уважаем настройку "уменьшить движение" — сразу показываем сайт
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    overlay.remove();
    return;
  }

  // Блокируем скролл, пока конверт закрыт
  document.body.classList.add("envelope-locked");

  const ANIMATION_DURATION = 3000; // длительность анимации створок, мс
  const CLEANUP_DELAY = ANIMATION_DURATION + 100;

  let opened = false;

  function openEnvelope(e) {
    if (opened) return;
    opened = true;

    // Убираем обработчики, чтобы повторный клик не сработал
    overlay.removeEventListener("click", openEnvelope);
    overlay.removeEventListener("touchend", openEnvelope);
    overlay.removeEventListener("keydown", onKeyDown);

    // Если это touch-событие — предотвращаем эмуляцию click
    if (e && e.type === "touchend") {
      e.preventDefault();
    }

    // Запускаем анимацию на следующем кадре
    requestAnimationFrame(function () {
      overlay.classList.add("envelope-overlay--opening");
    });

    // Удаляем оверлей после завершения анимации
    setTimeout(function () {
      overlay.remove();
      document.body.classList.remove("envelope-locked");
    }, CLEANUP_DELAY);
  }

  function onKeyDown(e) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openEnvelope(e);
    }
  }

  // Доступность: оверлей — кнопка
  overlay.setAttribute("tabindex", "0");
  overlay.setAttribute("role", "button");
  overlay.setAttribute("aria-label", "Открыть приглашение");

  overlay.addEventListener("click", openEnvelope);
  // touchend — чтобы на телефоне не было задержки 300 мс
  overlay.addEventListener("touchend", openEnvelope, { passive: false });
  overlay.addEventListener("keydown", onKeyDown);
})();