export const BASE_URL = "https://www.visitbanjarmasin.id";

const LANG_MAP = {
  id: "id-ID",
  en: "en-US",
  ms: "ms-MY",
  zh: "zh-CN",
};

export function buildUrl(lang, path = "") {
  const cleanPath = path.startsWith("/") || path === "" ? path : `/${path}`;
  return lang === "id" ? `${BASE_URL}${cleanPath}` : `${BASE_URL}/${lang}${cleanPath}`;
}

export const HOME_FAQ_DATA = {
  id: [
    {
      q: "Jam berapa sebaiknya berangkat ke Pasar Terapung Lok Baintan?",
      a: "Waktu terbaik berangkat dari Dermaga Siring Menara Pandang adalah pukul 05:00–05:30 WITA menggunakan perahu kelotok. Perjalanan sungai memakan waktu 30–45 menit sehingga Anda tiba tepat saat puncak transaksi perahu jukung (05:45–07:30 WITA)."
    },
    {
      q: "Berapa tarif naik perahu kelotok wisata di Banjarmasin?",
      a: "Tarif kelotok reguler rute pendek di sekitar Siring dan Patung Bekantan berkisar Rp 10.000–Rp 15.000 per orang. Untuk ekspedisi ke Pulau Kembang sekitar Rp 35.000 per orang, sedangkan sewa carter kelotok pulang-pergi ke Pasar Terapung Lok Baintan berkisar Rp 300.000–Rp 450.000 per perahu (kapasitas 8–12 orang)."
    },
    {
      q: "Bagaimana cara naik transportasi umum dari Bandara Syamsudin Noor (BDJ) ke pusat kota?",
      a: "Anda dapat menggunakan bus BRT Trans Banjarbakula langsung dari halte Bandara Syamsudin Noor menuju Titik Nol Kilometer dan Siring Menara Pandang. Bus beroperasi pukul 05:00–19:00 WITA dengan tarif flat Rp 4.300 (pembayaran cashless via QRIS atau kartu uang elektronik)."
    },
    {
      q: "Apa saja kuliner khas Banjarmasin yang wajib dicoba?",
      a: "Kuliner ikonik Banjarmasin meliputi Soto Banjar berkuah rempah, Ketupat Kandangan dengan ikan haruan (gabus) panggang bersantan, Lontong Orari berbentuk segitiga, Masak Habang, serta kue tradisional seperti Bingka Kentang dan Wadai Banjar."
    }
  ],
  en: [
    {
      q: "What is the best time to visit Lok Baintan Floating Market in Banjarmasin?",
      a: "Depart from Siring Menara Pandang Pier between 05:00 and 05:30 WITA by traditional klotok boat. The 30–45 minute river cruise brings you to Lok Baintan right at peak trading hours (05:45–07:30 WITA)."
    },
    {
      q: "How much does a klotok river boat ride cost in Banjarmasin?",
      a: "Short regular klotok rides around Siring and the Proboscis Monkey Statue cost IDR 10,000–15,000 per person. Trips to Kembang Island are around IDR 35,000 per person, while a private round-trip charter to Lok Baintan Floating Market is IDR 300,000–450,000 per boat (8–12 passengers)."
    },
    {
      q: "How do I get from Syamsudin Noor International Airport (BDJ) to downtown Banjarmasin?",
      a: "Take the BRT Trans Banjarbakula bus directly from the airport stop to Zero Kilometer and Siring Menara Pandang. It operates daily from 05:00 to 19:00 WITA for a flat subsidized fare of IDR 4,300 (cashless via QRIS or Indonesian e-money cards)."
    },
    {
      q: "What traditional foods must I try in Banjarmasin?",
      a: "Must-try Banjar dishes include aromatic Soto Banjar soup, Ketupat Kandangan with smoked snakehead fish in coconut gravy, triangular Lontong Orari, Masak Habang, and traditional Bingka Kentang potato cake."
    }
  ],
  ms: [
    {
      q: "Pukul berapakah masa terbaik untuk melawat Pasar Terapung Lok Baintan?",
      a: "Bertolaklah dari Jeti Siring Menara Pandang sekitar pukul 05:00–05:30 WITA menaiki bot klotok. Perjalanan sungai mengambil masa 30–45 minit dan tiba tepat pada waktu kemuncak jual beli perahu jukung (05:45–07:30 WITA)."
    },
    {
      q: "Berapakah tambang bot kelotok pelancongan di Banjarmasin?",
      a: "Tambang kelotok biasa laluan pendek sekitar Siring dan Patung Bekantan ialah Rp 10,000–Rp 15,000 seorang. Ekspedisi ke Pulau Kembang sekitar Rp 35,000 seorang, manakala sewa khas pergi balik ke Pasar Terapung Lok Baintan ialah Rp 300,000–Rp 450,000 sebuah bot (8–12 penumpang)."
    },
    {
      q: "Bagaimanakah cara menaiki pengangkutan awam dari Lapangan Terbang Syamsudin Noor (BDJ) ke pusat bandar?",
      a: "Anda boleh menaiki bas BRT Trans Banjarbakula terus dari hentian lapangan terbang ke Titik Sifar Kilometer dan Siring Menara Pandang. Bas beroperasi 05:00–19:00 WITA dengan tambang rata Rp 4,300 (tanpa tunai melalui QRIS atau kad e-dompet)."
    },
    {
      q: "Apakah makanan tradisional Banjarmasin yang wajib dicuba?",
      a: "Hidangan ikonik Banjarmasin termasuk Soto Banjar berempah, Ketupat Kandangan bersama ikan haruan panggang bersantan, Lontong Orari segi tiga, Masak Habang, dan kuih Bingka Kentang."
    }
  ],
  zh: [
    {
      q: "什么时候去班贾尔马辛的 Lok Baintan 水上市场最好？",
      a: "建议清晨 05:00–05:30（WITA）从 Siring Menara Pandang 码头乘坐传统 klotok 木船出发，航程约 30–45 分钟，正好赶上水上交易最热闹的时段（05:45–07:30）。"
    },
    {
      q: "在班贾尔马辛乘坐 klotok 游船的费用是多少？",
      a: "Siring 与长鼻猴雕像短途拼船约 10,000–15,000 印尼盾/人；前往 Kembang 猴岛约 35,000 印尼盾/人；包船往返 Lok Baintan 水上市场约 300,000–450,000 印尼盾/船（可坐 8–12 人）。"
    },
    {
      q: "如何从 Syamsudin Noor 国际机场 (BDJ) 乘公共交通前往班贾尔马辛市区？",
      a: "可在机场站直接乘坐 BRT Trans Banjarbakula 公交车直达零公里地标和 Siring 观景塔。运营时间为 05:00–19:00 WITA，统一票价仅 4,300 印尼盾（需使用 QRIS 或印尼电子交通卡无现金支付）。"
    },
    {
      q: "班贾尔马辛有哪些必吃的传统美食？",
      a: "必尝美食包括香料浓郁的 Soto Banjar 鸡汤、配烟熏黑鱼与椰浆的 Ketupat Kandangan、三角形 Lontong Orari 米糕以及传统甜点 Bingka Kentang 土豆糕。"
    }
  ]
};

