(function () {
  const WEDDING_DATE = new Date("2027-04-17T15:00:00").getTime();
  const root = document.getElementById("countdown");
  if (!root) return;

  function calcTimeLeft() {
    const diff = Math.max(0, WEDDING_DATE - Date.now());
    const totalSeconds = Math.floor(diff / 1000);
    return {
      weeks:   Math.floor(totalSeconds / (7 * 24 * 3600)),
      days:    Math.floor((totalSeconds % (7 * 24 * 3600)) / (24 * 3600)),
      hours:   Math.floor((totalSeconds % (24 * 3600)) / 3600),
      minutes: Math.floor((totalSeconds % 3600) / 60),
      seconds: totalSeconds % 60,
    };
  }

  function render(t) {
    var items = [
      { value: t.weeks,   label: "недель" },
      { value: t.days,    label: "дней" },
      { value: t.hours,   label: "часов" },
      { value: t.minutes, label: "минут" },
      { value: t.seconds, label: "секунд" },
    ];
    root.innerHTML = items
      .map(function (item) {
        return (
          '<div class="countdown-item">' +
            '<span class="countdown-value">' + item.value + "</span>" +
            '<span class="countdown-label">' + item.label + "</span>" +
          "</div>"
        );
      })
      .join("");
  }

  render(calcTimeLeft());
  setInterval(function () { render(calcTimeLeft()); }, 1000);
})();