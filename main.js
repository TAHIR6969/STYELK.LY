/* ============================================================
   STYLEK — Main Script
   1) تركيب الهيدر/الفوتر + الأيقونات + اللغة
   2) قائمة الجوال + تصغير الهيدر
   3) أكورديون FAQ
   4) ظهور عند التمرير + Parallax خفيف
   5) تبديل اللغة المجزّأ (انتقال ناعم) + زر العودة للأعلى
   6) صفحة التواصل: بطاقات النوع + نماذج ديناميكية + تمرير ناعم
   ============================================================ */

document.addEventListener("DOMContentLoaded", function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* 1) المكوّنات + الأيقونات + اللغة */
  if (window.stylekMountChrome) window.stylekMountChrome();
  if (window.injectIcons) window.injectIcons(document);
  if (window.stylekApplyLang) window.stylekApplyLang(window.stylekCurrentLang());

  /* 5a) تبديل اللغة المجزّأ EN | ع مع انتقال ناعم */
  document.querySelectorAll("[data-set-lang]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var lang = btn.getAttribute("data-set-lang");
      if (lang === window.stylekCurrentLang()) return;
      if (reduce) { window.stylekApplyLang(lang); return; }
      document.body.classList.add("lang-fading");
      setTimeout(function () {
        window.stylekApplyLang(lang);
        document.body.classList.remove("lang-fading");
      }, 200);
    });
  });

  /* 2) القائمة الجوّالة */
  var toggle = document.querySelector("[data-nav-toggle]");
  var nav = document.querySelector("[data-nav]");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("nav--open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      toggle.querySelector(".ic").innerHTML = window.stylekIconSVG(open ? "close" : "menu");
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("nav--open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.querySelector(".ic").innerHTML = window.stylekIconSVG("menu");
      });
    });
  }

  /* تصغير/تظليل الهيدر عند النزول */
  var header = document.querySelector("[data-stylek-header]");
  if (header) {
    var onScrollH = function () { header.classList.toggle("is-scrolled", window.scrollY > 12); };
    onScrollH();
    window.addEventListener("scroll", onScrollH, { passive: true });
  }

  /* 3) أكورديون الأسئلة الشائعة */
  document.querySelectorAll("[data-faq] .faq__item").forEach(function (item) {
    var q = item.querySelector(".faq__q");
    if (!q) return;
    q.setAttribute("aria-expanded", "false");
    q.addEventListener("click", function () {
      var open = item.classList.toggle("is-open");
      q.setAttribute("aria-expanded", String(open));
    });
  });

  /* 4) ظهور تدريجي عند التمرير */
  var reveals = document.querySelectorAll(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* 4b) Parallax خفيف للعناصر [data-parallax] */
  var px = Array.prototype.slice.call(document.querySelectorAll("[data-parallax]"));
  if (px.length && !reduce) {
    var ticking = false;
    var run = function () {
      var vh = window.innerHeight;
      px.forEach(function (el) {
        var r = el.getBoundingClientRect();
        var speed = parseFloat(el.getAttribute("data-parallax")) || 0.12;
        var off = (r.top + r.height / 2 - vh / 2) * -speed;
        el.style.transform = "translateY(" + off.toFixed(1) + "px)";
      });
      ticking = false;
    };
    window.addEventListener("scroll", function () {
      if (!ticking) { window.requestAnimationFrame(run); ticking = true; }
    }, { passive: true });
    run();
  }

  /* 5b) زر العودة للأعلى */
  var toTop = document.createElement("button");
  toTop.className = "to-top";
  toTop.setAttribute("aria-label", "Back to top");
  toTop.innerHTML = '<span class="ic"></span>';
  document.body.appendChild(toTop);
  toTop.querySelector(".ic").innerHTML = window.stylekIconSVG("arrow");
  window.addEventListener("scroll", function () {
    toTop.classList.toggle("is-on", window.scrollY > 420);
  }, { passive: true });
  toTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  });

  /* 6) صفحة التواصل — نماذج ديناميكية حسب النوع */
  var msgs = function () {
    var d = window.STYLEK_STRINGS[window.stylekCurrentLang()] || window.STYLEK_STRINGS.en;
    return d.contact;
  };

  function setRequestType(type, doScroll) {
    document.querySelectorAll("[data-choice]").forEach(function (c) {
      c.classList.toggle("is-selected", c.getAttribute("data-choice") === type);
    });
    var hidden = document.querySelector('[name="requestType"]');
    if (hidden) hidden.value = type;
    document.querySelectorAll("[data-fields]").forEach(function (g) {
      var on = g.getAttribute("data-fields") === type;
      g.hidden = !on;
      g.querySelectorAll("input,select,textarea").forEach(function (f) { f.disabled = !on; });
    });
    if (doScroll) {
      var anchor = document.getElementById("contactForm");
      if (anchor) anchor.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    }
  }

  var choiceCards = document.querySelectorAll("[data-choice]");
  if (choiceCards.length) {
    choiceCards.forEach(function (card) {
      card.addEventListener("click", function () {
        setRequestType(card.getAttribute("data-choice"), true);
      });
    });
    setRequestType("merchant", false);
  }

  var form = document.querySelector("[data-contact-form]");
  if (form) {
    var note = form.querySelector("[data-form-note]");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true;
      form.querySelectorAll("[data-fields]:not([hidden]) [required], [data-always] [required]").forEach(function (f) {
        if (!f.value.trim()) ok = false;
      });
      if (!ok) {
        if (note) { note.textContent = msgs().errReq; note.className = "form__note form__note--error"; }
        return;
      }
      /* ⬇️ اربط الإرسال هنا: Netlify Forms / API / واتساب */
      if (note) { note.textContent = msgs().okMsg; note.className = "form__note form__note--ok"; }
      form.reset();
      setRequestType((document.querySelector('[name="requestType"]') || {}).value || "merchant", false);
    });
  }
});
