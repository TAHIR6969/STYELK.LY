/* ============================================================
   STYLEK — i18n (locales: EN / AR)
   ------------------------------------------------------------
   كل نصوص الموقع بلغتين في مكان واحد.
   • العنصر يحمل  data-i18n="key"      → يُستبدل نصه
   • data-i18n-html="key"               → يُستبدل HTML الداخلي
   • data-i18n-ph="key"                 → placeholder
   • data-i18n-aria="key"               → aria-label
   • body[data-page="home"]             → يحدّد عنوان/وصف الصفحة لكل لغة
   لإضافة/تعديل نص: غيّره هنا فقط في en و ar.
   ============================================================ */

window.STYLEK_STRINGS = {
  en: {
    /* عام: الهيدر/الفوتر/أزرار */
    common: {
      langName: "العربية",            // ما يظهر على زر التبديل (اللغة الأخرى)
      coming: "Coming soon",
      open: "Open"
    },
    nav: {
      home: "Home", customers: "Customers", merchants: "Merchants",
      how: "How it Works", about: "About", contact: "Contact",
      cta: "Join as a Merchant"
    },
    footer: {
      desc: "A Libyan digital platform bringing stores, customers, and delivery into one easy, reliable experience.",
      platform: "Platform", company: "Company", getapp: "Get the app",
      privacy: "Privacy Policy", terms: "Terms & Conditions",
      soon: "Coming soon to stores", soonOn: "Soon on", getOn: "Get it on",
      appstore: "App Store", googleplay: "Google Play",
      rights: "All rights reserved.", made: "Made in Libya"
    },
    btn: {
      exploreCust: "Explore for customers", seeHow: "See how it works",
      seeFull: "See the full journey", forCustomers: "For customers",
      forMerchants: "For merchants", joinMerchant: "Join as a merchant",
      requestJoin: "Request to join", howWorks: "How it works",
      startNow: "Start now", contact: "Contact us", ourVision: "Our vision",
      seeOrder: "See how to order", browseCats: "Browse categories",
      systemWorks: "How the system works", getNotified: "Get notified at launch",
      ownStore: "Own a store?", forMerchants2: "For merchants",
      sendMsg: "Send message"
    },
    /* الفئات (مشتركة) */
    cat: {
      clothes: "Clothes & Looks", clothes_s: "Everyday & occasion",
      perfumes: "Perfumes & Care", perfumes_s: "Fragrance & skincare",
      makeup: "Perfumes & Makeup", makeup_s: "Fragrance & beauty",
      skincare: "Skincare", skincare_s: "Care essentials",
      electronics: "Electronics", electronics_s: "Devices & accessories",
      shoes: "Shoes & Bags", shoes_s: "Footwear & carry",
      accessories: "Accessories", accessories_s: "Finishing touches",
      home: "Home", home_s: "Appliances & living",
      homeapp: "Home Appliances", homeapp_s: "For your space",
      gifts: "Gifts", gifts_s: "Curated picks",
      giftsmore: "Gifts & More", giftsmore_s: "Curated picks",
      more: "More soon", more_s: "Growing every week"
    },

    /* الصفحة الرئيسية */
    home: {
      eyebrow: "Libyan Digital Marketplace",
      h1a: "All of Libya's stores,", h1b: "in one app.",
      lead: "STYLEK connects stores, customers, and delivery in one organized experience — discover local stores, order simply, and follow every step until it reaches your door.",
      s1n: "2", s1l: "Cities at launch — Tripoli & Zuwara",
      s2n: "1", s2l: "App for stores, orders & delivery",
      s3n: "100%", s3l: "Built for the Libyan market",
      mockPreview: "App preview", mockSearch: "Search for a store…",
      mockActive: "Active order", mockActiveSub: "On the way to you…",
      mockProc: "Processing", mockDelivered: "Delivered", mockRated: "Rated 5 / 5",
      shop1: "Elegance Store", shop1s: "Clothes & Looks",
      shop2: "Perfume House", shop2s: "Perfumes & Care",
      shop3: "Tech Point", shop3s: "Electronics",
      i1t: "Curated local stores", i1p: "Selected Libyan stores, organized so customers find what they want quickly.",
      i2t: "A clear order journey", i2p: "From browsing to delivery in simple, transparent steps.",
      i3t: "Partnered delivery", i3p: "Reliable delivery partners connect every store to your door.",
      i4t: "Made for Libya", i4p: "Designed around how people shop and trade in the Libyan market.",
      whyEyebrow: "Why STYLEK", whyTitle: "One platform that links everyone",
      whySub: "We connect the customer, the store, and delivery in a simpler, more professional way — all inside the STYLEK app.",
      w1t: "For the customer", w1p: "Browse multiple stores in one app, and order from more than one store in a single order — without the back and forth.",
      w2t: "For the store", w2p: "Show your products on a professional platform and reach more customers across different areas.",
      w3t: "For delivery", w3p: "A clear link from the store to the recipient, with order tracking and instant status updates.",
      howEyebrow: "How it works", howTitle: "A clear path from first tap to delivery",
      howSub: "Simple steps that keep the customer and the store on the same page.",
      st1t: "Open the app", st1p: "Create your account in about a minute.",
      st2t: "Choose products", st2p: "Browse stores and add items to your cart.",
      st3t: "Send the order", st3p: "Confirm and add your delivery details.",
      st4t: "Receive it", st4p: "Track each status until it arrives.",
      custBadge: "Customers", custTitle: "Shop from your favorite stores in one place",
      custP: "Discover diverse products, order easily, and track your order from preparation to your door.",
      custL1: "Multiple stores, one order", custL2: "Clear, step-by-step tracking", custL3: "Trusted local stores",
      merchBadge: "Merchants", merchTitle: "Your store deserves to be seen more",
      merchP: "Showcase your products on a professional platform and receive orders smoothly from one organized place.",
      merchL1: "A store page inside the app", merchL2: "Easy order management", merchL3: "Reach new customers daily",
      whereEyebrow: "Where we are", whereTitle: "Starting local, built to grow",
      b1n: "Tripoli & Zuwara", b1l: "Launch cities, with gradual expansion across Libya",
      b2n: "Free", b2l: "Merchant onboarding — terms agreed after review",
      b3n: "7 statuses", b3l: "Every order is tracked from review to delivered",
      catEyebrow: "Categories", catTitle: "A diverse world of products, in one platform",
      catSub: "From clothes and perfumes to accessories and electronics — one experience gathers your choices.",
      trustEyebrow: "Built on trust", trustTitle: "Clarity for everyone in the order",
      t1t: "Reliable by design", t1p: "Information security and order reliability are the foundation of the STYLEK experience.",
      t2t: "Transparent tracking", t2p: "The customer always knows where the order is — without repeated inquiries.",
      t3t: "Local partnerships", t3p: "We work with delivery partners in your city to keep handovers safe and smooth.",
      faqEyebrow: "FAQ", faqTitle: "Questions, answered",
      q1: "Is STYLEK available now?", a1: "The platform is launching soon. You can already explore how it works, and merchants can request to join today.",
      q2: "Can I order from more than one store at once?", a2: "Yes — STYLEK is built so you can add products from multiple stores into a single order.",
      q3: "Which cities are covered?", a3: "We are starting in Tripoli and Zuwara, with gradual expansion to more Libyan cities.",
      q4: "How do I join as a store owner?", a4: "Send a request from the Contact page or via WhatsApp, and our team will review it and get back to you.",
      ctaTitle: "Ready to bring your store online?",
      ctaP: "Join STYLEK and showcase your products in a more professional digital way — built for Libya."
    },

    /* العملاء */
    cust: {
      eyebrow: "For customers", h1a: "Shop your favorite stores,", h1b: "in one app.",
      lead: "Discover diverse products, order easily, and follow your order from preparation to the moment it reaches you.",
      s1n: "Many", s1l: "Stores in one place", s2n: "1", s2l: "Order, multiple stores", s3n: "7", s3l: "Tracked order statuses",
      mockTitle: "My Orders",
      m1t: "Elegance Store", m1s: "Preparing your items", m1tag: "Step 2",
      m2t: "On the way", m2s: "Courier en route", m2tag: "Step 4",
      m3t: "Delivered", m3s: "Rate your experience", m3tag: "Done",
      mLive: "Live tracking", mLiveS: "See each step in real time",
      whyEyebrow: "Why use STYLEK", whyTitle: "Shopping that's clear, comfortable, and organized",
      w1t: "More trust", w1p: "A complete shopping experience from trusted local stores, with diverse products you can rely on.",
      w2t: "Uncomplicated ordering", w2p: "Order from more than one store in the same order, and reach what you want without the hassle.",
      w3t: "Everything in one place", w3p: "One organized experience that gathers stores, products, and delivery together.",
      catEyebrow: "Categories", catTitle: "Discover diverse categories inside STYLEK",
      catSub: "From clothes and perfumes to accessories and electronics — one experience gathers your choices.",
      howEyebrow: "How to order", howTitle: "A simple journey from browsing to receiving",
      st1t: "Open the app", st1p: "Log in or create a new account.",
      st2t: "Choose products", st2p: "Browse and add items to your cart.",
      st3t: "Send order", st3p: "Confirm and add your address.",
      st4t: "Receive it", st4p: "Track the status to your door.",
      trackEyebrow: "Order tracking", trackTitle: "Know exactly where your order is",
      trackLead: "Each status helps you follow your order step by step — from preparation until it reaches you.",
      tr1: "Under review", tr2: "Processing", tr3: "Received from store", tr4: "On the way", tr5: "Delivered",
      dashTitle: "Order status", dashLive: "Live",
      d1: "Under review", d1t: "Done", d2: "Processing", d2t: "Done",
      d3: "Received from store", d3t: "Now", d4: "On the way", d4t: "Next", d5: "Delivered", d5t: "Soon",
      ctaTitle: "A new shopping experience starts with STYLEK",
      ctaP: "Discover multiple stores and order more easily from a single place. The app is coming soon to stores."
    },

    /* التجار */
    merch: {
      eyebrow: "For merchants", h1a: "Your store deserves", h1b: "a professional platform.",
      lead: "Join STYLEK and show your products to more customers, receiving orders smoothly from one organized place.",
      s1n: "Free", s1l: "To register your store", s2n: "2–3 days", s2l: "Typical setup time", s3n: "1", s3l: "Dashboard for everything",
      dashTitle: "Merchant dashboard", dashLive: "Active",
      k1: "Products listed", k2: "Orders today", k3: "Customers reached", k4: "Average rating",
      o1: "Order #1042", o1t: "Processing", o2: "Order #1041", o2t: "Delivered", o3: "Order #1040", o3t: "On the way",
      getEyebrow: "What your store gets", getTitle: "Clear tools to help your store grow",
      g1t: "In-app store page", g1p: "A professional store page inside the app with your product images and prices.",
      g2t: "Organized display", g2p: "Categorize your products clearly so customers find what they want quickly.",
      g3t: "Easy order management", g3p: "Receive and track orders from the moment they're sent until delivery — in one place.",
      g4t: "Photography support", g4p: "We provide photography guidelines and tools to help your store look professional.",
      g5t: "Reach new customers", g5p: "Expand to customers from different areas looking for what you sell.",
      g6t: "Smart dashboard", g6p: "Add products, adjust prices, and track performance with full control.",
      joinEyebrow: "How to join", joinTitle: "Simple and clear steps",
      j1t: "Submit a request", j1p: "Fill the form or message us on WhatsApp.",
      j2t: "Review & approval", j2p: "Our team reviews your request and contacts you.",
      j3t: "Store setup", j3p: "We help upload products and design your page.",
      j4t: "Start selling", j4p: "Your store goes live and starts receiving orders.",
      faqEyebrow: "Merchant FAQ", faqTitle: "Frequently asked by merchants",
      q1: "What types of stores can join?", a1: "Any local Libyan store selling clothes, accessories, perfumes, shoes, electronics, or care products.",
      q2: "Is there a fee to join?", a2: "Registration is free. The business mechanism and commissions are agreed upon after reviewing your request.",
      q3: "How long does setup take?", a3: "Usually 2–3 business days after you provide the required information and product photos.",
      q4: "How is delivery handled?", a4: "Through delivery companies partnered with STYLEK in your city.",
      ctaTitle: "Is your store ready for the next step?",
      ctaP: "Join STYLEK today and start your digital selling journey in Libya."
    },

    /* كيف يعمل */
    how: {
      eyebrow: "How STYLEK works", h1a: "From order to delivery,", h1b: "every step is clear.",
      lead: "STYLEK organizes the relationship between the customer, the store, and the delivery company within one easy, transparent order journey.",
      jEyebrow: "Order journey", jLinked: "Linked",
      jr1: "Customer", jr1t: "Orders", jr2: "Store", jr2t: "Prepares", jr3: "Delivery", jr3t: "Delivers",
      custEyebrow: "Customer journey", custTitle: "Six simple steps for the customer",
      c1t: "Opens the app", c1p: "Creates an account in about a minute.",
      c2t: "Browses products", c2p: "Explores available stores and products easily.",
      c3t: "Selects details", c3p: "Chooses size, color, and quantity, then adds to cart.",
      c4t: "Sends order", c4p: "Confirms and enters delivery details.",
      c5t: "Tracks status", c5p: "Follows the order moment by moment.",
      c6t: "Receives order", c6p: "Gets a confirmation and rates the experience.",
      storeEyebrow: "Store journey", storeTitle: "How the store handles each order",
      sj1t: "Receive order", sj1p: "Get an instant notification with all the details.",
      sj2t: "Confirm availability", sj2p: "Ensure the product is available and confirm with the client.",
      sj3t: "Prepare product", sj3p: "Package it professionally for handover.",
      sj4t: "Handover to delivery", sj4p: "Hand the order to the selected delivery company.",
      sj5t: "Order complete", sj5p: "The client receives it and sales are recorded automatically.",
      delEyebrow: "Delivery role", delTitle: "A safe handover, a clear arrival",
      dl1t: "Pick up from store", dl1p: "After the order is prepared, the courier stops by for a safe handover.",
      dl2t: "Deliver to customer", dl2p: "The courier arrives at the customer's address right after pickup.",
      dl3t: "Status update", dl3p: "The \"on the way\" status appears clearly to both customer and store.",
      stEyebrow: "Order statuses", stTitle: "Every status tells everyone exactly where the order is",
      x1: "Under review", x2: "Processing", x3: "Received", x4: "On the way", x5: "Delivered", x6: "Canceled", x7: "Returned", x8: "Rated",
      whyEyebrow: "Why it matters", whyTitle: "Order, not chaos — for everyone",
      wy1t: "Comfort for the store", wy1p: "Orders are organized by status and detail — every party knows their role from the start.",
      wy2t: "Trust for the customer", wy2p: "The customer clearly knows the order status without repeated inquiries.",
      wy3t: "Better management", wy3p: "Every process starts clearly and ends clearly — no confusion at any stage.",
      ctaTitle: "One clear journey for customers, stores, and delivery",
      ctaP: "Every party knows their role. Join STYLEK or reach out to learn more."
    },

    /* من نحن */
    about: {
      eyebrow: "Who we are", h1a: "Building a shopping experience", h1b: "closer to people.",
      lead: "A Libyan digital marketplace that brings stores and customers into a single, organized, reliable experience — turning scattered shopping trips into one clear system.",
      mapTitle: "STYLEK", mapTag: "Libya", mTripoli: "Tripoli", mZuwara: "Zuwara", mMore: "More cities",
      mLaunch: "Launch", mExpand: "Expanding",
      introEyebrow: "More than an app", introTitle: "STYLEK is a platform to connect local stores with customers",
      introSub: "In a more applied, professional way — helping transform the purchasing experience from scattered trips into a clear system.",
      whyEyebrow: "Why we started", whyTitle: "Three problems worth solving",
      p1t: "Customers want ease", p1p: "Shoppers used to scroll through scattered store pages without a clear service — they need one place for everything.",
      p2t: "Orders need a system", p2p: "From ordering to delivery, everyone needed a clear, transparent system that reduces errors and saves time.",
      p3t: "Stores need visibility", p3p: "Local stores deserve to reach more customers in a professional, simple, uncomplicated way.",
      visionT: "Our vision", visionP: "For STYLEK to become a leading digital platform for stores and to make digital shopping easier inside Libya and beyond.",
      missionT: "Our mission", missionP: "We empower merchants to sell digitally and provide an easy, reliable shopping experience for Libyan customers.",
      valEyebrow: "Our values", valTitle: "What guides how we build",
      v1t: "Professionalism", v1p: "An experience customers and stores trust — practical and clean.",
      v2t: "Simplicity", v2p: "Shopping that's easy for customers and intuitive for stores to manage.",
      v3t: "Trust", v3p: "Information security and order reliability are the foundation of a safe experience.",
      v4t: "Supporting local stores", v4p: "Helping stores reach Libyan customers in a more digital way.",
      v5t: "Continuous development", v5p: "We evolve the platform around the needs of the Libyan market.",
      v6t: "Made in Libya", v6p: "Tailored to how people shop and trade locally.",
      ctaTitle: "STYLEK brings stores and customers into one experience",
      ctaP: "Discover a better way — join as a merchant, or reach out to learn more."
    },

    /* تواصل */
    contact: {
      eyebrow: "Contact us", title: "We'd love to hear from you",
      sub: "Whether you're a store owner who wants to join, or a customer with a question — send us a message and our team will get back to you.",
      chEmail: "Email", chEmailS: "For requests and inquiries",
      chWa: "WhatsApp", chWaS: "Fastest way to reach us", chWaVal: "Coming soon",
      chCov: "Coverage", chCovS: "Where we operate", chCovVal: "Tripoli & Zuwara",
      formEyebrow: "Send a message", formTitle: "Tell us what you need",
      formHintA: "Choose your request type, then fill in your details. Fields marked", formHintB: "are required.",
      ch1t: "Join as a merchant", ch1s: "Register your store",
      ch2t: "Customer inquiry", ch2s: "Ask about ordering",
      ch3t: "Partnership", ch3s: "Delivery or business",
      lName: "Full name", phName: "Your full name",
      lPhone: "Phone number",
      lCity: "City", phCity: "e.g. Tripoli",
      lStore: "Store / Business name", phStore: "Optional — for merchants",
      lMsg: "Message", phMsg: "Tell us a bit about your store or your question…",
      send: "Send message",
      disclaimer: "This form is front-end only for now. Connect it to a form service (e.g. Netlify Forms) or WhatsApp to start receiving messages — see the README.",
      waText: "Message us on WhatsApp",
      errReq: "Please add your name and phone number.",
      okMsg: "Thanks! Your message is ready to send. Connect a form service to receive it."
    },

    /* قانوني */
    legal: {
      tag: "Legal", updated: "Last updated:", addDate: "[Add date]", toc: "On this page",
      contactLine1: "For any questions, contact us at", contactLine2: "or through the", contactPage: "Contact page",
      privTitle: "Privacy Policy", privSub: "How STYLEK collects, uses, and protects your information.",
      termsTitle: "Terms & Conditions", termsSub: "The rules for using the STYLEK platform and services."
    }
  },

  /* ============================ العربية ============================ */
  ar: {
    common: {
      langName: "English",
      coming: "قريبًا",
      open: "مفتوح"
    },
    nav: {
      home: "الرئيسية", customers: "العملاء", merchants: "التجار",
      how: "كيف يعمل", about: "من نحن", contact: "تواصل معنا",
      cta: "انضم كتاجر"
    },
    footer: {
      desc: "منصة ليبية رقمية تجمع المتاجر والعملاء والتوصيل في تجربة واحدة سهلة وموثوقة.",
      platform: "المنصة", company: "الشركة", getapp: "حمّل التطبيق",
      privacy: "سياسة الخصوصية", terms: "الشروط والأحكام",
      soon: "قريبًا على المتاجر", soonOn: "قريبًا على", getOn: "متوفر على",
      appstore: "App Store", googleplay: "Google Play",
      rights: "جميع الحقوق محفوظة.", made: "صُنع في ليبيا"
    },
    btn: {
      exploreCust: "استكشف للعملاء", seeHow: "شاهد كيف يعمل",
      seeFull: "الرحلة الكاملة", forCustomers: "للعملاء",
      forMerchants: "للتجار", joinMerchant: "انضم كتاجر",
      requestJoin: "اطلب الانضمام", howWorks: "كيف يعمل",
      startNow: "ابدأ الآن", contact: "تواصل معنا", ourVision: "رؤيتنا",
      seeOrder: "طريقة الطلب", browseCats: "تصفّح الفئات",
      systemWorks: "كيف يعمل النظام", getNotified: "أبلغني عند الإطلاق",
      ownStore: "تملك متجرًا؟", forMerchants2: "للتجار",
      sendMsg: "إرسال الرسالة"
    },
    cat: {
      clothes: "ملابس وإطلالات", clothes_s: "يومي ومناسبات",
      perfumes: "عطور وعناية", perfumes_s: "عطور وعناية بالبشرة",
      makeup: "عطور ومكياج", makeup_s: "عطور وجمال",
      skincare: "العناية بالبشرة", skincare_s: "أساسيات العناية",
      electronics: "إلكترونيات", electronics_s: "أجهزة وملحقات",
      shoes: "أحذية وحقائب", shoes_s: "أحذية وحمل",
      accessories: "إكسسوارات", accessories_s: "لمسات أخيرة",
      home: "المنزل", home_s: "أجهزة ومعيشة",
      homeapp: "أجهزة منزلية", homeapp_s: "لمساحتك",
      gifts: "هدايا", gifts_s: "اختيارات مميزة",
      giftsmore: "هدايا والمزيد", giftsmore_s: "اختيارات مميزة",
      more: "المزيد قريبًا", more_s: "يتوسّع كل أسبوع"
    },

    home: {
      eyebrow: "منصة ليبية رقمية",
      h1a: "كل متاجر ليبيا،", h1b: "في تطبيق واحد.",
      lead: "ستايلك تربط المتاجر والعملاء والتوصيل في تجربة واحدة منظمة — اكتشف المتاجر المحلية، اطلب بسهولة، وتابع كل خطوة حتى تصل إلى بابك.",
      s1n: "٢", s1l: "مدينتا الإطلاق — طرابلس وزوارة",
      s2n: "١", s2l: "تطبيق واحد للمتاجر والطلبات والتوصيل",
      s3n: "١٠٠٪", s3l: "مصمّم للسوق الليبي",
      mockPreview: "معاينة التطبيق", mockSearch: "ابحث عن متجر…",
      mockActive: "طلب نشط", mockActiveSub: "في الطريق إليك…",
      mockProc: "قيد التجهيز", mockDelivered: "تم التوصيل", mockRated: "تقييم ٥ / ٥",
      shop1: "متجر الأناقة", shop1s: "ملابس وإطلالات",
      shop2: "بيت العطور", shop2s: "عطور وعناية",
      shop3: "تك بوينت", shop3s: "إلكترونيات",
      i1t: "متاجر محلية مختارة", i1p: "متاجر ليبية منتقاة ومنظّمة ليجد العميل ما يريده بسرعة.",
      i2t: "رحلة طلب واضحة", i2p: "من التصفّح حتى التوصيل بخطوات بسيطة وشفافة.",
      i3t: "توصيل بالشراكة", i3p: "شركاء توصيل موثوقون يربطون كل متجر بباب منزلك.",
      i4t: "صُمّم لليبيا", i4p: "مبني على طريقة تسوّق وتجارة الناس في السوق الليبي.",
      whyEyebrow: "لماذا ستايلك", whyTitle: "منصة واحدة تربط الجميع",
      whySub: "نربط العميل والمتجر والتوصيل بطريقة أبسط وأكثر احترافية — كل ذلك داخل تطبيق ستايلك.",
      w1t: "للعميل", w1p: "تصفّح عدة متاجر في تطبيق واحد، واطلب من أكثر من متجر في طلب واحد — دون عناء.",
      w2t: "للمتجر", w2p: "اعرض منتجاتك على منصة احترافية وصِل إلى عملاء أكثر في مناطق مختلفة.",
      w3t: "للتوصيل", w3p: "رابط واضح من المتجر إلى المستلم، مع تتبّع للطلب وتحديثات فورية للحالة.",
      howEyebrow: "كيف يعمل", howTitle: "مسار واضح من أول لمسة حتى التوصيل",
      howSub: "خطوات بسيطة تُبقي العميل والمتجر على تفاهم واحد.",
      st1t: "افتح التطبيق", st1p: "أنشئ حسابك في نحو دقيقة.",
      st2t: "اختر المنتجات", st2p: "تصفّح المتاجر وأضف العناصر إلى السلة.",
      st3t: "أرسل الطلب", st3p: "أكّد وأضف تفاصيل التوصيل.",
      st4t: "استلم طلبك", st4p: "تابع كل حالة حتى يصل.",
      custBadge: "العملاء", custTitle: "تسوّق من متاجرك المفضّلة في مكان واحد",
      custP: "اكتشف منتجات متنوّعة، اطلب بسهولة، وتابع طلبك من التجهيز حتى بابك.",
      custL1: "عدة متاجر، طلب واحد", custL2: "تتبّع واضح خطوة بخطوة", custL3: "متاجر محلية موثوقة",
      merchBadge: "التجار", merchTitle: "متجرك يستحق أن يُرى أكثر",
      merchP: "اعرض منتجاتك على منصة احترافية واستقبل الطلبات بسلاسة من مكان واحد منظّم.",
      merchL1: "صفحة متجر داخل التطبيق", merchL2: "إدارة سهلة للطلبات", merchL3: "وصول لعملاء جدد يوميًا",
      whereEyebrow: "أين نحن", whereTitle: "نبدأ محليًا، ومبنيون للنمو",
      b1n: "طرابلس وزوارة", b1l: "مدينتا الإطلاق، مع توسّع تدريجي في ليبيا",
      b2n: "مجانًا", b2l: "تسجيل التجار — تُتفق الشروط بعد المراجعة",
      b3n: "٧ حالات", b3l: "كل طلب يُتتبّع من المراجعة حتى التوصيل",
      catEyebrow: "الفئات", catTitle: "عالم متنوّع من المنتجات، في منصة واحدة",
      catSub: "من الملابس والعطور إلى الإكسسوارات والإلكترونيات — تجربة واحدة تجمع اختياراتك.",
      trustEyebrow: "مبني على الثقة", trustTitle: "وضوح للجميع في الطلب",
      t1t: "موثوق بالتصميم", t1p: "أمن المعلومات وموثوقية الطلب هما أساس تجربة ستايلك.",
      t2t: "تتبّع شفّاف", t2p: "العميل يعرف دائمًا أين طلبه — دون استفسارات متكرّرة.",
      t3t: "شراكات محلية", t3p: "نعمل مع شركاء توصيل في مدينتك لتسليم آمن وسلس.",
      faqEyebrow: "الأسئلة الشائعة", faqTitle: "أسئلة وأجوبة",
      q1: "هل ستايلك متاح الآن؟", a1: "المنصة في طور الإطلاق قريبًا. يمكنك الآن استكشاف طريقة العمل، ويمكن للتجار طلب الانضمام اليوم.",
      q2: "هل يمكنني الطلب من أكثر من متجر معًا؟", a2: "نعم — صُمّم ستايلك لتضيف منتجات من عدة متاجر في طلب واحد.",
      q3: "ما المدن المغطّاة؟", a3: "نبدأ في طرابلس وزوارة، مع توسّع تدريجي لمزيد من المدن الليبية.",
      q4: "كيف أنضم كصاحب متجر؟", a4: "أرسل طلبًا من صفحة التواصل أو عبر واتساب، وسيراجعه فريقنا ويعود إليك.",
      ctaTitle: "جاهز لنقل متجرك إلى الإنترنت؟",
      ctaP: "انضم إلى ستايلك واعرض منتجاتك بطريقة رقمية أكثر احترافية — مصممة لليبيا."
    },

    cust: {
      eyebrow: "للعملاء", h1a: "تسوّق من متاجرك المفضّلة،", h1b: "في تطبيق واحد.",
      lead: "اكتشف منتجات متنوّعة، اطلب بسهولة، وتابع طلبك من التجهيز حتى لحظة وصوله إليك.",
      s1n: "متاجر كثيرة", s1l: "في مكان واحد", s2n: "١", s2l: "طلب واحد، عدة متاجر", s3n: "٧", s3l: "حالات طلب متتبّعة",
      mockTitle: "طلباتي",
      m1t: "متجر الأناقة", m1s: "يجهّز عناصرك", m1tag: "خطوة ٢",
      m2t: "في الطريق", m2s: "المندوب في الطريق", m2tag: "خطوة ٤",
      m3t: "تم التوصيل", m3s: "قيّم تجربتك", m3tag: "تم",
      mLive: "تتبّع مباشر", mLiveS: "شاهد كل خطوة لحظيًا",
      whyEyebrow: "لماذا ستايلك", whyTitle: "تسوّق واضح ومريح ومنظّم",
      w1t: "ثقة أكبر", w1p: "تجربة تسوّق متكاملة من متاجر محلية موثوقة، بمنتجات متنوّعة يمكنك الاعتماد عليها.",
      w2t: "طلب بلا تعقيد", w2p: "اطلب من أكثر من متجر في الطلب نفسه، وصِل إلى ما تريد دون عناء.",
      w3t: "كل شيء في مكان واحد", w3p: "تجربة واحدة منظّمة تجمع المتاجر والمنتجات والتوصيل معًا.",
      catEyebrow: "الفئات", catTitle: "اكتشف فئات متنوّعة داخل ستايلك",
      catSub: "من الملابس والعطور إلى الإكسسوارات والإلكترونيات — تجربة واحدة تجمع اختياراتك.",
      howEyebrow: "طريقة الطلب", howTitle: "رحلة بسيطة من التصفّح حتى الاستلام",
      st1t: "افتح التطبيق", st1p: "سجّل الدخول أو أنشئ حسابًا جديدًا.",
      st2t: "اختر المنتجات", st2p: "تصفّح وأضف العناصر إلى سلتك.",
      st3t: "أرسل الطلب", st3p: "أكّد وأضف عنوانك.",
      st4t: "استلم طلبك", st4p: "تابع الحالة حتى بابك.",
      trackEyebrow: "تتبّع الطلب", trackTitle: "اعرف أين طلبك بالضبط",
      trackLead: "كل حالة تساعدك على متابعة طلبك خطوة بخطوة — من التجهيز حتى وصوله إليك.",
      tr1: "قيد المراجعة", tr2: "قيد التجهيز", tr3: "تم الاستلام من المتجر", tr4: "في الطريق", tr5: "تم التوصيل",
      dashTitle: "حالة الطلب", dashLive: "مباشر",
      d1: "قيد المراجعة", d1t: "تم", d2: "قيد التجهيز", d2t: "تم",
      d3: "تم الاستلام من المتجر", d3t: "الآن", d4: "في الطريق", d4t: "التالي", d5: "تم التوصيل", d5t: "قريبًا",
      ctaTitle: "تجربة تسوّق جديدة تبدأ مع ستايلك",
      ctaP: "اكتشف متاجر متعدّدة واطلب بسهولة أكبر من مكان واحد. التطبيق قريبًا على المتاجر."
    },

    merch: {
      eyebrow: "للتجار", h1a: "متجرك يستحق", h1b: "منصة احترافية.",
      lead: "انضم إلى ستايلك واعرض منتجاتك لعملاء أكثر، مع استقبال الطلبات بسلاسة من مكان واحد منظّم.",
      s1n: "مجانًا", s1l: "لتسجيل متجرك", s2n: "٢–٣ أيام", s2l: "مدة الإعداد المعتادة", s3n: "١", s3l: "لوحة تحكّم لكل شيء",
      dashTitle: "لوحة التاجر", dashLive: "نشط",
      k1: "منتج معروض", k2: "طلب اليوم", k3: "عميل تم الوصول إليه", k4: "متوسّط التقييم",
      o1: "طلب #١٠٤٢", o1t: "قيد التجهيز", o2: "طلب #١٠٤١", o2t: "تم التوصيل", o3: "طلب #١٠٤٠", o3t: "في الطريق",
      getEyebrow: "ماذا يحصل متجرك", getTitle: "أدوات واضحة تساعد متجرك على النمو",
      g1t: "صفحة متجر داخل التطبيق", g1p: "صفحة متجر احترافية داخل التطبيق بصور منتجاتك وأسعارها.",
      g2t: "عرض منظّم", g2p: "صنّف منتجاتك بوضوح ليجد العملاء ما يريدونه بسرعة.",
      g3t: "إدارة سهلة للطلبات", g3p: "استقبل وتابع الطلبات من لحظة إرسالها حتى التوصيل — في مكان واحد.",
      g4t: "دعم التصوير", g4p: "نوفّر إرشادات وأدوات تصوير تساعد متجرك على الظهور باحترافية.",
      g5t: "وصول لعملاء جدد", g5p: "توسّع إلى عملاء من مناطق مختلفة يبحثون عمّا تبيعه.",
      g6t: "لوحة تحكّم ذكية", g6p: "أضف المنتجات، عدّل الأسعار، وتابع الأداء بتحكّم كامل.",
      joinEyebrow: "كيف تنضم", joinTitle: "خطوات بسيطة وواضحة",
      j1t: "أرسل طلبًا", j1p: "املأ النموذج أو راسلنا على واتساب.",
      j2t: "المراجعة والموافقة", j2p: "يراجع فريقنا طلبك ويتواصل معك.",
      j3t: "إعداد المتجر", j3p: "نساعدك في رفع المنتجات وتصميم صفحتك.",
      j4t: "ابدأ البيع", j4p: "يُفعّل متجرك ويبدأ باستقبال الطلبات.",
      faqEyebrow: "أسئلة التجار", faqTitle: "الأكثر سؤالًا من التجار",
      q1: "ما أنواع المتاجر التي يمكنها الانضمام؟", a1: "أي متجر ليبي محلي يبيع ملابس أو إكسسوارات أو عطور أو أحذية أو إلكترونيات أو منتجات عناية.",
      q2: "هل هناك رسوم للانضمام؟", a2: "التسجيل مجاني. تُتفق آلية العمل والعمولات بعد مراجعة طلبك.",
      q3: "كم يستغرق الإعداد؟", a3: "عادةً ٢–٣ أيام عمل بعد توفير المعلومات وصور المنتجات المطلوبة.",
      q4: "كيف يتم التوصيل؟", a4: "عبر شركات توصيل شريكة لستايلك في مدينتك.",
      ctaTitle: "هل متجرك جاهز للخطوة التالية؟",
      ctaP: "انضم إلى ستايلك اليوم وابدأ رحلة بيعك الرقمي في ليبيا."
    },

    how: {
      eyebrow: "كيف يعمل ستايلك", h1a: "من الطلب حتى التوصيل،", h1b: "كل خطوة واضحة.",
      lead: "ستايلك ينظّم العلاقة بين العميل والمتجر وشركة التوصيل ضمن رحلة طلب واحدة سهلة وشفّافة.",
      jEyebrow: "رحلة الطلب", jLinked: "مترابطة",
      jr1: "العميل", jr1t: "يطلب", jr2: "المتجر", jr2t: "يجهّز", jr3: "التوصيل", jr3t: "يوصّل",
      custEyebrow: "رحلة العميل", custTitle: "ست خطوات بسيطة للعميل",
      c1t: "يفتح التطبيق", c1p: "ينشئ حسابًا في نحو دقيقة.",
      c2t: "يتصفّح المنتجات", c2p: "يستكشف المتاجر والمنتجات المتاحة بسهولة.",
      c3t: "يحدّد التفاصيل", c3p: "يختار المقاس واللون والكمية ثم يضيف للسلة.",
      c4t: "يرسل الطلب", c4p: "يؤكّد ويدخل تفاصيل التوصيل.",
      c5t: "يتابع الحالة", c5p: "يتابع الطلب لحظة بلحظة.",
      c6t: "يستلم الطلب", c6p: "يحصل على تأكيد ويقيّم التجربة.",
      storeEyebrow: "رحلة المتجر", storeTitle: "كيف يتعامل المتجر مع كل طلب",
      sj1t: "استقبال الطلب", sj1p: "يصله إشعار فوري بكل التفاصيل.",
      sj2t: "تأكيد التوفّر", sj2p: "يتأكّد من توفّر المنتج ويؤكّد مع العميل.",
      sj3t: "تجهيز المنتج", sj3p: "يغلّفه باحترافية للتسليم.",
      sj4t: "التسليم للتوصيل", sj4p: "يسلّم الطلب لشركة التوصيل المختارة.",
      sj5t: "اكتمال الطلب", sj5p: "يستلمه العميل وتُسجّل المبيعات تلقائيًا.",
      delEyebrow: "دور التوصيل", delTitle: "تسليم آمن، ووصول واضح",
      dl1t: "الاستلام من المتجر", dl1p: "بعد تجهيز الطلب، يمرّ المندوب لتسليم آمن.",
      dl2t: "التوصيل للعميل", dl2p: "يصل المندوب إلى عنوان العميل مباشرة بعد الاستلام.",
      dl3t: "تحديث الحالة", dl3p: "تظهر حالة \"في الطريق\" بوضوح للعميل والمتجر معًا.",
      stEyebrow: "حالات الطلب", stTitle: "كل حالة تخبر الجميع أين الطلب بالضبط",
      x1: "قيد المراجعة", x2: "قيد التجهيز", x3: "تم الاستلام", x4: "في الطريق", x5: "تم التوصيل", x6: "ملغى", x7: "مُرتجع", x8: "مُقيّم",
      whyEyebrow: "لماذا يهم", whyTitle: "تنظيم لا فوضى — للجميع",
      wy1t: "راحة للمتجر", wy1p: "الطلبات منظّمة حسب الحالة والتفاصيل — كل طرف يعرف دوره من البداية.",
      wy2t: "ثقة للعميل", wy2p: "يعرف العميل حالة طلبه بوضوح دون استفسارات متكرّرة.",
      wy3t: "إدارة أفضل", wy3p: "كل عملية تبدأ بوضوح وتنتهي بوضوح — دون التباس في أي مرحلة.",
      ctaTitle: "رحلة واحدة واضحة للعملاء والمتاجر والتوصيل",
      ctaP: "كل طرف يعرف دوره. انضم إلى ستايلك أو تواصل لمعرفة المزيد."
    },

    about: {
      eyebrow: "من نحن", h1a: "نبني تجربة تسوّق", h1b: "أقرب إلى الناس.",
      lead: "منصة ليبية رقمية تجمع المتاجر والعملاء في تجربة واحدة منظّمة وموثوقة — تحوّل رحلات التسوّق المبعثرة إلى نظام واحد واضح.",
      mapTitle: "ستايلك", mapTag: "ليبيا", mTripoli: "طرابلس", mZuwara: "زوارة", mMore: "مدن أخرى",
      mLaunch: "إطلاق", mExpand: "توسّع",
      introEyebrow: "أكثر من تطبيق", introTitle: "ستايلك منصة تربط المتاجر المحلية بالعملاء",
      introSub: "بطريقة أكثر تطبيقية واحترافية — تساعد على تحويل تجربة الشراء من رحلات مبعثرة إلى نظام واضح.",
      whyEyebrow: "لماذا بدأنا", whyTitle: "ثلاث مشكلات تستحق الحل",
      p1t: "العملاء يريدون السهولة", p1p: "اعتاد المتسوّقون التنقّل بين صفحات متاجر مبعثرة دون خدمة واضحة — يحتاجون مكانًا واحدًا لكل شيء.",
      p2t: "الطلبات تحتاج نظامًا", p2p: "من الطلب حتى التوصيل، احتاج الجميع نظامًا واضحًا وشفّافًا يقلّل الأخطاء ويوفّر الوقت.",
      p3t: "المتاجر تحتاج ظهورًا", p3p: "تستحق المتاجر المحلية الوصول إلى عملاء أكثر بطريقة احترافية وبسيطة وغير معقّدة.",
      visionT: "رؤيتنا", visionP: "أن يصبح ستايلك منصة رقمية رائدة للمتاجر، وأن يجعل التسوّق الرقمي أسهل داخل ليبيا وخارجها.",
      missionT: "مهمّتنا", missionP: "نمكّن التجار من البيع رقميًا، ونوفّر تجربة تسوّق سهلة وموثوقة للعملاء الليبيين.",
      valEyebrow: "قيمنا", valTitle: "ما يوجّه طريقة بنائنا",
      v1t: "الاحترافية", v1p: "تجربة يثق بها العملاء والمتاجر — عملية ونظيفة.",
      v2t: "البساطة", v2p: "تسوّق سهل للعملاء وبديهي للمتاجر في الإدارة.",
      v3t: "الثقة", v3p: "أمن المعلومات وموثوقية الطلب أساس تجربة آمنة.",
      v4t: "دعم المتاجر المحلية", v4p: "مساعدة المتاجر على الوصول إلى العملاء الليبيين بطريقة أكثر رقمية.",
      v5t: "تطوير مستمر", v5p: "نطوّر المنصة حول احتياجات السوق الليبي.",
      v6t: "صُنع في ليبيا", v6p: "مصمّمة على طريقة تسوّق وتجارة الناس محليًا.",
      ctaTitle: "ستايلك يجمع المتاجر والعملاء في تجربة واحدة",
      ctaP: "اكتشف طريقة أفضل — انضم كتاجر، أو تواصل لمعرفة المزيد."
    },

    contact: {
      eyebrow: "تواصل معنا", title: "يسعدنا أن نسمع منك",
      sub: "سواء كنت صاحب متجر يريد الانضمام، أو عميلًا لديه سؤال — أرسل لنا رسالة وسيعود إليك فريقنا.",
      chEmail: "البريد الإلكتروني", chEmailS: "للطلبات والاستفسارات",
      chWa: "واتساب", chWaS: "أسرع طريقة للوصول إلينا", chWaVal: "قريبًا",
      chCov: "التغطية", chCovS: "أين نعمل", chCovVal: "طرابلس وزوارة",
      formEyebrow: "أرسل رسالة", formTitle: "أخبرنا بما تحتاجه",
      formHintA: "اختر نوع طلبك، ثم املأ بياناتك. الحقول المعلّمة بـ", formHintB: "مطلوبة.",
      ch1t: "انضم كتاجر", ch1s: "سجّل متجرك",
      ch2t: "استفسار عميل", ch2s: "اسأل عن الطلب",
      ch3t: "شراكة", ch3s: "توصيل أو أعمال",
      lName: "الاسم الكامل", phName: "اسمك الكامل",
      lPhone: "رقم الهاتف",
      lCity: "المدينة", phCity: "مثال: طرابلس",
      lStore: "اسم المتجر / النشاط", phStore: "اختياري — للتجار",
      lMsg: "الرسالة", phMsg: "أخبرنا قليلًا عن متجرك أو سؤالك…",
      send: "إرسال الرسالة",
      disclaimer: "هذا النموذج واجهة فقط حاليًا. اربطه بخدمة نماذج (مثل Netlify Forms) أو بواتساب لبدء استقبال الرسائل — راجع ملف README.",
      waText: "راسلنا على واتساب",
      errReq: "من فضلك أضف اسمك ورقم هاتفك.",
      okMsg: "شكرًا! رسالتك جاهزة للإرسال. اربط خدمة نماذج لاستقبالها."
    },

    legal: {
      tag: "قانوني", updated: "آخر تحديث:", addDate: "[أضف التاريخ]", toc: "في هذه الصفحة",
      contactLine1: "لأي أسئلة، تواصل معنا على", contactLine2: "أو عبر", contactPage: "صفحة التواصل",
      privTitle: "سياسة الخصوصية", privSub: "كيف يجمع ستايلك معلوماتك ويستخدمها ويحميها.",
      termsTitle: "الشروط والأحكام", termsSub: "قواعد استخدام منصة وخدمات ستايلك."
    }
  }
};

