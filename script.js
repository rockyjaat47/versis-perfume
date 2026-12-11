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
      '<text x="110" y="302" text-anchor="middle" font-family="Jost,sans-serif" font-size="4.5" letter-spacing="1.5" fill="#9c9384">' + p.sub + ' · 50 ML</text>' +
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

/* ===== v2 motion ===== */
(function () {
  var fine = matchMedia("(hover:hover) and (min-width:901px)").matches;
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // split headline letters
  document.querySelectorAll(".split").forEach(function (el) {
    var i = 0;
    (function walk(node, gold) {
      Array.prototype.slice.call(node.childNodes).forEach(function (c) {
        if (c.nodeType === 3) {
          var frag = document.createDocumentFragment();
          c.textContent.split(/(\s+)/).forEach(function (word) {
            if (!word) return;
            if (/^\s+$/.test(word)) { frag.appendChild(document.createTextNode(" ")); i++; return; }
            var w = document.createElement("span"); w.className = "w";
            word.split("").forEach(function (ch) {
              var s = document.createElement("span");
              s.className = "ch" + (gold ? " gold" : "");
              s.textContent = ch;
              s.style.transitionDelay = (0.15 + i++ * 0.035) + "s";
              w.appendChild(s);
            });
            frag.appendChild(w);
          });
          c.parentNode.replaceChild(frag, c);
        } else if (c.nodeType === 1) {
          var g = gold || c.classList.contains("gold");
          c.classList.remove("gold");
          walk(c, g);
        }
      });
    })(el, false);
  });

  // counters
  var cio = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return; cio.unobserve(e.target);
      var el = e.target, to = +el.dataset.count, pad = +(el.dataset.pad || 0), t0 = performance.now();
      (function tick(t) {
        var p = Math.min(1, (t - t0) / 1600), v = Math.round(to * (1 - Math.pow(1 - p, 3)));
        el.textContent = pad ? String(v).padStart(pad, "0") : v;
        if (p < 1) requestAnimationFrame(tick);
      })(t0);
    });
  }, { threshold: 0.5 });
  document.querySelectorAll("[data-count]").forEach(function (el) { cio.observe(el); });

  // draw-on-scroll for standalone svgs
  var dio = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); dio.unobserve(e.target); } });
  }, { threshold: 0.3 });
  document.querySelectorAll("svg.draw").forEach(function (el) { dio.observe(el); });

  if (reduce) return;

  // parallax
  var px = [].slice.call(document.querySelectorAll("[data-speed]"));
  function parallax() {
    var vh = innerHeight;
    px.forEach(function (el) {
      var r = el.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      var off = (r.top + r.height / 2 - vh / 2) * -(+el.dataset.speed);
      el.style.transform = "translate3d(0," + off.toFixed(1) + "px,0)";
    });
  }
  addEventListener("scroll", function () { requestAnimationFrame(parallax); }, { passive: true }); parallax();

  // gold particles in hero
  var cv = document.getElementById("particles");
  if (cv) {
    var ctx = cv.getContext("2d"), P = [], W, H, dpr = Math.min(2, devicePixelRatio || 1);
    function size() { W = cv.offsetWidth; H = cv.offsetHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    size(); addEventListener("resize", size);
    var N = W < 700 ? 40 : 90;
    for (var k = 0; k < N; k++) P.push({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.6 + .3, s: Math.random() * .35 + .08, a: Math.random() * Math.PI * 2, o: Math.random() * .6 + .2 });
    var heroVisible = true;
    new IntersectionObserver(function (e) { heroVisible = e[0].isIntersecting; }).observe(cv);
    (function loop() {
      if (heroVisible) {
        ctx.clearRect(0, 0, W, H);
        P.forEach(function (p) {
          p.y -= p.s; p.a += .01; p.x += Math.sin(p.a) * .25;
          if (p.y < -10) { p.y = H + 10; p.x = Math.random() * W; }
          var tw = p.o * (.6 + .4 * Math.sin(p.a * 3));
          ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7);
          ctx.fillStyle = "rgba(243,220,154," + tw + ")"; ctx.shadowBlur = 8; ctx.shadowColor = "rgba(212,175,95,.8)"; ctx.fill();
        });
      }
      requestAnimationFrame(loop);
    })();
  }

  if (!fine) return;

  // custom cursor
  var cur = document.querySelector(".cursor"), dot = document.querySelector(".cursor-dot"), mx = -100, my = -100, cx = -100, cy = -100;
  addEventListener("mousemove", function (e) { mx = e.clientX; my = e.clientY; dot.style.transform = "translate(" + (mx - 2.5) + "px," + (my - 2.5) + "px)"; });
  (function follow() { cx += (mx - cx) * .18; cy += (my - cy) * .18; cur.style.transform = "translate(" + (cx - cur.offsetWidth / 2) + "px," + (cy - cur.offsetHeight / 2) + "px)"; requestAnimationFrame(follow); })();
  cur.style.left = dot.style.left = "0"; cur.style.top = dot.style.top = "0";
  document.querySelectorAll("a,button,summary,.card,.duo a").forEach(function (el) {
    el.addEventListener("mouseenter", function () { cur.classList.add("hov"); });
    el.addEventListener("mouseleave", function () { cur.classList.remove("hov"); });
  });

  // 3D tilt
  document.querySelectorAll(".tilt").forEach(function (el) {
    el.addEventListener("mousemove", function (e) {
      var r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      el.style.transition = "transform .1s";
      el.style.transform = "perspective(1000px) rotateY(" + (x * 8) + "deg) rotateX(" + (-y * 8) + "deg) translateY(-6px)";
    });
    el.addEventListener("mouseleave", function () { el.style.transition = "transform .6s"; el.style.transform = ""; });
  });
})();

