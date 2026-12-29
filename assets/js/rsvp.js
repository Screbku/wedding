(function () {
  const form = document.getElementById("rsvp-form");
  const status = document.getElementById("rsvp-status");
  if (!form || !status) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const btn = form.querySelector("button");
    btn.disabled = true;
    status.textContent = "";
    status.className = "rsvp-status";

    const formData = new FormData(form);

    // fetch("api/rsvp.php", { method: "POST", body: formData })
    //   .then(function (res) { return res.json(); })
    //   .then(function (data) {
    //     if (data.ok) {
    //       status.textContent = "Спасибо! Ваш ответ получен.";
    //       status.classList.add("rsvp-status--ok");
    //       form.reset();
    //     } else {
    //       status.textContent = data.error || "Ошибка отправки";
    //       status.classList.add("rsvp-status--err");
    //     }
    //   })
    //   .catch(function () {
    //     status.textContent = "Ошибка сети. Попробуйте ещё раз.";
    //     status.classList.add("rsvp-status--err");
    //   })
    //   .finally(function () {
    //     btn.disabled = false;
    //   });
  });
})();