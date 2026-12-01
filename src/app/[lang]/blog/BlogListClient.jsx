"use client";
import React, { useState, useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useLanguage } from "../../../context/LanguageContext";

const labels = {
  id: {
    heading: "Blog & Artikel",
    sub: "Temukan kisah menarik, panduan wisata sungai, kuliner autentik, dan kalender event Kota Seribu Sungai.",
    readMore: "Baca Artikel →",
    latest: "✦ JURNAL BANJARMASIN",
    allArticles: "Jelajahi Semua Artikel",
    empty: "Tidak ada artikel yang cocok dengan pencarian Anda.",
    featured: "ARTIKEL TERBARU",
    explore: "Baca Selengkapnya →",
    by: "Tim Redaksi",
    searchPlaceholder: "Cari artikel wisata, kuliner, event...",
    minRead: "mnt baca",
    cats: { all: "Semua", wisata: "Wisata & Sungai", kuliner: "Kuliner", budaya: "Budaya & Event", panduan: "Panduan & Rute" },
  },
  en: {
    heading: "Blog & Articles",
    sub: "Discover insider travel stories, river cruise guides, authentic Banjar food, and event calendars.",
    readMore: "Read Article →",
    latest: "✦ BANJARMASIN JOURNAL",
    allArticles: "Explore All Articles",
    empty: "No articles match your search.",
    featured: "LATEST FEATURED",
    explore: "Read Full Story →",
    by: "Editorial Team",
    searchPlaceholder: "Search travel, food, events...",
    minRead: "min read",
    cats: { all: "All", wisata: "River & Travel", kuliner: "Culinary", budaya: "Culture & Events", panduan: "Guides & Transit" },
  },
  ms: {
    heading: "Blog & Artikel",
    sub: "Temukan kisah menarik, panduan pelancongan sungai, kulinari autentik, dan kalendar acara Kota Seribu Sungai.",
    readMore: "Baca Artikel →",
    latest: "✦ JURNAL BANJARMASIN",
    allArticles: "Teroka Semua Artikel",
    empty: "Tiada artikel yang sepadan dengan carian anda.",
    featured: "ARTIKEL TERKINI",
    explore: "Baca Sepenuhnya →",
    by: "Pasukan Editorial",
    searchPlaceholder: "Cari artikel pelancongan, makanan...",
    minRead: "min baca",
    cats: { all: "Semua", wisata: "Pelancongan", kuliner: "Kulinari", budaya: "Budaya & Acara", panduan: "Panduan & Laluan" },
  },
  zh: {
    heading: "博客与文章",
    sub: "探索千河之城的深度旅行故事、河畔美食指南、文化遗产与年度节庆日历。",
    readMore: "阅读全文 →",
    latest: "✦ 马辰旅游志",
    allArticles: "探索全部文章",
    empty: "没有找到匹配的文章。",
    featured: "最新精选",
    explore: "阅读全文 →",
    by: "编辑团队",
    searchPlaceholder: "搜索景点、美食、节庆...",
    minRead: "分钟阅读",
    cats: { all: "全部", wisata: "景点与游船", kuliner: "地道美食", budaya: "文化与节庆", panduan: "交通与指南" },
  },
};

function getCategory(slug = "") {
  if (slug.includes("kuliner") || slug.includes("soto")) return "kuliner";
  if (slug.includes("sasirangan") || slug.includes("festival") || slug.includes("sejarah")) return "budaya";
  if (slug.includes("brt") || slug.includes("day-trip") || slug.includes("panduan")) return "panduan";
  return "wisata";
}

function estimateReadTime(text = "") {
  const words = text.trim().split(/\s+/).length;
  return Math.max(2, Math.ceil(words / 180));
}

