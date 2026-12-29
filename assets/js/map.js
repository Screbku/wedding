(function () {
  // const root = document.getElementById("yandex-map");
  // if (!root) return;

  // const apiKey = window.WEDDING_MAP_KEY || "";
  // if (!apiKey || apiKey === "ВАШ_API_КЛЮЧ") {
  //   root.innerHTML = '<p style="padding:16px;color:#9b7e7e;">Укажите API-ключ Яндекс.Карт в api/config.php</p>';
  //   return;
  // }

  // // Координаты: Приволжский ЗАГС и Галерея банкетов
  // const ZAGS_COORDS    = [55.7603, 49.1837];
  // const BANQUET_COORDS = [55.774370, 49.119889];

  // function initMap() {
  //   const map = new ymaps.Map(root, {
  //     center: [55.767, 49.15],
  //     zoom: 12,
  //     controls: ["zoomControl"],
  //   });

  //   const zagsPlacemark = new ymaps.Placemark(
  //     ZAGS_COORDS,
  //     {
  //       balloonContent:
  //         "<strong>Приволжский ЗАГС</strong><br>ул. Рихарда Зорге, 89<br>15:00",
  //     },
  //     { preset: "islands#circleIcon", iconColor: "#8b5e5e" }
  //   );

  //   const banquetPlacemark = new ymaps.Placemark(
  //     BANQUET_COORDS,
  //     {
  //       balloonContent:
  //         "<strong>Галерея банкетов</strong><br>ул. Габдуллы Тукая, 91<br>16:30",
  //     },
  //     { preset: "islands#circleIcon", iconColor: "#d4a5a5" }
  //   );

  //   map.geoObjects.add(zagsPlacemark);
  //   map.geoObjects.add(banquetPlacemark);
  // }

  // const script = document.createElement("script");
  // script.src = "https://api-maps.yandex.ru/2.1/?apikey=" + encodeURIComponent(apiKey) + "&lang=ru_RU";
  // script.onload = function () {
  //   if (window.ymaps) {
  //     ymaps.ready(initMap);
  //   }
  // };
  // script.onerror = function () {
  //   root.innerHTML = '<p style="padding:16px;color:#9b7e7e;">Не удалось загрузить карту</p>';
  // };
  // document.head.appendChild(script);
})();