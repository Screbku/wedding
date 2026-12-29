(function () {
  const COLORS = [
      { name: "Светло-лавандовый",		hex: "#c2ade8" },
      { name: "Светло-фиолетовый", 			hex: "#dbcaf7" },
      { name: "Голубой",    	hex: "#A4C8E1" },
      { name: "Серо-голубой", 				hex: "#a1b6e1" },
      { name: "Сиреневый",     	hex: "#C8A2C8" },
      { name: "Светло-розовый", 			hex: "#edcae2" },
      { name: "Пепельно-розовый", 			hex: "#e7d9e6" },
  ];

  const root = document.getElementById("palette");
  if (!root) return;

  root.innerHTML = COLORS
    .map(function (color) {
      return (
        '<div class="palette-item">' +
          '<div class="palette-swatch" style="background-color: ' + color.hex + '"></div>' +
          '<span class="palette-name">' + color.name + "</span>" +
        "</div>"
      );
    })
    .join("");
})();