export default function BlogListClient({ blogs, lang }) {
  const { language, getHref } = useLanguage();
  const currentLang = language || lang || "id";
  const L = labels[currentLang] || labels.id;
  const [activeCat, setActiveCat] = useState("all");
  const [query, setQuery] = useState("");

  const sortedBlogs = useMemo(() => {
    return [...blogs].sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0));
  }, [blogs]);

  const filteredBlogs = useMemo(() => {
    return sortedBlogs.filter((b) => {
      const catMatch = activeCat === "all" || getCategory(b.slug) === activeCat;
      if (!catMatch) return false;
      if (!query.trim()) return true;
      const q = query.toLowerCase();
      const title = (b.title[currentLang] || b.title.id || "").toLowerCase();
      const content = (b.content[currentLang] || b.content.id || "").toLowerCase();
      return title.includes(q) || content.includes(q);
    });
  }, [sortedBlogs, activeCat, query, currentLang]);

  const featured = activeCat === "all" && !query.trim() ? filteredBlogs[0] : null;
  const listItems = featured ? filteredBlogs.slice(1) : filteredBlogs;

  const formatDate = (dateStr) => {
    try {
      return new Date(dateStr).toLocaleDateString(
        currentLang === "id" ? "id-ID" : currentLang === "zh" ? "zh-CN" : currentLang === "ms" ? "ms-MY" : "en-US",
        { day: "numeric", month: "long", year: "numeric" }
      );
    } catch {
      return dateStr;
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg-main)] text-[var(--text-main)] flex flex-col">
      {/* Hero Header */}
      <section className="relative pt-32 pb-12 px-4 overflow-hidden">
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 50%, #33C3B3 0%, transparent 50%), radial-gradient(circle at 80% 20%, #F4C038 0%, transparent 40%)",
          }}
        />
        <div className="max-w-5xl mx-auto relative z-10 text-center">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="text-[#33C3B3] text-xs font-black tracking-[0.3em] uppercase mb-3"
          >
            {L.latest}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="text-4xl sm:text-5xl md:text-6xl font-black font-heading mb-4 bg-gradient-to-r from-[var(--text-main)] via-[#33C3B3] to-[#F4C038] bg-clip-text text-transparent"
          >
            {L.heading}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="text-[var(--text-muted)] text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-8"
          >
            {L.sub}
          </motion.p>

          {/* Search & Interactive Category Tabs */}
          <div className="max-w-3xl mx-auto space-y-4">
            <div className="relative">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={L.searchPlaceholder}
                aria-label={L.searchPlaceholder}
                className="w-full px-5 py-3.5 rounded-2xl bg-[var(--card-bg)] border border-[var(--glass-border)] text-[var(--text-main)] placeholder:text-[var(--text-muted)] text-sm focus:outline-none focus:border-[#33C3B3] transition-colors"
              />
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {Object.entries(L.cats).map(([key, label]) => {
                const isActive = activeCat === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setActiveCat(key)}
                    className={`px-4 py-2 rounded-full text-xs font-bold transition-all border ${isActive
                        ? "bg-[#33C3B3] text-[#091422] border-[#33C3B3] shadow-md"
                        : "bg-[var(--card-bg)] text-[var(--text-muted)] border-[var(--glass-border)] hover:border-[#33C3B3]/60 hover:text-[var(--text-main)]"
                      }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-24 w-full flex-1">
        {filteredBlogs.length === 0 ? (
          <div className="text-center text-[var(--text-muted)] py-20 bg-[var(--card-bg)] border border-[var(--glass-border)] rounded-3xl text-base">
            {L.empty}
          </div>
        ) : (
          <>
            {/* Featured Latest Article */}
            {featured && (
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="mb-14"
              >
                <p className="text-[#F4C038] text-xs font-black tracking-[0.3em] uppercase mb-4">
                  {L.featured}
                </p>
                <Link
                  href={getHref(`/blog/${featured.slug}`)}
                  className="group grid grid-cols-1 lg:grid-cols-2 gap-0 rounded-3xl overflow-hidden border border-[var(--glass-border)] hover:border-[#33C3B3] transition-all duration-500 bg-[var(--card-bg)] shadow-xl"
                >
                  <div className="relative h-64 sm:h-72 lg:h-auto min-h-[280px] overflow-hidden">
                    {featured.image ? (
                      <img
                        src={featured.image}
                        alt={featured.title[currentLang] || featured.title.id}
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    ) : (
                      <div className="absolute inset-0 bg-gradient-to-br from-[#33C3B3]/30 to-[#F4C038]/20" />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[var(--card-bg)] hidden lg:block" />
                  </div>
                  <div className="p-6 sm:p-8 lg:p-12 flex flex-col justify-center">
                    <div className="flex flex-wrap items-center gap-3 mb-3 text-xs font-bold">
                      <span className="text-[#33C3B3] uppercase tracking-widest">{formatDate(featured.date)}</span>
                      <span className="text-[var(--text-muted)]">·</span>
                      <span className="text-[var(--text-muted)]">
                        {estimateReadTime(featured.content[currentLang] || featured.content.id)} {L.minRead}
                      </span>
                    </div>
                    <h2 className="text-xl sm:text-3xl lg:text-4xl font-black font-heading leading-tight mb-4 group-hover:text-[#33C3B3] transition-colors duration-300">
                      {featured.title[currentLang] || featured.title.id}
                    </h2>
                    <p className="text-[var(--text-muted)] text-sm sm:text-base leading-relaxed mb-6 line-clamp-3">
                      {(featured.content[currentLang] || featured.content.id)
                        .split("\n")
                        .find((p) => p.trim() && !p.startsWith("#") && !p.startsWith("//"))
                        ?.substring(0, 200)}
                      ...
                    </p>
                    <span className="inline-flex items-center gap-2 text-[#F4C038] font-black text-sm group-hover:gap-3 transition-all duration-300">
                      {L.explore}
                    </span>
                  </div>
                </Link>
              </motion.div>
            )}

            {/* Editorial Showcase List (Mobile-First Horizontal Snap + Desktop Responsive Wrap) */}
            {listItems.length > 0 && (
              <>
                <p className="text-[#33C3B3] text-xs font-black tracking-[0.3em] uppercase mb-6 flex items-center gap-3">
                  {L.allArticles} <span className="h-[1px] flex-1 bg-gradient-to-r from-[#33C3B3]/30 to-transparent" />
                </p>
                <div className="flex overflow-x-auto md:grid md:grid-cols-2 lg:grid-cols-3 snap-x snap-mandatory pb-6 pt-2 -mx-4 px-4 md:mx-0 md:px-0 gap-5 lg:gap-7 wadai-scroll">
                  {listItems.map((blog) => {
                    const title = blog.title[currentLang] || blog.title.id;
                    const content = blog.content[currentLang] || blog.content.id;
                    const firstPara =
                      content
                        .split("\n")
                        .find((p) => p.trim() && !p.startsWith("#"))
                        ?.substring(0, 130) + "...";
                    const mins = estimateReadTime(content);
                    const catKey = getCategory(blog.slug);

                    return (
                      <div
                        key={blog.id}
                        className="min-w-[285px] sm:min-w-[320px] md:min-w-0 snap-center shrink-0"
                      >
                        <Link
                          href={getHref(`/blog/${blog.slug}`)}
                          className="group flex flex-col h-full bg-[var(--card-bg)] border border-[var(--glass-border)] rounded-3xl overflow-hidden hover:border-[#33C3B3]/60 hover:shadow-[0_15px_40px_rgba(51,195,179,0.12)] transition-all duration-300 hover:-translate-y-1.5"
                        >
                          <div className="relative h-48 overflow-hidden bg-[var(--glass-border)]">
                            {blog.image ? (
                              <img
                                src={blog.image}
                                alt={title}
                                loading="lazy"
                                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                              />
                            ) : (
                              <div className="absolute inset-0 bg-gradient-to-br from-[#33C3B3]/20 to-[#F4C038]/10 flex items-center justify-center text-5xl opacity-30">
                                📰
                              </div>
                            )}
                            <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[var(--bg-main)]/85 backdrop-blur-md border border-[var(--glass-border)] text-[10px] font-bold text-[#33C3B3]">
                              {L.cats[catKey]}
                            </span>
                          </div>

                          <div className="p-5 sm:p-6 flex flex-col flex-1">
                            <div className="flex items-center justify-between gap-2 mb-3 text-xs">
                              <p className="text-[#F4C038] font-bold">{formatDate(blog.date)}</p>
                              <span className="text-[var(--text-muted)]">{mins} {L.minRead}</span>
                            </div>
                            <h2 className="text-lg font-bold font-heading mb-3 line-clamp-2 group-hover:text-[#33C3B3] transition-colors">
                              {title}
                            </h2>
                            <p className="text-[var(--text-muted)] text-sm line-clamp-3 leading-relaxed flex-1 mb-5">
                              {firstPara}
                            </p>
                            <div className="flex items-center justify-between border-t border-[var(--glass-border)] pt-4">
                              <span className="text-xs text-[var(--text-muted)]">{L.by}</span>
                              <span className="text-[#33C3B3] font-bold text-xs flex items-center gap-1">
                                {L.readMore}
                              </span>
                            </div>
                          </div>
                        </Link>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}
