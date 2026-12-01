import React from "react";
import fs from "fs";
import path from "path";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import BlogListClient from "./BlogListClient";
import { BASE_URL, buildUrl, getBreadcrumbSchema } from "../../../lib/seo-schemas";

async function getBlogs() {
  try {
    const dataPath = path.join(process.cwd(), "src", "data", "blogs.json");
    if (fs.existsSync(dataPath)) {
      return JSON.parse(fs.readFileSync(dataPath, "utf8"));
    }
  } catch (e) {
    console.error(e);
  }
  return [];
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const titles = {
    id: "Blog & Artikel Wisata | Visit Banjarmasin",
    en: "Blog & Travel Articles | Visit Banjarmasin",
    ms: "Blog & Artikel Pelancongan | Visit Banjarmasin",
    zh: "博客与旅游文章 | Visit Banjarmasin",
  };
  const descs = {
    id: "Kisah menarik, panduan rahasia, dan berita terbaru seputar pesona Kota Banjarmasin — Kota Seribu Sungai.",
    en: "Fascinating stories, insider guides, and the latest news about the charm of Banjarmasin — The City of a Thousand Rivers.",
    ms: "Kisah menarik, panduan dalaman, dan berita terkini tentang pesona Banjarmasin — Kota Seribu Sungai.",
    zh: "关于班贾尔马辛（千河之城）魅力的精彩故事、内部指南和最新新闻。",
  };
  return {
    title: titles[lang] || titles.id,
    description: descs[lang] || descs.id,
    alternates: {
      canonical: lang === "id" ? "/blog" : `/${lang}/blog`,
      languages: {
        "id-ID": "/blog",
        "en-US": "/en/blog",
        "ms-MY": "/ms/blog",
        "zh-CN": "/zh/blog",
        "x-default": "/blog"
      }
    },
    openGraph: {
      title: titles[lang] || titles.id,
      description: descs[lang] || descs.id,
      url: lang === "id" ? "https://www.visitbanjarmasin.id/blog" : `https://www.visitbanjarmasin.id/${lang}/blog`,
    },
  };
}

export default async function BlogListPage({ params }) {
  const { lang } = await params;
  const blogs = await getBlogs();
  const listSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "Blog & Artikel Visit Banjarmasin",
    "url": buildUrl(lang, "/blog"),
    "mainEntity": {
      "@type": "ItemList",
      "itemListElement": blogs.map((b, idx) => ({
        "@type": "ListItem",
        "position": idx + 1,
        "url": buildUrl(lang, `/blog/${b.slug}`),
        "name": b.title[lang] || b.title.id,
        "image": b.image ? `${BASE_URL}${b.image}` : undefined,
      })),
    },
  };
  const breadcrumbSchema = getBreadcrumbSchema(lang, [
    { name: "Home", path: "" },
    { name: "Blog", path: "/blog" },
  ]);

  return (
    <div className="min-h-screen bg-[var(--bg-main)] text-[var(--text-main)] flex flex-col">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(listSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Navbar />
      <BlogListClient blogs={blogs} lang={lang} />
      <Footer />
    </div>
  );
}