export function getBreadcrumbSchema(lang, items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, idx) => ({
      "@type": "ListItem",
      "position": idx + 1,
      "name": item.name,
      "item": buildUrl(lang, item.path),
    })),
  };
}

export function getFaqSchema(faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((f) => ({
      "@type": "Question",
      "name": f.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": f.a,
      },
    })),
  };
}

export function getHomeSchemas(lang = "id") {
  const url = buildUrl(lang, "");
  const faqs = HOME_FAQ_DATA[lang] || HOME_FAQ_DATA.id;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${BASE_URL}/#website`,
        "url": BASE_URL,
        "name": "Visit Banjarmasin",
        "inLanguage": LANG_MAP[lang] || "id-ID",
        "description": "Portal Eksplorasi Wisata, Kuliner, Sejarah & Budaya Resmi Kota Banjarmasin — Kota Seribu Sungai.",
        "publisher": { "@id": `${BASE_URL}/#organization` },
        "potentialAction": [
          {
            "@type": "SearchAction",
            "target": {
              "@type": "EntryPoint",
              "urlTemplate": `${buildUrl(lang, "/wisata")}?q={search_term_string}`,
            },
            "query-input": "required name=search_term_string",
          },
        ],
      },
      {
        "@type": "Organization",
        "@id": `${BASE_URL}/#organization`,
        "name": "Visit Banjarmasin — Pemerintah Kota Banjarmasin",
        "url": BASE_URL,
        "logo": {
          "@type": "ImageObject",
          "url": `${BASE_URL}/logo-banjarmasin.webp`,
        },
        "sameAs": [
          "https://id.wikipedia.org/wiki/Kota_Banjarmasin",
          "https://en.wikipedia.org/wiki/Banjarmasin",
          "https://www.wikidata.org/wiki/Q14102",
          "https://banjarmasinkota.go.id"
        ],
      },
      {
        "@type": "TouristDestination",
        "@id": `${BASE_URL}/#destination`,
        "name": "Kota Banjarmasin (Kota Seribu Sungai)",
        "description": "Pusat wisata susur sungai, Pasar Terapung Lok Baintan, kuliner Soto Banjar, dan warisan budaya Kesultanan Banjar di Kalimantan Selatan.",
        "url": url,
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": -3.316694,
          "longitude": 114.590111,
        },
        "touristType": ["Cultural Tourism", "River Tourism", "Culinary Tourism", "Heritage Tourism"],
        "includesAttraction": [
          { "@type": "TouristAttraction", "name": "Pasar Terapung Lok Baintan", "url": buildUrl(lang, "/wisata") },
          { "@type": "TouristAttraction", "name": "Siring Menara Pandang & Patung Bekantan", "url": buildUrl(lang, "/wisata") },
          { "@type": "TouristAttraction", "name": "Masjid Sultan Suriansyah", "url": buildUrl(lang, "/wisata") },
          { "@type": "TouristAttraction", "name": "Pulau Kembang", "url": buildUrl(lang, "/wisata") },
        ],
      },
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        "url": url,
        "name": "Visit Banjarmasin",
        "isPartOf": { "@id": `${BASE_URL}/#website` },
        "about": { "@id": `${BASE_URL}/#destination` },
        "inLanguage": LANG_MAP[lang] || "id-ID",
        "speakable": {
          "@type": "SpeakableSpecification",
          "cssSelector": ["h1", ".aeo-summary", ".aeo-faq-answer"],
        },
      },
      {
        "@type": "FAQPage",
        "mainEntity": faqs.map((f) => ({
          "@type": "Question",
          "name": f.q,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": f.a,
          },
        })),
      },
    ],
  };
}