/* عناوين/أوصاف الصفحات لكل لغة (SEO ديناميكي عند التبديل) */
window.STYLEK_META = {
  home: {
    en: { t: "STYLEK — All of Libya's Stores in One App | Digital Marketplace", d: "STYLEK is a Libyan digital marketplace that brings stores, customers, and delivery into one easy, organized app." },
    ar: { t: "ستايلك — كل متاجر ليبيا في تطبيق واحد | منصة تسوّق رقمية", d: "ستايلك منصة ليبية رقمية تجمع المتاجر والعملاء والتوصيل في تطبيق واحد سهل ومنظّم." }
  },
  customers: {
    en: { t: "For Customers — Shop Many Stores in One Order | STYLEK", d: "Browse local Libyan stores, order from several at once, and track every delivery." },
    ar: { t: "للعملاء — تسوّق من عدة متاجر في طلب واحد | ستايلك", d: "تصفّح المتاجر الليبية المحلية، اطلب من عدة متاجر معًا، وتتبّع كل توصيل." }
  },
  merchants: {
    en: { t: "For Merchants — Sell on a Professional Platform | STYLEK", d: "Get a store page inside the app, easy order management, and reach more customers in Libya. Free to join." },
    ar: { t: "للتجار — بِع على منصة احترافية | ستايلك", d: "احصل على صفحة متجر داخل التطبيق، وإدارة سهلة للطلبات، ووصول لعملاء أكثر في ليبيا. الانضمام مجاني." }
  },
  how: {
    en: { t: "How It Works — From Order to Delivery | STYLEK", d: "A clear order journey linking the customer, the store, and delivery — with tracked statuses end to end." },
    ar: { t: "كيف يعمل — من الطلب حتى التوصيل | ستايلك", d: "رحلة طلب واضحة تربط العميل والمتجر والتوصيل — مع حالات متتبّعة من البداية للنهاية." }
  },
  about: {
    en: { t: "About STYLEK — A Libyan Digital Marketplace", d: "Connecting local Libyan stores with customers in a more organized, professional way." },
    ar: { t: "من نحن — ستايلك منصة ليبية رقمية", d: "نربط المتاجر الليبية المحلية بالعملاء بطريقة أكثر تنظيمًا واحترافية." }
  },
  contact: {
    en: { t: "Contact STYLEK — Join, Ask, or Partner With Us", d: "One simple form and direct channels to reach the STYLEK team." },
    ar: { t: "تواصل مع ستايلك — انضم أو اسأل أو شاركنا", d: "نموذج واحد بسيط وقنوات مباشرة للوصول إلى فريق ستايلك." }
  },
  privacy: {
    en: { t: "Privacy Policy | STYLEK", d: "What information STYLEK collects, how we use it, and your choices." },
    ar: { t: "سياسة الخصوصية | ستايلك", d: "ما المعلومات التي يجمعها ستايلك، وكيف نستخدمها، وخياراتك." }
  },
  terms: {
    en: { t: "Terms & Conditions | STYLEK", d: "The rules for customers, merchants, orders, delivery, and payments on STYLEK." },
    ar: { t: "الشروط والأحكام | ستايلك", d: "قواعد العملاء والتجار والطلبات والتوصيل والمدفوعات في ستايلك." }
  }
};

