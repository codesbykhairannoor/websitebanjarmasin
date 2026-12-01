import fs from 'fs';
import path from 'path';

const SITE_LAST_UPDATED = new Date("2026-12-01T00:00:00.000Z");

export default function sitemap() {
  const baseUrl = "https://www.visitbanjarmasin.id";

  // Define all core routes
  const routes = [
    { url: "", priority: 1.0, changeFrequency: "weekly", lastModified: SITE_LAST_UPDATED },
    { url: "/wisata", priority: 0.9, changeFrequency: "monthly", lastModified: SITE_LAST_UPDATED },
    { url: "/kuliner", priority: 0.9, changeFrequency: "monthly", lastModified: SITE_LAST_UPDATED },
    { url: "/budaya", priority: 0.8, changeFrequency: "monthly", lastModified: SITE_LAST_UPDATED },
    { url: "/sejarah", priority: 0.8, changeFrequency: "monthly", lastModified: SITE_LAST_UPDATED },
    { url: "/panduan", priority: 0.9, changeFrequency: "monthly", lastModified: SITE_LAST_UPDATED },
    { url: "/smart-city", priority: 0.8, changeFrequency: "monthly", lastModified: SITE_LAST_UPDATED },
    { url: "/profil-kota", priority: 0.7, changeFrequency: "monthly", lastModified: SITE_LAST_UPDATED },
    { url: "/profil", priority: 0.7, changeFrequency: "monthly", lastModified: SITE_LAST_UPDATED },
    { url: "/blog", priority: 0.8, changeFrequency: "weekly", lastModified: SITE_LAST_UPDATED },
    { url: "/culture-verse", priority: 0.8, changeFrequency: "monthly", lastModified: SITE_LAST_UPDATED },
  ];

  // Try to load Blogs Dataset with real publication dates
  let blogRoutes = [];
  try {
    const blogsPath = path.join(process.cwd(), 'src/data/blogs.json');
    if (fs.existsSync(blogsPath)) {
      const blogs = JSON.parse(fs.readFileSync(blogsPath, 'utf8'));
      blogRoutes = blogs.map(b => {
        const parsedDate = b.date ? new Date(b.date) : SITE_LAST_UPDATED;
        return {
          url: `/blog/${b.slug}`,
          priority: 0.7,
          changeFrequency: "weekly",
          lastModified: Number.isNaN(parsedDate.getTime()) ? SITE_LAST_UPDATED : parsedDate,
        };
      });
    }
  } catch (e) {
    console.error("Failed to load blogs dataset for sitemap:", e);
  }

  // Try to load PSEO Dataset
  let pseoDataset = [];
  try {
    const datasetPath = path.join(process.cwd(), 'src/data/pseo-dataset.json');
    if (fs.existsSync(datasetPath)) {
      pseoDataset = JSON.parse(fs.readFileSync(datasetPath, 'utf8'));
    }
  } catch (e) {
    console.error("Failed to load pSEO dataset for sitemap:", e);
  }

  // Generate PSEO routes
  const pseoRoutes = pseoDataset.map(record => ({
    url: `/explore/${record.slug}`,
    priority: 0.6,
    changeFrequency: "monthly",
    lastModified: SITE_LAST_UPDATED,
  }));

  const allRoutes = [...routes, ...blogRoutes, ...pseoRoutes];
  const nonDefaultLocales = ["en", "ms", "zh"];

  // Emit all 4 language URLs with reciprocal hreflang alternates (prefix-less id-ID & x-default)
  const entries = [];
  for (const route of allRoutes) {
    const alternates = {
      languages: {
        "id-ID": `${baseUrl}${route.url}`,
        "en-US": `${baseUrl}/en${route.url}`,
        "ms-MY": `${baseUrl}/ms${route.url}`,
        "zh-CN": `${baseUrl}/zh${route.url}`,
        "x-default": `${baseUrl}${route.url}`,
      },
    };

    // Default Indonesian URL (prefix-less)
    entries.push({
      url: `${baseUrl}${route.url}`,
      lastModified: route.lastModified,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
      alternates,
    });

    // Localized URLs (/en, /ms, /zh)
    for (const locale of nonDefaultLocales) {
      entries.push({
        url: `${baseUrl}/${locale}${route.url}`,
        lastModified: route.lastModified,
        changeFrequency: route.changeFrequency,
        priority: Math.max(0.4, Number((route.priority - 0.1).toFixed(1))),
        alternates,
      });
    }
  }

  return entries;
}
