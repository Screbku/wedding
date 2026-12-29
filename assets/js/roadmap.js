(function () {
  const SCHEDULE = [
    {
      title: "Торжественная регистрация",
      venue: "Приволжский ЗАГС",
      address: "ул. Рихарда Зорге, 89",
      time: "15.00",
    },
    {
      title: "Банкет",
      venue: "Галерея банкетов",
      address: "ул. Габдуллы Тукая, 91",
      time: "16.30",
    },
  ];

  const root = document.getElementById("roadmap");
  if (!root) return;

  var html = '<h2 class="roadmap-heading">Программа дня</h2><div class="roadmap-timeline">';
  SCHEDULE.forEach(function (item, idx) {
    var isLast = idx === SCHEDULE.length - 1;
    html +=
      '<div class="roadmap-item">' +
        '<div class="roadmap-dot"></div>' +
        (!isLast ? '<div class="roadmap-line"></div>' : "") +
        '<div class="roadmap-content">' +
          '<div class="roadmap-time">' + item.time + "</div>" +
          '<h3 class="roadmap-title">' + item.title + "</h3>" +
          '<p class="roadmap-venue">' + item.venue + "</p>" +
          '<p class="roadmap-address">' + item.address + "</p>" +
        "</div>" +
      "</div>";
  });
  html += "</div>";

  root.innerHTML = html;
})();