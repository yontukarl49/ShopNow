(function () {
  "use strict";

  var header = document.getElementById("site-header");
  var burger = document.getElementById("burger");
  var mainNav = document.getElementById("main-nav");
  var yearEl = document.getElementById("year");
  var newsletterForm = document.getElementById("newsletter-form");
  var newsletterFeedback = document.getElementById("newsletter-feedback");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  function closeMenu() {
    if (!burger || !mainNav) {
      return;
    }

    burger.classList.remove("is-open");
    burger.setAttribute("aria-expanded", "false");
    burger.setAttribute("aria-label", "Ouvrir le menu");
    mainNav.classList.remove("is-open");
  }

  function toggleMenu() {
    if (!burger || !mainNav) {
      return;
    }

    var isOpen = mainNav.classList.toggle("is-open");
    burger.classList.toggle("is-open", isOpen);
    burger.setAttribute("aria-expanded", String(isOpen));
    burger.setAttribute("aria-label", isOpen ? "Fermer le menu" : "Ouvrir le menu");
  }

  if (burger && mainNav) {
    burger.addEventListener("click", toggleMenu);

    mainNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", function (event) {
      if (!mainNav.classList.contains("is-open")) {
        return;
      }

      var target = event.target;
      if (target instanceof Node && !mainNav.contains(target) && !burger.contains(target)) {
        closeMenu();
      }
    });
  }

  if (header) {
    window.addEventListener("scroll", function () {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    });
  }

  if (newsletterForm && newsletterFeedback) {
    newsletterForm.addEventListener("submit", function (event) {
      event.preventDefault();

      newsletterFeedback.textContent = "Merci ! Votre inscription a bien été enregistrée.";
      newsletterFeedback.classList.add("is-success");
      newsletterForm.reset();
    });
  }
})();