export function getWisataSchemas(lang = "id") {
  const url = buildUrl(lang, "/wisata");
  const attractions = [
    { name: "Pasar Terapung Lok Baintan", desc: "Pasar tradisional di atas perahu jukung sejak abad ke-16, aktif 05:30–08:00 WITA.", img: "/wisata/960px-Pasar_Terapung_Siring_Banj.webp" },
    { name: "Siring Menara Pandang", desc: "Menara pandang 360 derajat di tepi Sungai Martapura dengan dermaga perahu kelotok.", img: "/home/hero-mobile-menara-pandang.webp" },
    { name: "Patung Bekantan", desc: "Ikon maskot fauna endemik Kalimantan Selatan di kawasan Siring Pierre Tendean.", img: "/wisata/960px-Taman_Siring_Banjarmasin.webp" },
    { name: "Masjid Sultan Suriansyah", desc: "Masjid tertua di Kalimantan Selatan peninggalan Kesultanan Banjar abad ke-16.", img: "/wisata/masjid-sultan-suriansyah.webp" },
    { name: "Pulau Kembang", desc: "Kawasan konservasi delta Sungai Barito habitat kera ekor panjang dan bekantan.", img: "/wisata/pulau-kembang.webp" },
    { name: "Kubah Basirih & Rumah Lanting", desc: "Wisata religi tepi Sungai Martapura dan arsitektur rumah rakit tradisional Banjar.", img: "/blog/kubah-basirih-banjarmasin.webp" },
    { name: "Festival Pasar Terapung & Kampung Hijau", desc: "Parade jukung hias, lampion tanglong, dan kampung wisata tepi sungai Banjarmasin.", img: "/blog/festival-pasar-terapung-banjarmasin.webp" },
  ];

  return [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "name": "Destinasi Wisata Banjarmasin",
      "url": url,
      "inLanguage": LANG_MAP[lang] || "id-ID",
      "mainEntity": {
        "@type": "ItemList",
        "itemListElement": attractions.map((a, idx) => ({
          "@type": "ListItem",
          "position": idx + 1,
          "item": {
            "@type": "TouristAttraction",
            "name": a.name,
            "description": a.desc,
            "image": `${BASE_URL}${a.img}`,
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Banjarmasin",
              "addressRegion": "Kalimantan Selatan",
              "addressCountry": "ID",
            },
          },
        })),
      },
    },
    getBreadcrumbSchema(lang, [
      { name: "Home", path: "" },
      { name: "Wisata", path: "/wisata" },
    ]),
  ];
}

