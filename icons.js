/* ============================================================
   STYLEK — SVG Icon Set
   ------------------------------------------------------------
   أيقونات خطّية (stroke) بحجم 24×24 تأخذ لون النص (currentColor).
   الاستخدام في HTML:  <span class="ic" data-icon="store"></span>
   يقوم injectIcons() باستبدالها بعنصر <svg> الفعلي.
   ============================================================ */

window.STYLEK_ICONS = {
  /* تنقّل وواجهة */
  menu:       '<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>',
  close:      '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
  arrow:      '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
  chevron:    '<polyline points="6 9 12 15 18 9"/>',
  check:      '<polyline points="20 6 9 17 4 12"/>',
  search:     '<circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',

  /* مفاهيم المنصة */
  store:      '<path d="M3 9l1.5-5h15L21 9"/><path d="M4 9v10a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V9"/><path d="M9 20v-6h6v6"/>',
  cart:       '<circle cx="9" cy="21" r="1.6"/><circle cx="18" cy="21" r="1.6"/><path d="M3 4h2l2.2 12.4a1 1 0 0 0 1 .8h8.6a1 1 0 0 0 1-.8L21 8H6.2"/>',
  truck:      '<path d="M3 6h11v9H3z"/><path d="M14 9h4l3 3v3h-7z"/><circle cx="7" cy="18" r="1.8"/><circle cx="17.5" cy="18" r="1.8"/>',
  mobile:     '<rect x="6.5" y="2.5" width="11" height="19" rx="2.4"/><line x1="11" y1="18.5" x2="13" y2="18.5"/>',
  box:        '<path d="M21 8l-9-5-9 5 9 5 9-5z"/><path d="M3 8v8l9 5 9-5V8"/><line x1="12" y1="13" x2="12" y2="21"/>',
  layers:     '<polygon points="12 2 22 8.5 12 15 2 8.5 12 2"/><polyline points="2 15.5 12 22 22 15.5"/>',
  grid:       '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  bell:       '<path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>',
  camera:     '<path d="M3 8h3l1.5-2h9L18 8h3v11H3z"/><circle cx="12" cy="13" r="3.4"/>',
  chart:      '<line x1="4" y1="20" x2="20" y2="20"/><rect x="6" y="11" width="3" height="6"/><rect x="11" y="7" width="3" height="10"/><rect x="16" y="13" width="3" height="4"/>',
  pin:        '<path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  clock:      '<circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/>',
  tag:        '<path d="M20 13.4 13.4 20a2 2 0 0 1-2.8 0L4 13.4V4h9.4L20 10.6a2 2 0 0 1 0 2.8z"/><circle cx="9" cy="9" r="1.3"/>',
  user:       '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  handshake:  '<path d="M8 12l2.5 2.5a1.6 1.6 0 0 0 2.3 0L18 9l-3-3-3 2-3-2-4 4 3 3"/><path d="M14 14l2 2"/>',

  /* ثقة وقيم */
  shield:     '<path d="M12 3l8 3v6c0 5-3.4 8-8 9-4.6-1-8-4-8-9V6l8-3z"/><polyline points="9 12 11.5 14.5 16 9.5"/>',
  spark:      '<path d="M12 3v4M12 17v4M3 12h4M17 12h4"/><path d="M12 8.5a3.5 3.5 0 0 0 3.5 3.5A3.5 3.5 0 0 0 12 15.5 3.5 3.5 0 0 0 8.5 12 3.5 3.5 0 0 0 12 8.5z"/>',
  heart:      '<path d="M12 20s-7-4.4-7-9.5A3.8 3.8 0 0 1 12 7a3.8 3.8 0 0 1 7 3.5C19 15.6 12 20 12 20z"/>',
  growth:     '<polyline points="3 17 9 11 13 15 21 7"/><polyline points="16 7 21 7 21 12"/>',
  target:     '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1"/>',

  /* تواصل */
  mail:       '<rect x="3" y="5" width="18" height="14" rx="2"/><polyline points="4 7 12 13 20 7"/>',
  whatsapp:   '<path d="M20 12a8 8 0 0 1-11.8 7L4 20l1.1-4A8 8 0 1 1 20 12z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5.6 0 1-.5 1-1l-1.4-.9-1 .8a4 4 0 0 1-2.3-2.3l.8-1-.9-1.4c-.5 0-1 .4-1 1z"/>',
  instagram:  '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/>',
  facebook:   '<path d="M14 8h2V5h-2a3 3 0 0 0-3 3v2H9v3h2v6h3v-6h2.2l.8-3H14V8.5c0-.3.2-.5.5-.5z"/>',
  twitter:    '<path d="M4 4l7 9-7 7h2.5l5.5-5.5L16 20h4l-7.3-9.3L19.5 4H17l-5 5L8 4z"/>',
  tiktok:     '<path d="M14 4v9.5a3.5 3.5 0 1 1-3-3.46"/><path d="M14 4a4.5 4.5 0 0 0 4.5 4.5"/>',
  apple:      '<path d="M16 13c0-2 1.5-3 1.5-3a3.6 3.6 0 0 0-2.8-1.6c-1.2-.1-2.3.7-2.9.7-.6 0-1.6-.7-2.6-.7C7 8.5 5 10 5 13c0 2.8 2 6 3.6 6 .8 0 1.1-.5 2.4-.5s1.5.5 2.4.5C15 19 17 16 17 14"/><path d="M13 5.5A2.6 2.6 0 0 0 14.5 3 2.7 2.7 0 0 0 12.6 4 2.5 2.5 0 0 0 11.5 6 2.4 2.4 0 0 0 13 5.5z"/>',
  play:       '<polygon points="6 4 20 12 6 20 6 4"/>',
  globe:      '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.6 2.5 4 5.7 4 9s-1.4 6.5-4 9c-2.6-2.5-4-5.7-4-9s1.4-6.5 4-9z"/>',
  download:   '<path d="M12 3v12"/><polyline points="8 11 12 15 16 11"/><path d="M5 19h14"/>',
  headset:    '<path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="3" y="13" width="4" height="6" rx="1.5"/><rect x="17" y="13" width="4" height="6" rx="1.5"/><path d="M20 19a4 4 0 0 1-4 3h-3"/>',
  calendar:   '<rect x="3.5" y="5" width="17" height="16" rx="2.5"/><line x1="3.5" y1="10" x2="20.5" y2="10"/><line x1="8" y1="3" x2="8" y2="7"/><line x1="16" y1="3" x2="16" y2="7"/>',
  chat:       '<path d="M21 12a8 8 0 0 1-11.8 7L4 20l1.1-4A8 8 0 1 1 21 12z"/>',
  sliders:    '<line x1="4" y1="8" x2="20" y2="8"/><circle cx="9" cy="8" r="2.4"/><line x1="4" y1="16" x2="20" y2="16"/><circle cx="15" cy="16" r="2.4"/>',
  briefcase:  '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="3" y1="12" x2="21" y2="12"/>',
  phone:      '<path d="M5 4h4l2 5-3 2a11 11 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
  rocket:     '<path d="M5 15c-1 1-1 4-1 4s3 0 4-1l2-2-3-3z"/><path d="M14 4c3 0 6 3 6 6 0 4-6 8-6 8l-4-4s4-6 4-10z"/><circle cx="14.5" cy="9.5" r="1.5"/>'
};

