/* ============================================================
   main.js — mobilné menu, rok v pätičke, aktívny odkaz, formulár
   ============================================================ */

document.addEventListener("DOMContentLoaded", function () {
  // Mobilné menu
  var toggle = document.querySelector(".nav__toggle");
  var links = document.querySelector(".nav__links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    // Zavri menu po kliknutí na odkaz (mobil)
    links.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        links.classList.remove("open");
        toggle.classList.remove("open");
      });
    });
  }

  // Aktuálny rok v pätičke
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Aktívny odkaz v navigácii podľa aktuálnej stránky
  var current = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav__links a").forEach(function (a) {
    var href = a.getAttribute("href");
    if (href === current || (current === "" && href === "index.html")) {
      a.classList.add("active");
    }
  });

  // Kontaktný formulár — demo (bez backendu)
  var form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var lang = document.documentElement.getAttribute("lang") || "sk";
      var msg = lang === "en"
        ? "Thank you! This is a demo form — please connect a form service (e.g. Formspree) or use the e-mail address."
        : "Ďakujeme! Toto je demo formulár — prepojte prosím formulárovú službu (napr. Formspree) alebo použite e-mailovú adresu.";
      alert(msg);
    });
  }
});
