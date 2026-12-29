const audio = document.getElementById('bg-music');

if (audio) {
  const startTime = 94;
  let isStarted = false;

  const unlockAndPlay = () => {
    if (isStarted) return;

    audio.play().then(() => {
      isStarted = true;
      if (audio.currentTime < startTime) {
        audio.currentTime = startTime;
      }

      document.removeEventListener('click', unlockAndPlay);
      document.removeEventListener('touchend', unlockAndPlay);
      document.removeEventListener('keydown', unlockAndPlay);
    }).catch((err) => {
      // Если браузер всё ещё блокирует (например, при свайпе), ждём полноценного тапа
      console.log('Ожидание клика для запуска аудио:', err);
    });
  };

  // Пробуем запустить сразу (для десктопа)
  unlockAndPlay();

  // На мобильных сработает при отпускании пальца (touchend) или клике
  document.addEventListener('click', unlockAndPlay);
  document.addEventListener('touchend', unlockAndPlay);
  document.addEventListener('keydown', unlockAndPlay);
}