/* ============ المنطق ============ */
(function () {
  var KEY = "stylek_lang";

  function get(dict, path) {
    return path.split(".").reduce(function (o, k) { return (o && o[k] != null) ? o[k] : null; }, dict);
  }

  function stored() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function save(lang) {
    try { localStorage.setItem(KEY, lang); } catch (e) {}
  }

  function urlLang() {
    try { var p = new URLSearchParams(location.search).get("lang"); return (p === "ar" || p === "en") ? p : null; }
    catch (e) { return null; }
  }

  window.stylekCurrentLang = function () {
    var u = urlLang();
    if (u) return u;
    var s = stored();
    if (s === "ar" || s === "en") return s;
    // افتراضي: حسب لغة المتصفح، وإلا الإنجليزية
    return (navigator.language || "").toLowerCase().indexOf("ar") === 0 ? "ar" : "en";
  };

  /* تمرير اللغة المختارة إلى روابط الصفحات الداخلية
     حتى تبقى محفوظة حتى لو فُتح الموقع محليًا (file://) */
  function decorateLinks(lang) {
    document.querySelectorAll("a[href]").forEach(function (a) {
      var href = a.getAttribute("href");
      if (!href || /^(https?:|mailto:|tel:|#)/i.test(href)) return;
      var hashAt = href.indexOf("#");
      var hash = hashAt > -1 ? href.slice(hashAt) : "";
      var base = href.split("#")[0].split("?")[0];
      if (base !== "" && !/\.html$/.test(base)) return; // روابط الصفحات فقط
      a.setAttribute("href", base + "?lang=" + lang + hash);
    });
  }

  window.stylekApplyLang = function (lang) {
    var dict = window.STYLEK_STRINGS[lang] || window.STYLEK_STRINGS.en;
    var html = document.documentElement;
    html.lang = lang;
    html.dir = (lang === "ar") ? "rtl" : "ltr";

    // النصوص
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var v = get(dict, el.getAttribute("data-i18n"));
      if (v != null) el.textContent = v;
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var v = get(dict, el.getAttribute("data-i18n-html"));
      if (v != null) el.innerHTML = v;
    });
    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
      var v = get(dict, el.getAttribute("data-i18n-ph"));
      if (v != null) el.setAttribute("placeholder", v);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var v = get(dict, el.getAttribute("data-i18n-aria"));
      if (v != null) el.setAttribute("aria-label", v);
    });

    // SEO: العنوان والوصف حسب الصفحة
    var page = document.body.getAttribute("data-page");
    if (page && window.STYLEK_META[page]) {
      var m = window.STYLEK_META[page][lang];
      if (m) {
        document.title = m.t;
        var md = document.querySelector('meta[name="description"]');
        if (md) md.setAttribute("content", m.d);
      }
    }

    // تحديث زر التبديل (يعرض اللغة الأخرى)
    document.querySelectorAll("[data-lang-label]").forEach(function (el) {
      el.textContent = dict.common.langName;
    });
    // تمييز الزر النشِط في عنصر التبديل المجزّأ EN | ع
    document.querySelectorAll("[data-set-lang]").forEach(function (b) {
      b.classList.toggle("is-active", b.getAttribute("data-set-lang") === lang);
      b.setAttribute("aria-pressed", b.getAttribute("data-set-lang") === lang ? "true" : "false");
    });
    // تمرير اللغة إلى روابط التنقل (ثبات عبر الصفحات)
    decorateLinks(lang);

    save(lang);
    document.dispatchEvent(new CustomEvent("stylek:langchange", { detail: { lang: lang } }));
  };

  window.stylekToggleLang = function () {
    var next = (window.stylekCurrentLang() === "ar") ? "en" : "ar";
    window.stylekApplyLang(next);
  };
})();

