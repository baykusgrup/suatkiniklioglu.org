/* Suat Kınıklıoğlu arşiv sitesi — menü ve lightbox */
(function () {
  "use strict";

  // Mobil menü
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Galeri lightbox
  var box = document.querySelector(".lightbox");
  var boxImg = box ? box.querySelector("img") : null;
  if (box) {
    document.querySelectorAll(".gallery button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var img = btn.querySelector("img");
        boxImg.src = img.getAttribute("data-full") || img.src;
        boxImg.alt = img.alt;
        box.classList.add("open");
      });
    });
    box.addEventListener("click", function (e) {
      if (e.target !== boxImg) box.classList.remove("open");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") box.classList.remove("open");
    });
  }
})();
