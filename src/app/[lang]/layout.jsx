import React from "react";
import { Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import "../../index.css";
import "../../App.css";
import Providers from "../../components/Providers";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

export async function generateStaticParams() {
  return [{ lang: 'id' }, { lang: 'en' }, { lang: 'ms' }, { lang: 'zh' }];
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const ogLocales = { id: "id_ID", en: "en_US", ms: "ms_MY", zh: "zh_CN" };
  const titles = {
    id: "Visit Banjarmasin | Portal Eksplorasi Wisata & Budaya Kota Seribu Sungai",
    en: "Visit Banjarmasin | Tourism & Cultural Exploration Portal",
    ms: "Visit Banjarmasin | Portal Penerokaan Pelancongan & Budaya",
    zh: "Visit Banjarmasin | 探索千河之城班贾尔马辛旅游与文化",
  };
  const descriptions = {
    id: "Jelajahi Kota Banjarmasin! Panduan lengkap rute BRT, destinasi susur sungai, kuliner Soto Banjar, budaya Sasirangan, dan Peta Interaktif Smart City.",
    en: "Explore Banjarmasin City! Your comprehensive guide to BRT routes, river cruise destinations, Banjar Soto culinary, Sasirangan culture, and Smart City Interactive Map.",
    ms: "Terokai Bandar Banjarmasin! Panduan lengkap laluan BRT, destinasi susur sungai, kulinari Soto Banjar, budaya Sasirangan, dan Peta Interaktif Bandar Pintar.",
    zh: "探索班贾尔马辛市！BRT公交路线、游船观光、Soto Banjar美食、Sasirangan文化与智慧城市交互地图全面指南。",
  };

  const title = titles[lang] || titles.id;
  const description = descriptions[lang] || descriptions.id;
  const url = lang === "id" ? "https://www.visitbanjarmasin.id" : `https://www.visitbanjarmasin.id/${lang}`;

  return {
    metadataBase: new URL("https://www.visitbanjarmasin.id"),
    title,
    description,
    keywords: "banjarmasin tourism, city of a thousand rivers, siring tendean, lok baintan floating market, soto banjar, proboscis monkey, south kalimantan, wisata banjarmasin",
    robots: {
      index: true,
      follow: true,
      nocache: false,
      googleBot: {
        index: true,
        follow: true,
        noimageindex: false,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "Visit Banjarmasin",
      images: [
        {
          url: "/wisata/960px-Pasar_Terapung_Siring_Banj.webp",
          width: 1200,
          height: 630,
          alt: "Visit Banjarmasin",
        },
      ],
      locale: ogLocales[lang] || "id_ID",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/wisata/960px-Pasar_Terapung_Siring_Banj.webp"],
    },
    other: {
      "theme-color": "#091422",
      "geo.region": "ID-KS",
      "geo.placename": "Banjarmasin",
      "geo.position": "-3.316694;114.590111",
      "ICBM": "-3.316694, 114.590111",
    },
  };
}

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children, params }) {
  const { lang } = await params;
  return (
    <html lang={lang} className={`${plusJakartaSans.variable} ${spaceGrotesk.variable}`} suppressHydrationWarning>
      <head>
        {/* Preload LCP Hero Images */}
        <link rel="preload" as="image" href="/home/hero-mobile-menara-pandang.webp" fetchPriority="high" />
        <link rel="preload" as="image" href="/home/banjarmasinkota.webp" fetchPriority="high" media="(min-width: 768px)" />

        {/* Deferred Google Tag Manager (Strictly Interaction-Only for Lighthouse 100) */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-B6DSED8QNG');
              
              function loadGTM() {
                if (window.gtmLoaded) return;
                window.gtmLoaded = true;
                var s = document.createElement('script');
                s.async = true;
                s.src = 'https://www.googletagmanager.com/gtag/js?id=G-B6DSED8QNG';
                document.head.appendChild(s);
              }
              // Only load on actual user interaction to keep Lighthouse at 100
              ['scroll', 'mousemove', 'touchstart', 'keydown'].forEach(function(e) {
                window.addEventListener(e, loadGTM, { once: true, passive: true });
              });
            `,
          }}
        />
      </head>
      <body suppressHydrationWarning>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var currentTheme = localStorage.getItem('theme');
                  if (currentTheme) {
                    document.documentElement.setAttribute('data-theme', currentTheme);
                  } else {
                    document.documentElement.setAttribute('data-theme', 'dark');
                    localStorage.setItem('theme', 'dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