/* ============ نصوص الصفحات القانونية (بنود كاملة EN/AR) ============ */
Object.assign(window.STYLEK_STRINGS.en.legal, {
  priv: {
    toc1: "1. Introduction", toc2: "2. Information we collect", toc3: "3. How we use information",
    toc4: "4. Sharing with stores & delivery", toc5: "5. Data security", toc6: "6. Your choices & rights", toc7: "7. Contact us",
    s1h: "1. Introduction",
    s1p: "This Privacy Policy explains how STYLEK (\"we\", \"us\", or \"the platform\") handles information when you use our digital marketplace and delivery services. By using STYLEK, you agree to the practices described here. This is an initial template that should be reviewed and adjusted to your final legal and operational requirements before launch.",
    s2h: "2. Information we collect", s2intro: "To provide an organized ordering and delivery experience, we may collect:",
    s2l1: "Account details such as your name, phone number, and city.",
    s2l2: "Delivery information such as your address and order notes.",
    s2l3: "Order details such as the products you select and order status.",
    s2l4: "Device and usage information to keep the app secure and improve performance.",
    s2l5: "Messages you send us through the contact form or other channels.",
    s3h: "3. How we use information", s3intro: "We use the information we collect to:",
    s3l1: "Create and manage your account.",
    s3l2: "Process orders and connect them with the relevant store and delivery partner.",
    s3l3: "Show clear order statuses from review to delivery.",
    s3l4: "Provide support and respond to your inquiries.",
    s3l5: "Improve the platform and develop new features.",
    s4h: "4. Sharing with stores & delivery partners", s4intro: "Because STYLEK connects customers, stores, and delivery, some information is shared to complete your order:",
    s4l1: "Stores receive the order details needed to prepare your products.",
    s4l2: "Delivery partners receive the details needed to deliver to your address.",
    s4l3: "We do not sell your personal information to third parties.",
    s5h: "5. Data security",
    s5p: "We apply reasonable technical and organizational measures to protect your information. Information security and order reliability are central to the STYLEK experience. However, no method of transmission or storage is completely secure, and we cannot guarantee absolute security.",
    s6h: "6. Your choices & rights",
    s6l1: "You can review and update your account information.",
    s6l2: "You can request deletion of your account, subject to applicable obligations.",
    s6l3: "You can contact us with any privacy questions or requests.",
    s7h: "7. Contact us"
  },
  terms: {
    toc1: "1. Acceptance of terms", toc2: "2. Accounts", toc3: "3. Orders & delivery", toc4: "4. Merchant responsibilities",
    toc5: "5. Payments", toc6: "6. Acceptable use", toc7: "7. Liability", toc8: "8. Changes to terms", toc9: "9. Contact us",
    s1h: "1. Acceptance of terms",
    s1p: "By using STYLEK, you agree to these Terms & Conditions. If you do not agree, please do not use the platform. This is an initial template and should be reviewed and finalized with appropriate legal guidance before launch.",
    s2h: "2. Accounts",
    s2l1: "You are responsible for the accuracy of the information you provide.",
    s2l2: "You are responsible for keeping your account credentials secure.",
    s2l3: "We may suspend accounts that violate these terms.",
    s3h: "3. Orders & delivery",
    s3l1: "STYLEK connects customers with stores and delivery partners to complete orders.",
    s3l2: "Order availability and prices are set by the stores.",
    s3l3: "Delivery times may vary based on the store, the delivery partner, and your location.",
    s3l4: "Order statuses are shown to help you follow your order from review to delivery.",
    s4h: "4. Merchant responsibilities",
    s4l1: "Provide accurate product information, images, and prices.",
    s4l2: "Prepare orders properly and hand them to delivery on time.",
    s4l3: "Comply with applicable local laws and regulations.",
    s5h: "5. Payments",
    s5p: "Payment methods and any applicable fees or commissions will be described within the app and agreed with merchants. This section should be updated to reflect your final payment and commission model before launch.",
    s6h: "6. Acceptable use",
    s6l1: "Do not misuse the platform or attempt to disrupt its services.",
    s6l2: "Do not submit false, misleading, or unlawful content.",
    s6l3: "Respect the rights of customers, stores, and delivery partners.",
    s7h: "7. Liability",
    s7p: "STYLEK acts as a platform connecting customers, stores, and delivery partners. To the extent permitted by law, our liability is limited, and responsibilities of stores and delivery partners remain with those parties. This section should be tailored to your final operating model and local law.",
    s8h: "8. Changes to terms",
    s8p: "We may update these terms from time to time. Continued use of STYLEK after changes means you accept the updated terms.",
    s9h: "9. Contact us"
  }
});