/* يبني عنصر <svg> من اسم الأيقونة */
window.stylekIconSVG = function (name) {
  var inner = window.STYLEK_ICONS[name];
  if (!inner) return "";
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" ' +
         'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
         inner + '</svg>';
};

/* ============================================================
   أيقونات سوشيال ملوّنة (بألوان العلامات) — للفوتر وغيره
   الاستخدام:  <span class="ic" data-social="facebook"></span>
   ============================================================ */
window.STYLEK_SOCIAL = {
  facebook:  '<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="6" fill="#1877F2"/><path d="M15.3 12.8l.4-2.6h-2.5V8.5c0-.7.35-1.4 1.5-1.4h1.15V4.9s-1-.2-2-.2c-2.05 0-3.4 1.25-3.4 3.5v2H8.1v2.6h2.35V19h2.9v-6.2z" fill="#fff"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><defs><radialGradient id="ig" cx="30%" cy="105%" r="130%"><stop offset="0" stop-color="#FFD776"/><stop offset=".35" stop-color="#F3A14B"/><stop offset=".55" stop-color="#E14E64"/><stop offset=".8" stop-color="#C42B86"/><stop offset="1" stop-color="#6A3AB2"/></radialGradient></defs><rect width="24" height="24" rx="6" fill="url(#ig)"/><rect x="6" y="6" width="12" height="12" rx="4" fill="none" stroke="#fff" stroke-width="1.7"/><circle cx="12" cy="12" r="3.1" fill="none" stroke="#fff" stroke-width="1.7"/><circle cx="16.1" cy="7.9" r="1.05" fill="#fff"/></svg>',
  whatsapp:  '<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="6" fill="#25D366"/><path d="M12 5.6a6.3 6.3 0 0 0-5.4 9.5L5.8 18l3-.8A6.3 6.3 0 1 0 12 5.6z" fill="#fff"/><path d="M9.5 8.7c.15 0 .3 0 .43.32.14.35.5 1.2.54 1.3.05.1.08.2.01.33-.36.7-.74.67-.55 1 .55.92 1.1 1.22 1.96 1.65.22.1.35.09.48-.05.14-.16.56-.65.7-.87.15-.22.3-.18.5-.1.2.08 1.27.6 1.49.71.22.11.36.16.41.25.05.1.05.55-.13 1.07-.18.52-1.06 1-1.49 1.03-.43.04-.83.2-2.8-.58-2.37-.94-3.84-3.4-3.96-3.56-.11-.16-.93-1.24-.93-2.36s.59-1.67.8-1.9c.21-.23.46-.29.61-.29z" fill="#25D366"/></svg>',
  tiktok:    '<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="6" fill="#010101"/><path d="M15.8 7.4a3.6 3.6 0 0 1-1.05-2.05h-2.1v8.55a1.85 1.85 0 1 1-1.6-1.83v-2.1a3.95 3.95 0 1 0 3.7 3.94V9.9a5.6 5.6 0 0 0 3.05.9V8.7a3.5 3.5 0 0 1-2-1.3z" fill="#fff"/><path d="M15.5 7.1a3.6 3.6 0 0 1-1.05-2.05h-2.1v8.55A1.85 1.85 0 1 1 10.75 11.8V9.7a3.95 3.95 0 1 0 3.7 3.94V9.6a5.6 5.6 0 0 0 3.05.9V8.4a3.5 3.5 0 0 1-2-1.3z" fill="#25F4EE" opacity=".9"/><path d="M15.8 7.4a3.6 3.6 0 0 1-1.05-2.05h-2.1v8.55a1.85 1.85 0 1 1-1.6-1.83v-2.1a3.95 3.95 0 1 0 3.7 3.94V9.9a5.6 5.6 0 0 0 3.05.9V8.7a3.5 3.5 0 0 1-2-1.3z" fill="#fff" opacity=".92"/></svg>',
  twitter:   '<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="6" fill="#000"/><path d="M13.2 10.9 17.6 6h-1.4l-3.7 4.2L9.5 6H6l4.6 6.7L6 18h1.4l3.9-4.4 3.2 4.4H18l-4.8-7.1z" fill="#fff"/></svg>'
};

window.stylekSocialSVG = function (name) {
  return window.STYLEK_SOCIAL[name] || window.stylekIconSVG(name);
};

/* يستبدل كل <... data-icon="x"> و <... data-social="x"> بالأيقونة الفعلية */
window.injectIcons = function (root) {
  var r = root || document;
  r.querySelectorAll("[data-icon]").forEach(function (el) {
    el.innerHTML = window.stylekIconSVG(el.getAttribute("data-icon"));
  });
  r.querySelectorAll("[data-social]").forEach(function (el) {
    el.innerHTML = window.stylekSocialSVG(el.getAttribute("data-social"));
  });
};
