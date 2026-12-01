import fs from 'fs';
import path from 'path';

const HOST = 'www.visitbanjarmasin.id';
const KEY = 'visitbanjarmasin2026indexnowkey8842';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;

const corePaths = [
  '',
  '/wisata',
  '/kuliner',
  '/budaya',
  '/sejarah',
  '/panduan',
  '/smart-city',
  '/profil-kota',
  '/profil',
  '/blog',
  '/culture-verse',
  '/en',
  '/en/wisata',
  '/en/kuliner',
  '/en/panduan',
];

let blogPaths = [];
try {
  const blogsPath = path.join(process.cwd(), 'src/data/blogs.json');
  if (fs.existsSync(blogsPath)) {
    const blogs = JSON.parse(fs.readFileSync(blogsPath, 'utf8'));
    blogPaths = blogs.map((b) => `/blog/${b.slug}`);
  }
} catch (err) {
  console.error('Failed to read blogs.json:', err);
}

const urlList = [...corePaths, ...blogPaths].map((p) => `https://${HOST}${p}`);

async function submitIndexNow() {
  console.log(`Submitting ${urlList.length} URLs to IndexNow (${HOST})...`);
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({
      host: HOST,
      key: KEY,
      keyLocation: KEY_LOCATION,
      urlList,
    }),
  });
  console.log(`IndexNow response: ${res.status} ${res.statusText}`);
  if (!res.ok) {
    const text = await res.text();
    console.error(text);
    process.exit(1);
  }
}

submitIndexNow();