Object.assign(window.STYLEK_STRINGS.ar.legal, {
  priv: {
    toc1: "١. مقدمة", toc2: "٢. المعلومات التي نجمعها", toc3: "٣. كيف نستخدم المعلومات",
    toc4: "٤. المشاركة مع المتاجر والتوصيل", toc5: "٥. أمن البيانات", toc6: "٦. خياراتك وحقوقك", toc7: "٧. تواصل معنا",
    s1h: "١. مقدمة",
    s1p: "توضّح سياسة الخصوصية هذه كيف يتعامل ستايلك (\"نحن\" أو \"المنصة\") مع المعلومات عند استخدامك لمنصتنا الرقمية وخدمات التوصيل. باستخدامك ستايلك، فإنك توافق على الممارسات الموضّحة هنا. هذه صيغة مبدئية يجب مراجعتها وتعديلها وفق متطلباتك القانونية والتشغيلية النهائية قبل الإطلاق.",
    s2h: "٢. المعلومات التي نجمعها", s2intro: "لتقديم تجربة طلب وتوصيل منظّمة، قد نجمع:",
    s2l1: "بيانات الحساب مثل اسمك ورقم هاتفك ومدينتك.",
    s2l2: "معلومات التوصيل مثل عنوانك وملاحظات الطلب.",
    s2l3: "تفاصيل الطلب مثل المنتجات التي تختارها وحالة الطلب.",
    s2l4: "معلومات الجهاز والاستخدام للحفاظ على أمان التطبيق وتحسين الأداء.",
    s2l5: "الرسائل التي ترسلها إلينا عبر نموذج التواصل أو القنوات الأخرى.",
    s3h: "٣. كيف نستخدم المعلومات", s3intro: "نستخدم المعلومات التي نجمعها من أجل:",
    s3l1: "إنشاء حسابك وإدارته.",
    s3l2: "معالجة الطلبات وربطها بالمتجر وشريك التوصيل المعنيّ.",
    s3l3: "عرض حالات طلب واضحة من المراجعة حتى التوصيل.",
    s3l4: "تقديم الدعم والردّ على استفساراتك.",
    s3l5: "تحسين المنصة وتطوير ميزات جديدة.",
    s4h: "٤. المشاركة مع المتاجر وشركاء التوصيل", s4intro: "لأن ستايلك يربط العملاء والمتاجر والتوصيل، تُشارك بعض المعلومات لإتمام طلبك:",
    s4l1: "تستلم المتاجر تفاصيل الطلب اللازمة لتجهيز منتجاتك.",
    s4l2: "يستلم شركاء التوصيل التفاصيل اللازمة للتوصيل إلى عنوانك.",
    s4l3: "لا نبيع معلوماتك الشخصية لأطراف ثالثة.",
    s5h: "٥. أمن البيانات",
    s5p: "نطبّق تدابير تقنية وتنظيمية معقولة لحماية معلوماتك. أمن المعلومات وموثوقية الطلب جوهر تجربة ستايلك. ومع ذلك، لا توجد وسيلة نقل أو تخزين آمنة تمامًا، ولا يمكننا ضمان أمان مطلق.",
    s6h: "٦. خياراتك وحقوقك",
    s6l1: "يمكنك مراجعة معلومات حسابك وتحديثها.",
    s6l2: "يمكنك طلب حذف حسابك، وفقًا للالتزامات المعمول بها.",
    s6l3: "يمكنك التواصل معنا بأي أسئلة أو طلبات تتعلق بالخصوصية.",
    s7h: "٧. تواصل معنا"
  },
  terms: {
    toc1: "١. قبول الشروط", toc2: "٢. الحسابات", toc3: "٣. الطلبات والتوصيل", toc4: "٤. مسؤوليات التاجر",
    toc5: "٥. المدفوعات", toc6: "٦. الاستخدام المقبول", toc7: "٧. المسؤولية", toc8: "٨. تعديل الشروط", toc9: "٩. تواصل معنا",
    s1h: "١. قبول الشروط",
    s1p: "باستخدامك ستايلك، فإنك توافق على هذه الشروط والأحكام. إذا لم توافق، يُرجى عدم استخدام المنصة. هذه صيغة مبدئية ويجب مراجعتها واعتمادها بإرشاد قانوني مناسب قبل الإطلاق.",
    s2h: "٢. الحسابات",
    s2l1: "أنت مسؤول عن دقّة المعلومات التي تقدّمها.",
    s2l2: "أنت مسؤول عن الحفاظ على سرّية بيانات دخول حسابك.",
    s2l3: "يجوز لنا تعليق الحسابات التي تخالف هذه الشروط.",
    s3h: "٣. الطلبات والتوصيل",
    s3l1: "يربط ستايلك العملاء بالمتاجر وشركاء التوصيل لإتمام الطلبات.",
    s3l2: "تُحدَّد توفّر الطلبات وأسعارها من قِبل المتاجر.",
    s3l3: "قد تختلف أوقات التوصيل حسب المتجر وشريك التوصيل وموقعك.",
    s3l4: "تُعرض حالات الطلب لمساعدتك على متابعة طلبك من المراجعة حتى التوصيل.",
    s4h: "٤. مسؤوليات التاجر",
    s4l1: "تقديم معلومات وصور وأسعار دقيقة للمنتجات.",
    s4l2: "تجهيز الطلبات بشكل سليم وتسليمها للتوصيل في الوقت المناسب.",
    s4l3: "الالتزام بالقوانين واللوائح المحلية المعمول بها.",
    s5h: "٥. المدفوعات",
    s5p: "ستُوضّح طرق الدفع وأي رسوم أو عمولات داخل التطبيق ويُتفق عليها مع التجار. يجب تحديث هذا القسم ليعكس نموذج الدفع والعمولات النهائي قبل الإطلاق.",
    s6h: "٦. الاستخدام المقبول",
    s6l1: "عدم إساءة استخدام المنصة أو محاولة تعطيل خدماتها.",
    s6l2: "عدم تقديم محتوى كاذب أو مضلّل أو غير قانوني.",
    s6l3: "احترام حقوق العملاء والمتاجر وشركاء التوصيل.",
    s7h: "٧. المسؤولية",
    s7p: "يعمل ستايلك كمنصة تربط العملاء والمتاجر وشركاء التوصيل. وبالقدر الذي يسمح به القانون، تكون مسؤوليتنا محدودة، وتبقى مسؤوليات المتاجر وشركاء التوصيل على عاتق تلك الأطراف. يجب تكييف هذا القسم وفق نموذج تشغيلك النهائي والقانون المحلي.",
    s8h: "٨. تعديل الشروط",
    s8p: "قد نُحدّث هذه الشروط من وقت لآخر. استمرارك في استخدام ستايلك بعد التغييرات يعني قبولك للشروط المحدّثة.",
    s9h: "٩. تواصل معنا"
  }
});

