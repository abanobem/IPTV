const CONFIG = {
  brandName: "Abanob IPTV",
  whatsappNumber: "201099870550", // الصيغة الدولية للرقم
  displayPhone: "01099870550",    // الرقم الظاهر في الفوتر
  darkLogoIds: ["lava-tv", "mh-iptv", "mega-tv"],

  servers: [
    {
      id: "lava-tv",
      name: "LAVA TV",
      logoUrl: "./logos/servers/lava.png",
      color: "from-orange-500 to-red-600",
      tag: "الأكثر مبيعاً",
      description: "ثبات عالي وجودة 4K مع تحديثات يومية للقنوات والمكتبة.",
      packages: [
        { name: "شهر", egp: 150, usd: 5 },
        { name: "3 شهور", egp: 200, usd: 7 },
        { name: "6 شهور", egp: 300, usd: 10 },
        { name: "سنة", egp: 500, usd: 15 }
      ]
    },
    {
      id: "nova-iptv",
      name: "Nova IPTV",
      logoUrl: "./logos/servers/nova.png",
      color: "from-blue-500 to-indigo-600",
      tag: "جودة 4K",
      description: "مناسب للمباريات المباشرة والأفلام والمسلسلات المترجمة.",
      packages: [
        { name: "شهر", egp: 150, usd: 5 },
        { name: "3 شهور", egp: 200, usd: 7 },
        { name: "6 شهور", egp: 300, usd: 10 },
        { name: "سنة", egp: 500, usd: 15 }
      ]
    },
    {
      id: "x-iptv",
      name: "X IPTV",
      logoUrl: "./logos/servers/X.png",
      color: "from-slate-600 to-zinc-800",
      tag: "سريع وخفيف",
      description: "يعمل بكفاءة عالية على مختلف سرعات الإنترنت.",
      packages: [
        { name: "شهر", egp: 150, usd: 5 },
        { name: "3 شهور", egp: 200, usd: 7 },
        { name: "6 شهور", egp: 300, usd: 10 },
        { name: "سنة", egp: 500, usd: 15 }
      ]
    },
    {
      id: "mega-tv",
      name: "Mega TV",
      logoUrl: "./logos/servers/mega.png",
      color: "from-purple-500 to-pink-600",
      tag: "مكتبة ضخمة",
      description: "تنوع كبير في القنوات الرياضية والترفيهية العالمية.",
      packages: [
        { name: "شهر", egp: 150, usd: 5 },
        { name: "3 شهور", egp: 200, usd: 7 },
        { name: "6 شهور", egp: 300, usd: 10 },
        { name: "سنة", egp: 500, usd: 15 }
      ]
    },
    {
      id: "maven-tv",
      name: "Maven TV",
      logoUrl: "./logos/servers/maven.png",
      color: "from-amber-500 to-yellow-600",
      tag: "ثبات ممتاز",
      description: "سيرفر مستقر للقنوات المشفرة والعروض الحصرية.",
      packages: [
        { name: "شهر", egp: 150, usd: 5 },
        { name: "3 شهور", egp: 200, usd: 7 },
        { name: "6 شهور", egp: 300, usd: 10 },
        { name: "سنة", egp: 500, usd: 15 }
      ]
    },
    {
      id: "marvel",
      name: "Marvel",
      logoUrl: "./logos/servers/marvel.png",
      color: "from-red-600 to-rose-700",
      tag: "بدون تقطيع",
      description: "مصمم لعشاق الرياضة والأفلام بجودات متعددة.",
      packages: [
        { name: "شهر", egp: 150, usd: 5 },
        { name: "3 شهور", egp: 200, usd: 7 },
        { name: "6 شهور", egp: 300, usd: 10 },
        { name: "سنة", egp: 500, usd: 15 }
      ]
    },
    {
      id: "ninga",
      name: "Ninga",
      logoUrl: "./logos/servers/ninja.png",
      color: "from-emerald-500 to-teal-700",
      tag: "اقتصادي",
      description: "أداء قوي وسرعة في التنقل بين القنوات.",
      packages: [
        { name: "شهر", egp: 150, usd: 5 },
        { name: "3 شهور", egp: 200, usd: 7 },
        { name: "6 شهور", egp: 300, usd: 10 },
        { name: "سنة", egp: 500, usd: 15 }
      ]
    },
    {
      id: "wink",
      name: "Wink",
      logoUrl: "./logos/servers/wink.png",
      color: "from-cyan-500 to-blue-600",
      tag: "عائلي",
      description: "واجهة مريحة وتنوع رائع لقنوات الأطفال والترفيه.",
      packages: [
        { name: "شهر", egp: 150, usd: 5 },
        { name: "3 شهور", egp: 200, usd: 7 },
        { name: "6 شهور", egp: 300, usd: 10 },
        { name: "سنة", egp: 500, usd: 15 }
      ]
    },
    {
      id: "spider-tv",
      name: "Spider TV",
      logoUrl: "./logos/servers/spider.png",
      color: "from-red-500 to-slate-800",
      tag: "مشهور",
      description: "يدعم معظم الأجهزة والشاشات السمارت بكل سهولة.",
      packages: [
        { name: "شهر", egp: 150, usd: 5 },
        { name: "3 شهور", egp: 200, usd: 7 },
        { name: "6 شهور", egp: 300, usd: 10 },
        { name: "سنة", egp: 500, usd: 15 }
      ]
    },
    {
      id: "mh-iptv",
      name: "MH IPTV",
      logoUrl: "./logos/servers/mh.png",
      color: "from-indigo-500 to-violet-700",
      tag: "احترافي",
      description: "سيرفر متكامل بأحدث الأفلام والمسلسلات العربية والأجنبية.",
      packages: [
        { name: "شهر", egp: 150, usd: 5 },
        { name: "3 شهور", egp: 200, usd: 7 },
        { name: "6 شهور", egp: 300, usd: 10 },
        { name: "سنة", egp: 500, usd: 15 }
      ]
    }
  ],

  apps: [
    { id: "ibo", name: "IBO Player", logoUrl: "./logos/apps/ibo.png", color: "from-blue-600 to-cyan-500", duration: "سنة / مدى الحياة", egp: 200, usd: 6, description: "أشهر وأسرع مشغل للشاشات السمارت." },
    { id: "bob", name: "Bob Player", logoUrl: "./logos/apps/bob.png", color: "from-purple-600 to-indigo-500", duration: "سنة", egp: 180, usd: 5, description: "واجهة سلسة ودعم ممتاز للقوائم الضخمة." },
    { id: "smartone", name: "SmartOne IPTV", logoUrl: "./logos/apps/smartone.png", color: "from-emerald-600 to-teal-500", duration: "سنة / مدى الحياة", egp: 250, usd: 8, description: "مناسب لشاشات LG وSamsung وAndroid TV." },
    { id: "flix", name: "Flix IPTV", logoUrl: "./logos/apps/flix.png", color: "from-red-600 to-orange-500", duration: "مدى الحياة", egp: 300, usd: 9, description: "تفعيل مرة واحدة مع أداء مستقر." },
    { id: "set", name: "Set IPTV", logoUrl: "./logos/apps/set.png", color: "from-slate-600 to-slate-800", duration: "مدى الحياة", egp: 300, usd: 9, description: "سهل الاستخدام ومتوافق مع معظم الأجهزة." }
  ],

  offers: [
    { title: "سيرفر سنوي + تفعيل تطبيق سمارت", posterUrl: "./posters/offers/offer-1.png", badge: "وفر 20%", oldEgp: 700, newEgp: 550, oldUsd: 22, newUsd: 17, desc: "اختر أي سيرفر لمدة سنة مع تفعيل تطبيق للشاشة السمارت." },
    { title: "عرض السنتين VIP", posterUrl: "./posters/offers/offer-2.png", badge: "الأكثر توفيراً", oldEgp: 1000, newEgp: 850, oldUsd: 30, newUsd: 25, desc: "اشتراك لمدة سنتين كاملتين بخصم خاص ودعم فني مستمر." },
    { title: "عرض العائلة (جهازين)", posterUrl: "./posters/offers/offer-3.png", badge: "خصم عائلي", oldEgp: 1000, newEgp: 800, oldUsd: 30, newUsd: 24, desc: "اشتراك سنوي لجهازين في نفس الوقت بسعر مخفض." }
  ]
};