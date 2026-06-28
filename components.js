/* ============================================================
   STYLEK — Reusable Components (Header + Footer)
   ------------------------------------------------------------
   تُحقن داخل  <header data-stylek-header>  و  <footer data-stylek-footer>.
   ثنائية اللغة عبر data-i18n. الروابط من site.config.js.
   ============================================================ */

(function () {
  var C = window.STYLEK_CONFIG;

  function currentPage() {
    var path = window.location.pathname.split("/").pop();
    return path === "" ? "index.html" : path;
  }

  var NAV_KEY = {
    "index.html": "nav.home", "customers.html": "nav.customers", "merchants.html": "nav.merchants",
    "how-it-works.html": "nav.how", "about.html": "nav.about", "contact.html": "nav.contact"
  };

  window.stylekWhatsApp = function (msg) {
    if (!C.contact.whatsapp) return "#";
    var sep = C.contact.whatsapp.indexOf("?") > -1 ? "&" : "?";
    return C.contact.whatsapp + sep + "text=" + encodeURIComponent(msg || "Hello STYLEK");
  };

  /* ---------- الهيدر ---------- */
  function buildHeader() {
    var here = currentPage();
    var links = C.nav.map(function (item) {
      var key = NAV_KEY[item.href] || "";
      var active = item.href === here ? ' aria-current="page" class="nav__link is-active"' : ' class="nav__link"';
      return '<a href="' + item.href + '"' + active + ' data-i18n="' + key + '">' + item.label + "</a>";
    }).join("");

    return '' +
      '<a class="brand" href="index.html" aria-label="' + C.brand.name + ' home">' +
        '<span class="brand__mark" data-icon="layers"></span>' +
        '<span class="brand__text"><strong>' + C.brand.name + '</strong>' +
        '<small>' + C.brand.tagline + '</small></span>' +
      '</a>' +

      '<button class="nav__toggle" aria-label="Open menu" aria-expanded="false" data-nav-toggle>' +
        '<span class="ic" data-icon="menu"></span>' +
      '</button>' +

      '<nav class="nav" data-nav aria-label="Primary">' +
        '<div class="nav__links">' + links + '</div>' +
        '<div class="nav__tools">' +
          '<div class="langseg" role="group" aria-label="Language">' +
            '<span class="langseg__globe"><span class="ic" data-icon="globe"></span></span>' +
            '<button type="button" class="langseg__btn" data-set-lang="en">EN</button>' +
            '<button type="button" class="langseg__btn" data-set-lang="ar">ع</button>' +
          '</div>' +
          '<a class="btn btn--primary nav__cta" href="contact.html" data-i18n="nav.cta">Join as a Merchant</a>' +
        '</div>' +
      '</nav>';
  }

  /* ---------- أيقونات السوشيال الملوّنة ---------- */
  function socialLinks() {
    var s = C.social, items = [
      { k: "whatsapp", link: C.contact.whatsapp ? window.stylekWhatsApp("Hello STYLEK") : "", label: "WhatsApp" },
      { k: "instagram", link: s.instagram, label: "Instagram" },
      { k: "facebook", link: s.facebook, label: "Facebook" },
      { k: "tiktok", link: s.tiktok, label: "TikTok" },
      { k: "twitter", link: s.twitter, label: "X (Twitter)" }
    ];
    return items.map(function (i) {
      if (i.link) {
        return '<a href="' + i.link + '" class="social" target="_blank" rel="noopener" aria-label="' + i.label +
               '"><span data-social="' + i.k + '"></span></a>';
      }
      return '<span class="social social--soon" title="' + i.label + ' — coming soon" aria-label="' + i.label +
             ' (coming soon)"><span data-social="' + i.k + '"></span></span>';
    }).join("");
  }

  /* ---------- الفوتر ---------- */
  function buildFooter() {
    var year = new Date().getFullYear();
    return '' +
      '<div class="container footer__grid">' +
        '<div class="footer__brand">' +
          '<a class="brand brand--footer" href="index.html">' +
            '<span class="brand__mark" data-icon="layers"></span>' +
            '<span class="brand__text"><strong>' + C.brand.name + '</strong>' +
            '<small>' + C.brand.tagline + '</small></span>' +
          '</a>' +
          '<p class="footer__desc" data-i18n="footer.desc">A Libyan digital platform bringing stores, customers, and delivery into one easy, reliable experience.</p>' +
          '<p class="footer__follow" data-i18n="common.followUs">Follow us</p>' +
          '<div class="footer__social">' + socialLinks() + '</div>' +
        '</div>' +

        '<nav class="footer__col" aria-label="Pages">' +
          '<h3 data-i18n="footer.platform">Platform</h3>' +
          '<a href="index.html" data-i18n="nav.home">Home</a>' +
          '<a href="customers.html" data-i18n="nav.customers">For Customers</a>' +
          '<a href="merchants.html" data-i18n="nav.merchants">For Merchants</a>' +
          '<a href="how-it-works.html" data-i18n="nav.how">How it Works</a>' +
          '<a href="about.html" data-i18n="nav.about">About Us</a>' +
        '</nav>' +

        '<nav class="footer__col" aria-label="Company">' +
          '<h3 data-i18n="footer.company">Company</h3>' +
          '<a href="contact.html" data-i18n="nav.contact">Contact</a>' +
          '<a href="privacy-policy.html" data-i18n="footer.privacy">Privacy Policy</a>' +
          '<a href="terms.html" data-i18n="footer.terms">Terms &amp; Conditions</a>' +
          '<a href="mailto:' + C.contact.email + '">' + C.contact.email + '</a>' +
        '</nav>' +

        '<div class="footer__col">' +
          '<h3 data-i18n="footer.getapp">Get the app</h3>' +
          '<p class="footer__soon" data-i18n="footer.soon">Coming soon to stores</p>' +
          storeBadge("apple", "footer.appstore", "App Store", C.app.appStore) +
          storeBadge("play", "footer.googleplay", "Google Play", C.app.googlePlay) +
        '</div>' +
      '</div>' +

      '<div class="footer__bar container">' +
        '<span>© ' + year + " " + C.brand.name + '. <span data-i18n="footer.rights">All rights reserved.</span></span>' +
        '<span class="footer__links">' +
          '<a href="privacy-policy.html" data-i18n="footer.privacy">Privacy Policy</a>' +
          '<a href="terms.html" data-i18n="footer.terms">Terms &amp; Conditions</a>' +
        '</span>' +
      '</div>';
  }

  function storeBadge(icon, labelKey, labelText, href) {
    var soon = !href;
    var tag = soon ? "span" : "a";
    var attrs = soon ? ' class="store-badge store-badge--soon" aria-disabled="true"'
                     : ' class="store-badge" href="' + href + '" target="_blank" rel="noopener"';
    var topKey = soon ? "footer.soonOn" : "footer.getOn";
    var topTxt = soon ? "Soon on" : "Get it on";
    return '<' + tag + attrs + '>' +
             '<span class="ic" data-icon="' + icon + '"></span>' +
             '<span class="store-badge__txt"><small data-i18n="' + topKey + '">' + topTxt + '</small>' +
             '<strong data-i18n="' + labelKey + '">' + labelText + '</strong></span>' +
           '</' + tag + '>';
  }

  window.stylekMountChrome = function () {
    var h = document.querySelector("[data-stylek-header]");
    var f = document.querySelector("[data-stylek-footer]");
    if (h) h.innerHTML = buildHeader();
    if (f) f.innerHTML = buildFooter();
  };
})();
