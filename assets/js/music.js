const audio = document.getElementById('bg-music');
const cTime = 94;

if (audio) {
  audio.currentTime = cTime;

  audio.play().catch(() => {
    const startOnInteraction = () => {
      if (audio.currentTime < cTime) audio.currentTime = cTime;
      audio.play();
      document.removeEventListener('click', startOnInteraction);
      document.removeEventListener('keydown', startOnInteraction);
    };

    document.addEventListener('click', startOnInteraction);
    document.addEventListener('keydown', startOnInteraction);
  });
}
