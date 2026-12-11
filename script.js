(function () {
  var WA = "919311794300";

  // Perfume bottle artwork (SVG) — injected wherever data-bottle is used
  var palettes = {
    vanilla: { l1: "#3a2410", l2: "#8a5a22", l3: "#c98d3a", cap1: "#1a1a1a", cap2: "#3b3b3b", label: "SMOKED VANILLA", sub: "EAU DE PARFUM" },
    blush:   { l1: "#5a1f2c", l2: "#b5566a", l3: "#efa7b0", cap1: "#a37c2c", cap2: "#f3dc9a", label: "VELVET BLUSH", sub: "EAU DE PARFUM" }
  };
  var n = 0;
  function bottleSVG(type) {
    var p = palettes[type] || palettes.vanilla, i = "b" + (n++);
    return '<svg class="bottle" viewBox="0 0 220 400" aria-hidden="true">' +
      '<defs>' +
      '<linearGradient id="' + i + 'g" x1="0" x2="1"><stop offset="0" stop-color="#a37c2c"/><stop offset=".45" stop-color="#f3dc9a"/><stop offset=".6" stop-color="#d4af5f"/><stop offset="1" stop-color="#7a5c20"/></linearGradient>' +
      '<linearGradient id="' + i + 'l" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + p.l3 + '"/><stop offset=".5" stop-color="' + p.l2 + '"/><stop offset="1" stop-color="' + p.l1 + '"/></linearGradient>' +
      '<linearGradient id="' + i + 'c" x1="0" x2="1"><stop offset="0" stop-color="' + p.cap1 + '"/><stop offset=".5" stop-color="' + p.cap2 + '"/><stop offset="1" stop-color="' + p.cap1 + '"/></linearGradient>' +
      '<linearGradient id="' + i + 's" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".0"/><stop offset=".2" stop-color="#fff" stop-opacity=".35"/><stop offset=".32" stop-color="#fff" stop-opacity="0"/></linearGradient>' +
      '<radialGradient id="' + i + 'sh"><stop offset="0" stop-color="#000" stop-opacity=".7"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>' +
      '</defs>' +
      '<ellipse cx="110" cy="388" rx="88" ry="10" fill="url(#' + i + 'sh)"/>' +
      '<rect x="72" y="8" width="76" height="78" rx="6" fill="url(#' + i + 'c)"/>' +
      '<rect x="72" y="8" width="76" height="78" rx="6" fill="none" stroke="url(#' + i + 'g)" stroke-width="1.5"/>' +
      '<rect x="66" y="84" width="88" height="14" rx="2" fill="url(#' + i + 'g)"/>' +
      '<rect x="90" y="98" width="40" height="22" fill="url(#' + i + 'g)" opacity=".85"/>' +
      '<rect x="22" y="118" width="176" height="268" rx="22" fill="rgba(255,255,255,.06)" stroke="rgba(243,220,154,.55)" stroke-width="1.5"/>' +
      '<rect x="32" y="150" width="156" height="226" rx="14" fill="url(#' + i + 'l)" opacity=".92"/>' +
      '<rect x="22" y="118" width="176" height="268" rx="22" fill="url(#' + i + 's)"/>' +
      '<rect x="52" y="210" width="116" height="104" fill="rgba(7,7,7,.82)" stroke="url(#' + i + 'g)" stroke-width="1"/>' +
      '<rect x="57" y="215" width="106" height="94" fill="none" stroke="url(#' + i + 'g)" stroke-width=".5" opacity=".6"/>' +
      '<text x="110" y="250" text-anchor="middle" font-family="Cormorant Garamond,serif" font-size="26" font-weight="600" fill="url(#' + i + 'g)">VS</text>' +
      '<text x="110" y="270" text-anchor="middle" font-family="Cormorant Garamond,serif" font-size="13" letter-spacing="4" fill="url(#' + i + 'g)">VERSIS</text>' +
      '<line x1="78" y1="279" x2="142" y2="279" stroke="url(#' + i + 'g)" stroke-width=".6"/>' +
      '<text x="110" y="292" text-anchor="middle" font-family="Jost,sans-serif" font-size="6.5" letter-spacing="1.6" fill="#ece6da">' + p.label + '</text>' +
      '<text x="110" y="302" text-anchor="middle" font-family="Jost,sans-serif" font-size="4.5" letter-spacing="1.5" fill="#9c9384">' + p.sub + ' · 100 ML</text>' +
      '</svg>';
  }
  document.querySelectorAll("[data-bottle]").forEach(function (el) {
    var h = el.getAttribute("data-h");
    el.outerHTML = bottleSVG(el.getAttribute("data-bottle")).replace('class="bottle"', 'class="bottle ' + (el.className || "") + '"' + (h ? ' height="' + h + '"' : ""));
  });

  // loader
  var loader = document.querySelector(".loader");
  function hideLoader() { loader && loader.classList.add("done"); }
  window.addEventListener("load", function () { setTimeout(hideLoader, 400); });
  setTimeout(hideLoader, 1200);

  // nav
  var nav = document.querySelector(".nav");
  function onScroll() { nav && nav.classList.toggle("scrolled", window.scrollY > 40); }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  var burger = document.querySelector(".burger"), links = document.querySelector(".nav-links");
  if (burger) burger.addEventListener("click", function () {
    burger.classList.toggle("open"); links.classList.toggle("open");
    document.body.style.overflow = links.classList.contains("open") ? "hidden" : "";
  });

  // reveal on scroll
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });

  // year
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  // enquiry form → WhatsApp
  var form = document.querySelector("form.enquiry");
  if (form) {
    var q = new URLSearchParams(location.search).get("p");
    if (q && form.product) form.product.value = q;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = form.elements;
      if (!f.name.value.trim() || !f.phone.value.trim()) { toast("Please enter your name and phone number."); return; }
      var msg = "Hello VERSIS Perfumes ✨\n\n" +
        "Name: " + f.name.value.trim() + "\n" +
        "Phone: " + f.phone.value.trim() + "\n" +
        (f.city.value.trim() ? "City: " + f.city.value.trim() + "\n" : "") +
        "Interested in: " + f.product.value + "\n" +
        "Enquiry type: " + f.type.value + "\n" +
        (f.message.value.trim() ? "\nMessage: " + f.message.value.trim() : "");
      toast("Opening WhatsApp…");
      window.open("https://wa.me/" + WA + "?text=" + encodeURIComponent(msg), "_blank");
      form.reset();
    });
  }
  function toast(t) {
    var el = document.querySelector(".toast");
    if (!el) { el = document.createElement("div"); el.className = "toast"; document.body.appendChild(el); }
    el.textContent = t; el.classList.add("show");
    clearTimeout(el._t); el._t = setTimeout(function () { el.classList.remove("show"); }, 2600);
  }
})();
