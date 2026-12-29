(function () {
  const root = document.getElementById("yandex-map");
  if (!root) return;

  // === Настройки карты ===
  const API_KEY = "4caf1baa-e889-412c-a1a4-fc816dbfe8ed"; // замените на реальный ключ из developer.tech.yandex.ru
  const ZAGS_COORDS = [55.746853, 49.215417];        // Приволжский ЗАГС
  const BANQUET_COORDS = [55.774555, 49.119712]; // Галерея банкетов
  const CENTER = [55.7607, 49.1676];
  const ZOOM = 12;
  // =======================

  function initMap() {
    const map = new ymaps.Map(root, {
      center: CENTER,
      zoom: ZOOM,
      controls: ["zoomControl"],
    });

    const zagsPlacemark = new ymaps.Placemark(
      ZAGS_COORDS,
      {
        balloonContent:
          "<strong>Приволжский ЗАГС</strong><br>ул. Рихарда Зорге, 89<br>15:00",
      },
      {
        iconLayout: "default#image",
        iconImageHref: "assets/img/zags.svg",
        iconImageSize: [44, 44],
        iconImageOffset: [-22, -22],
      }
    );

    const banquetPlacemark = new ymaps.Placemark(
      BANQUET_COORDS,
      {
        balloonContent:
          "<strong>Галерея банкетов</strong><br>ул. Габдуллы Тукая, 91<br>16:30",
      },
      {
        iconLayout: "default#image",
        iconImageHref: "assets/img/banquet.svg",
        iconImageSize: [44, 44],
        iconImageOffset: [-22, -22],
      }
    );

    map.geoObjects.add(zagsPlacemark);
    map.geoObjects.add(banquetPlacemark);
  }

  const script = document.createElement("script");
  script.src = "https://api-maps.yandex.ru/2.1/?apikey=" + encodeURIComponent(API_KEY) + "&lang=ru_RU";
  script.onload = function () {
    if (window.ymaps) {
      ymaps.ready(initMap);
    }
  };
  script.onerror = function () {
    root.innerHTML = '<p style="padding:16px;color:#9b7e7e;">Не удалось загрузить карту</p>';
  };
  document.head.appendChild(script);
})();