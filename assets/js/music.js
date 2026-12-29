const audio = document.getElementById('bg-music');

if (audio) {
  const startTime = 94;

  const setTimeAndPlay = () => {
    if (audio.readyState >= 1 && audio.currentTime < startTime) {
      audio.currentTime = startTime;
    }
    return audio.play();
  };

  // Если браузер разрешил автозапуск, но сбросил время на 0 — поправляем при старте
  audio.addEventListener('play', () => {
    if (audio.currentTime < startTime) {
      audio.currentTime = startTime;
    }
  }, { once: true });

  setTimeAndPlay().catch(() => {
    const startOnInteraction = () => {
      setTimeAndPlay().then(() => {
        // Удаляем слушатели только после успешного запуска звука
        document.removeEventListener('click', startOnInteraction);
        document.removeEventListener('touchstart', startOnInteraction);
        document.removeEventListener('keydown', startOnInteraction);
      }).catch(() => {});
    };

    document.addEventListener('click', startOnInteraction);
    document.addEventListener('touchstart', startOnInteraction, { passive: true });
    document.addEventListener('keydown', startOnInteraction);
  });
}