/* ============ إضافات v2: هيرو/فئات/أسئلة/تواصل (EN/AR) ============ */
/* English additions */
Object.assign(window.STYLEK_STRINGS.en, { chip: {
  fashion: "Fashion", shoes: "Shoes", accessories: "Accessories",
  perfumes: "Perfumes", skincare: "Skincare", electronics: "Electronics",
  delivery: "Fast delivery", browse: "Browse stores"
}});
Object.assign(window.STYLEK_STRINGS.en.common, { followUs: "Follow us", backTop: "Back to top" });
Object.assign(window.STYLEK_STRINGS.en.home, {
  brand: "STYLEK", platform: "Digital Marketplace Platform",
  dl: "Download App", learn: "Learn More",
  dlNote: "Coming soon to App Store & Google Play",
  q5: "How will I pay for my order?",
  a5: "Payment methods are shown in the app and agreed with each store. Common local options will be supported at launch.",
  q6: "How long does delivery take?",
  a6: "It depends on the store and your city. Every order shows a clear status, so you always know where it is.",
  q7: "Is there customer support?",
  a7: "Yes. Reach our team through the contact page or WhatsApp for any order or account question.",
  q8: "Does the app work in Arabic?",
  a8: "Yes — STYLEK is fully bilingual (Arabic & English). Switch anytime from the top menu."
});
Object.assign(window.STYLEK_STRINGS.en.merch, {
  q5: "How do I receive payments?",
  a5: "Payouts and any commissions are agreed after your store is reviewed, and shown clearly in your dashboard.",
  q6: "Can I manage products myself?",
  a6: "Yes. From the dashboard you can add products, update prices, and track orders with full control.",
  q7: "Which cities can I sell in?",
  a7: "We start in Tripoli and Zuwara and expand gradually — your store grows with our coverage."
});
Object.assign(window.STYLEK_STRINGS.en.cust, {
  faqEyebrow: "Customer FAQ", faqTitle: "Everything you might ask",
  q1: "Do I need an account to order?",
  a1: "Yes — a quick account keeps your orders and addresses organized and lets you track every step.",
  q2: "Can I order from several stores together?",
  a2: "Yes. Add products from multiple stores into one order without starting over each time.",
  q3: "How do I track my order?",
  a3: "Each order moves through clear statuses, from review to delivered, so you always know where it is.",
  q4: "What if I need help?",
  a4: "Reach our team from the contact page or WhatsApp and we'll assist you quickly.",
  q5: "Which cities are available now?",
  a5: "We start in Tripoli and Zuwara, with more Libyan cities added gradually."
});
Object.assign(window.STYLEK_STRINGS.en.contact, {
  infoEyebrow: "Get in touch", infoTitle: "More than one way to reach us",
  i1t: "Email", i1s: "For requests & inquiries",
  i2t: "WhatsApp", i2s: "Fastest way to reach us", i2v: "Coming soon",
  i3t: "Working hours", i3s: "Sun – Thu, 9 AM – 6 PM",
  i4t: "Coverage", i4s: "Tripoli & Zuwara",
  hoursEyebrow: "Working hours", hoursTitle: "When we're available",
  hSun: "Sunday – Thursday", hSunV: "9:00 AM – 6:00 PM",
  hSat: "Saturday", hSatV: "10:00 AM – 4:00 PM",
  hFri: "Friday", hFriV: "Closed",
  hNote: "Times are local (Libya). Messages sent outside working hours are answered the next working day.",
  citiesEyebrow: "Coverage", citiesTitle: "Cities we're starting with",
  cTripoli: "Tripoli", cZuwara: "Zuwara", cSoon: "More cities soon",
  whyEyebrow: "Why reach out", whyTitle: "How we can help",
  why1t: "Join as a merchant", why1p: "List your store and start receiving organized orders.",
  why2t: "Customer help", why2p: "Questions about ordering, tracking, or your account.",
  why3t: "Partnerships", why3p: "Delivery companies and business collaborations.",
  cfaqEyebrow: "Contact FAQ", cfaqTitle: "Quick answers before you write",
  cq1: "How soon will you reply?", ca1: "We usually reply within one working day.",
  cq2: "Can I join as a merchant here?", ca2: "Yes — choose \"Join as a merchant\" below and fill the short form.",
  cq3: "Do you support Arabic?", ca3: "Yes, the whole site and our support are bilingual.",
  cq4: "Is registration free?", ca4: "Merchant registration is free; terms are agreed after review.",
  formPick: "Choose your request type — the form adjusts to match.",
  lProductType: "Product type", lInquiry: "Inquiry type", lPartnerType: "Partnership type",
  lCompany: "Company / Your name", phCompany: "Company or person name",
  pt1: "Clothes & fashion", pt2: "Shoes & bags", pt3: "Perfumes & beauty", pt4: "Skincare", pt5: "Electronics", pt6: "Other",
  iq1: "Ordering", iq2: "Tracking an order", iq3: "My account", iq4: "Other",
  pa1: "Delivery company", pa2: "Business partnership", pa3: "Other",
  selectPlaceholder: "Choose…"
});

