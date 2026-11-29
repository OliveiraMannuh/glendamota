// Glenda Mota | Advocacia
// Controla o menu no celular, a sombra do cabeçalho, o destaque do menu,
// a entrada suave dos blocos e o ano do rodapé.
// Não coleta nem envia nenhum dado.
(function () {
  "use strict";

  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("menu");
  var header = document.querySelector(".site-header");

  function setMenu(open) {
    nav.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setMenu(!nav.classList.contains("open"));
    });

    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") setMenu(false);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setMenu(false);
    });
  }

  if (header) {
    var onScroll = function () {
      header.classList.toggle("scrolled", window.scrollY > 10);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  var hasIO = "IntersectionObserver" in window;

  // Destaca no menu a seção que está na tela
  if (nav && hasIO) {
    var links = {};
    nav.querySelectorAll('a[href^="#"]').forEach(function (a) {
      links[a.getAttribute("href").slice(1)] = a;
    });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var link = links[entry.target.id];
        if (!link || !entry.isIntersecting) return;
        Object.keys(links).forEach(function (id) {
          links[id].removeAttribute("aria-current");
        });
        link.setAttribute("aria-current", "true");
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("main section[id]").forEach(function (s) {
      spy.observe(s);
    });
  }

  // Entrada suave dos blocos ao rolar (desligada para quem prefere menos movimento;
  // sem JavaScript, tudo aparece normalmente)
  var calmo = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (hasIO && !calmo) {
    var alvos = document.querySelectorAll(".card, .steps li, .about-photo, .about-text, .faq details, .contact-item");
    var reveal = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          reveal.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    alvos.forEach(function (el) {
      el.classList.add("reveal");
      reveal.observe(el);
    });
  }

  var ano = document.getElementById("ano");
  if (ano) ano.textContent = String(new Date().getFullYear());
})();