// page transition between internal pages
(function () {
  var pt = document.querySelector(".ptrans");
  if (!pt) return;
  document.querySelectorAll('a[href$=".html"], a[href*=".html#"], a[href*=".html?"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      if (e.metaKey || e.ctrlKey || a.target === "_blank") return;
      var url = new URL(a.href, location.href);
      if (url.pathname === location.pathname) return;
      e.preventDefault(); pt.classList.add("on");
      setTimeout(function () { location.href = a.href; }, 380);
    });
  });
  addEventListener("pageshow", function () { pt.classList.remove("on"); });
})();

// hero product slider
(function () {
  var hs = document.getElementById("hs");
  if (!hs) return;
  var slides = hs.querySelectorAll(".hs-slide"), cur = 0, timer, bar = hs.querySelector(".hs-bar i"), num = hs.querySelector(".hs-cur");
  function go(n) {
    slides[cur].classList.remove("active");
    cur = (n + slides.length) % slides.length;
    slides[cur].classList.add("active");
    hs.setAttribute("data-theme", slides[cur].dataset.theme);
    num.textContent = String(cur + 1).padStart(2, "0");
    bar.classList.remove("run"); void bar.offsetWidth; bar.classList.add("run");
    clearTimeout(timer); timer = setTimeout(function () { go(cur + 1); }, 6000);
  }
  hs.querySelector(".hs-next").addEventListener("click", function () { go(cur + 1); });
  hs.querySelector(".hs-prev").addEventListener("click", function () { go(cur - 1); });
  var sx = null;
  hs.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
  hs.addEventListener("touchend", function (e) {
    if (sx === null) return; var dx = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(dx) > 50) go(cur + (dx < 0 ? 1 : -1));
  });
  hs.setAttribute("data-theme", "vanilla");
  requestAnimationFrame(function () { go(0); });
})();

// WhatsApp topbar hide-on-scroll + popup
(function () {
  addEventListener("scroll", function () { document.body.classList.toggle("tb-hide", scrollY > 40); }, { passive: true });
  var pop = document.querySelector(".wa-pop");
  if (!pop) return;
  function open() {
    pop.hidden = false; requestAnimationFrame(function () { pop.classList.add("show"); });
    try { sessionStorage.setItem("vsWaPop", "1"); } catch (e) {}
  }
  function close() { pop.classList.remove("show"); setTimeout(function () { pop.hidden = true; }, 400); }
  pop.querySelector(".wa-pop-x").addEventListener("click", close);
  pop.addEventListener("click", function (e) { if (e.target === pop) close(); });
  addEventListener("keydown", function (e) { if (e.key === "Escape" && !pop.hidden) close(); });
  pop.querySelector(".wa-pop-copy").addEventListener("click", function () {
    var b = this, num = "+91 93117 94300";
    (navigator.clipboard ? navigator.clipboard.writeText(num) : Promise.reject()).then(function () { b.textContent = "Copied ✓"; }, function () { b.textContent = num; });
    setTimeout(function () { b.textContent = "Copy Number"; }, 2200);
  });
  var seen = false; try { seen = sessionStorage.getItem("vsWaPop") === "1"; } catch (e) {}
  if (!seen) setTimeout(open, 3500);
  window.versisWaPop = open;
})();
