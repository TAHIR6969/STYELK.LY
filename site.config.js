/* ============================================================
   STYLEK — Site Configuration
   ------------------------------------------------------------
   عدّل كل الروابط والمعلومات من هنا فقط (مكان واحد).
   اترك القيمة كما هي (placeholder) حتى تتوفر الروابط الحقيقية.
   عند توفر رابط حقيقي: ضع الرابط الكامل، وسيتفعّل الزر تلقائيًا.
   ============================================================ */

window.STYLEK_CONFIG = {
  brand: {
    name: "STYLEK",
    tagline: "Digital Marketplace Platform",
    idea: "Libya's stores in one app",
    domain: "https://stylek.ly" // غيّره إلى دومينك الرسمي عند الربط
  },

  /* قنوات التواصل — استبدل القيم بين علامتي "" عند توفرها */
  contact: {
    email: "info@stylekstore.online",
    // مثال واتساب الصحيح: "https://wa.me/2189XXXXXXXX"
    whatsapp: "",            // اتركه فارغًا لإخفاء/تعطيل أزرار واتساب
    phoneDisplay: "+218 — — —" // الرقم كما يُعرض للزائر
  },

  /* روابط التواصل الاجتماعي — اتركها فارغة "" لتعطيل الأيقونة */
  social: {
    instagram: "", // مثال: "https://instagram.com/stylekly"
    facebook: "",
    twitter: "",
    tiktok: ""
  },

  /* روابط متاجر التطبيقات — اتركها فارغة "" حتى الإطلاق */
  app: {
    appStore: "",   // رابط App Store
    googlePlay: ""  // رابط Google Play
  },

  /* عناصر التنقّل الرئيسية (الترتيب من اليسار لليمين) */
  nav: [
    { label: "Home", href: "index.html" },
    { label: "Customers", href: "customers.html" },
    { label: "Merchants", href: "merchants.html" },
    { label: "How it Works", href: "how-it-works.html" },
    { label: "About", href: "about.html" },
    { label: "Contact", href: "contact.html" }
  ]
};
