(function () {
  const DAYS_OF_WEEK = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];
  // 1 апреля 2027 — четверг, если Пн=0, то Чт=3
  const FIRST_DAY_INDEX = 3;
  const DAYS_IN_MONTH = 30;
  const HIGHLIGHT_DAY = 17;

  const root = document.getElementById("calendar");
  if (!root) return;

  const cells = [];
  for (let i = 0; i < FIRST_DAY_INDEX; i++) cells.push(null);
  for (let d = 1; d <= DAYS_IN_MONTH; d++) cells.push(d);

  let html = '<h2 class="calendar-month">Апрель 2027</h2><div class="calendar-grid">';
  DAYS_OF_WEEK.forEach(function (day) {
    html += '<div class="calendar-weekday">' + day + "</div>";
  });
  cells.forEach(function (day) {
    var cls = "calendar-day";
    if (day === null) cls += " calendar-day--empty";
    if (day === HIGHLIGHT_DAY) cls += " calendar-day--highlighted";
    html += '<div class="' + cls + '">' + (day === null ? "" : day) + "</div>";
  });
  html += "</div>";

  root.innerHTML = html;
})();