/* Arabic additions */
Object.assign(window.STYLEK_STRINGS.ar, { chip: {
  fashion: "أزياء", shoes: "أحذية", accessories: "إكسسوارات",
  perfumes: "عطور", skincare: "العناية", electronics: "إلكترونيات",
  delivery: "توصيل سريع", browse: "تصفّح المتاجر"
}});
Object.assign(window.STYLEK_STRINGS.ar.common, { followUs: "تابعنا", backTop: "إلى الأعلى" });
Object.assign(window.STYLEK_STRINGS.ar.home, {
  brand: "STYLEK", platform: "منصّة التسوّق الرقمية",
  dl: "حمّل التطبيق", learn: "اعرف المزيد",
  dlNote: "قريبًا على App Store و Google Play",
  q5: "كيف سأدفع قيمة طلبي؟",
  a5: "تظهر طرق الدفع داخل التطبيق ويُتفق عليها مع كل متجر. ستتوفّر الخيارات المحلية الشائعة عند الإطلاق.",
  q6: "كم يستغرق التوصيل؟",
  a6: "يعتمد على المتجر ومدينتك. كل طلب يعرض حالة واضحة فتعرف دائمًا أين وصل.",
  q7: "هل يوجد دعم للعملاء؟",
  a7: "نعم. تواصل مع فريقنا عبر صفحة التواصل أو واتساب لأي سؤال عن طلب أو حساب.",
  q8: "هل يعمل التطبيق بالعربية؟",
  a8: "نعم — ستايلك ثنائي اللغة بالكامل (عربي وإنجليزي). بدّل في أي وقت من القائمة العلوية."
});
Object.assign(window.STYLEK_STRINGS.ar.merch, {
  q5: "كيف أستلم المدفوعات؟",
  a5: "تُتفق التحويلات وأي عمولات بعد مراجعة متجرك، وتظهر بوضوح في لوحة التحكّم.",
  q6: "هل يمكنني إدارة المنتجات بنفسي؟",
  a6: "نعم. من لوحة التحكّم تضيف المنتجات وتعدّل الأسعار وتتابع الطلبات بتحكّم كامل.",
  q7: "في أي مدن يمكنني البيع؟",
  a7: "نبدأ في طرابلس وزوارة ونتوسّع تدريجيًا — متجرك ينمو مع اتساع تغطيتنا."
});
Object.assign(window.STYLEK_STRINGS.ar.cust, {
  faqEyebrow: "أسئلة العملاء", faqTitle: "كل ما قد تسأل عنه",
  q1: "هل أحتاج حسابًا للطلب؟",
  a1: "نعم — حساب سريع يبقي طلباتك وعناوينك منظّمة ويتيح لك تتبّع كل خطوة.",
  q2: "هل يمكنني الطلب من عدة متاجر معًا؟",
  a2: "نعم. أضف منتجات من عدة متاجر في طلب واحد دون البدء من جديد كل مرة.",
  q3: "كيف أتتبّع طلبي؟",
  a3: "ينتقل كل طلب بين حالات واضحة من المراجعة حتى التوصيل، فتعرف دائمًا أين وصل.",
  q4: "ماذا لو احتجت مساعدة؟",
  a4: "تواصل مع فريقنا من صفحة التواصل أو واتساب وسنساعدك بسرعة.",
  q5: "ما المدن المتاحة الآن؟",
  a5: "نبدأ في طرابلس وزوارة، مع إضافة مزيد من المدن الليبية تدريجيًا."
});
Object.assign(window.STYLEK_STRINGS.ar.contact, {
  infoEyebrow: "تواصل معنا", infoTitle: "أكثر من طريقة للوصول إلينا",
  i1t: "البريد الإلكتروني", i1s: "للطلبات والاستفسارات",
  i2t: "واتساب", i2s: "أسرع طريقة للوصول إلينا", i2v: "قريبًا",
  i3t: "ساعات العمل", i3s: "الأحد – الخميس، ٩ ص – ٦ م",
  i4t: "التغطية", i4s: "طرابلس وزوارة",
  hoursEyebrow: "ساعات العمل", hoursTitle: "أوقات توفّرنا",
  hSun: "الأحد – الخميس", hSunV: "٩:٠٠ ص – ٦:٠٠ م",
  hSat: "السبت", hSatV: "١٠:٠٠ ص – ٤:٠٠ م",
  hFri: "الجمعة", hFriV: "مغلق",
  hNote: "الأوقات بتوقيت ليبيا المحلي. الرسائل خارج أوقات العمل يُرَد عليها في يوم العمل التالي.",
  citiesEyebrow: "التغطية", citiesTitle: "المدن التي نبدأ بها",
  cTripoli: "طرابلس", cZuwara: "زوارة", cSoon: "مدن أخرى قريبًا",
  whyEyebrow: "لماذا تتواصل", whyTitle: "كيف يمكننا مساعدتك",
  why1t: "انضم كتاجر", why1p: "أدرج متجرك وابدأ باستقبال طلبات منظّمة.",
  why2t: "مساعدة العملاء", why2p: "أسئلة حول الطلب أو التتبّع أو حسابك.",
  why3t: "الشراكات", why3p: "شركات التوصيل والتعاون التجاري.",
  cfaqEyebrow: "أسئلة التواصل", cfaqTitle: "إجابات سريعة قبل أن تكتب",
  cq1: "متى ستردّون؟", ca1: "نردّ عادةً خلال يوم عمل واحد.",
  cq2: "هل يمكنني الانضمام كتاجر من هنا؟", ca2: "نعم — اختر \"انضم كتاجر\" بالأسفل واملأ النموذج القصير.",
  cq3: "هل تدعمون العربية؟", ca3: "نعم، الموقع بالكامل ودعمنا ثنائيا اللغة.",
  cq4: "هل التسجيل مجاني؟", ca4: "تسجيل التجار مجاني؛ وتُتفق الشروط بعد المراجعة.",
  formPick: "اختر نوع طلبك — يتكيّف النموذج تلقائيًا.",
  lProductType: "نوع المنتجات", lInquiry: "نوع الاستفسار", lPartnerType: "نوع الشراكة",
  lCompany: "اسم الشركة / اسمك", phCompany: "اسم الشركة أو الشخص",
  pt1: "ملابس وأزياء", pt2: "أحذية وحقائب", pt3: "عطور وتجميل", pt4: "العناية بالبشرة", pt5: "إلكترونيات", pt6: "أخرى",
  iq1: "الطلب", iq2: "تتبّع طلب", iq3: "حسابي", iq4: "أخرى",
  pa1: "شركة توصيل", pa2: "شراكة تجارية", pa3: "أخرى",
  selectPlaceholder: "اختر…"
});