export function getKulinerSchemas(lang = "id") {
  const url = buildUrl(lang, "/kuliner");
  const dishes = [
    { name: "Soto Banjar", desc: "Soto khas Banjar dengan rempah kayu manis, kapulaga, cengkeh, ketupat, dan perkedel." },
    { name: "Ketupat Kandangan", desc: "Ketupat lembut dengan kuah santan kental dan ikan haruan (gabus) panggang asap." },
    { name: "Lontong Orari", desc: "Lontong segitiga khas Banjarmasin dengan sayur nangka dan lauk masak habang." },
    { name: "Bingka Kentang", desc: "Kue tradisional Banjar bertekstur lembut dengan aroma pandan dan santan." },
    { name: "Pais Patin & Ikan Baung", desc: "Ikan sungai khas Banjar dengan kelapa parut sangrai, kunyit, dan belimbing wuluh bakar daun pisang." },
  ];

  return [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "name": "Kuliner Khas Banjarmasin",
      "url": url,
      "inLanguage": LANG_MAP[lang] || "id-ID",
      "mainEntity": {
        "@type": "ItemList",
        "itemListElement": dishes.map((d, idx) => ({
          "@type": "ListItem",
          "position": idx + 1,
          "name": d.name,
          "description": d.desc,
        })),
      },
    },
    getBreadcrumbSchema(lang, [
      { name: "Home", path: "" },
      { name: "Kuliner", path: "/kuliner" },
    ]),
  ];
}

export function getBlogDetailSchemas(lang = "id", blog) {
  const url = buildUrl(lang, `/blog/${blog.slug}`);
  const title = blog.title[lang] || blog.title.id;
  const content = blog.content[lang] || blog.content.id;
  const firstPara = content.split("\n").find((p) => p.trim() && !p.startsWith("#")) || "";

  return [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "headline": title,
      "description": firstPara.substring(0, 160),
      "image": blog.image ? [`${BASE_URL}${blog.image}`] : [`${BASE_URL}/home/hero-desktop-pasar-terapung.webp`],
      "datePublished": blog.date || "2026-06-01T00:00:00.000Z",
      "dateModified": blog.updatedAt || blog.date || "2026-06-01T00:00:00.000Z",
      "inLanguage": LANG_MAP[lang] || "id-ID",
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": url,
      },
      "author": {
        "@type": "Organization",
        "name": "Tim Redaksi Visit Banjarmasin",
        "url": BASE_URL,
      },
      "publisher": {
        "@type": "Organization",
        "name": "Visit Banjarmasin",
        "logo": {
          "@type": "ImageObject",
          "url": `${BASE_URL}/logo-banjarmasin.webp`,
        },
      },
    },
    getBreadcrumbSchema(lang, [
      { name: "Home", path: "" },
      { name: "Blog", path: "/blog" },
      { name: title, path: `/blog/${blog.slug}` },
    ]),
  ];
}
