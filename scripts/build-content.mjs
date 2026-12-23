import { mkdir, readdir, readFile, rm, stat, writeFile, cp } from 'node:fs/promises';
import path from 'node:path';
import fg from 'fast-glob';
import matter from 'gray-matter';
import { remark } from 'remark';
import html from 'remark-html';
import { externalContentLinks } from './content-links.mjs';

const ROOT = process.cwd();
const CONTENT_ROOT = path.join(ROOT, 'content');
const PUBLIC_CONTENT_ROOT = path.join(ROOT, 'public', 'content');
const PUBLIC_LAB_ROOT = path.join(ROOT, 'public', 'lab');
const OUTPUT_PROJECTS = path.join(ROOT, 'src', 'content', 'projects.json');
const OUTPUT_OTHER_THINGS = path.join(ROOT, 'src', 'content', 'other-things.json');
const OUTPUT_SITE = path.join(ROOT, 'src', 'content', 'site.json');
const SITE_BASE_PATH = normalizeBasePath(process.env.VITE_BASE_PATH || '/');

function normalizeBasePath(value) {
  if (!value) return '/';
  let base = value.trim();
  if (!base.startsWith('/')) base = `/${base}`;
  if (!base.endsWith('/')) base = `${base}/`;
  return base;
}

function withBase(absolutePath) {
  if (!absolutePath.startsWith('/')) {
    return absolutePath;
  }

  if (SITE_BASE_PATH === '/') {
    return absolutePath;
  }

  return `${SITE_BASE_PATH.slice(0, -1)}${absolutePath}`;
}

async function markdownToHtml(markdown) {
  // Content is authored in this repository; preserve its media and figure markup.
  const rendered = await remark().use(html, { sanitize: false }).process(markdown);
  return externalContentLinks(String(rendered));
}

function rewriteAssetUrls(htmlText, publicBasePath) {
  return htmlText
    .replace(/src="\/(?!\/)/g, `src="${SITE_BASE_PATH}`)
    .replace(/src="\.\//g, `src="${publicBasePath}/`)
    .replace(/poster="\/(?!\/)/g, `poster="${SITE_BASE_PATH}`)
    .replace(/poster="\.\//g, `poster="${publicBasePath}/`)
    .replace(/href="\/(?!\/)/g, `href="${SITE_BASE_PATH}`)
    .replace(/href="\.\//g, `href="${publicBasePath}/`);
}

function rewriteMetadataAssetPaths(value, publicBasePath) {
  if (value instanceof Date) {
    return value.toISOString();
  }

  if (typeof value === 'string') {
    if (value.startsWith('./')) {
      return `${publicBasePath}/${value.slice(2)}`;
    }

    if (value.startsWith('/') && !value.startsWith('//')) {
      return withBase(value);
    }

    return value;
  }

  if (Array.isArray(value)) {
    return value.map((entry) => rewriteMetadataAssetPaths(entry, publicBasePath));
  }

  if (value && typeof value === 'object') {
    const next = {};
    for (const [key, item] of Object.entries(value)) {
      next[key] = rewriteMetadataAssetPaths(item, publicBasePath);
    }
    return next;
  }

  return value;
}

function sortByDateDesc(items, undatedTime = 0) {
  return [...items].sort((a, b) => {
    const aTime = a.date ? new Date(a.date).getTime() : undatedTime;
    const bTime = b.date ? new Date(b.date).getTime() : undatedTime;
    return aTime === bTime ? 0 : bTime - aTime;
  });
}

async function copyLabApp(sourceDir, destinationDir) {
  const expectedFiles = ['index.html', 'app.js', 'styles.css'];
  const codeFiles = await fg('**/*.{html,htm,js,mjs,cjs,css}', { cwd: sourceDir, dot: true });
  if (codeFiles.length !== expectedFiles.length || expectedFiles.some(file => !codeFiles.includes(file))) {
    throw new Error(`${path.relative(ROOT, sourceDir)} must contain index.html, app.js, and styles.css as its only HTML, JavaScript, and CSS files`);
  }
  await cp(sourceDir, destinationDir, { recursive: true });
}

async function copyFolderAssets(sourceDir, destinationDir, labAppTarget) {
  await mkdir(destinationDir, { recursive: true });
  const names = await readdir(sourceDir);

  for (const name of names) {
    if (name === 'index.md') {
      continue;
    }

    const srcPath = path.join(sourceDir, name);
    if (labAppTarget && name === 'app') {
      await copyLabApp(srcPath, labAppTarget);
      continue;
    }
    const dstPath = path.join(destinationDir, name);
    const sourceStats = await stat(srcPath);

    if (sourceStats.isDirectory()) {
      await cp(srcPath, dstPath, { recursive: true });
      continue;
    }

    await cp(srcPath, dstPath);
  }
}

async function readCollection(collectionName) {
  const matches = await fg(`content/${collectionName}/*/index.md`, { cwd: ROOT });
  const isLab = collectionName === 'labs';
  if (isLab) matches.sort(); // Preserve slug order when dates tie.
  const entries = [];

  for (const match of matches) {
    const slug = path.basename(path.dirname(match));
    const filePath = path.join(ROOT, match);
    const sourceDir = path.dirname(filePath);
    const raw = await readFile(filePath, 'utf8');
    const parsed = matter(raw);
    if (isLab) {
      if (parsed.data.draft === true) continue;
      if (!parsed.data.title || !parsed.data.summary) throw new Error(`${match}: title and summary are required`);
      if (parsed.data.date && Number.isNaN(new Date(parsed.data.date).getTime())) throw new Error(`${match}: invalid date`);
    }
    const renderedHtml = await markdownToHtml(parsed.content || '');
    const publicBasePath = withBase(`/content/${collectionName}/${slug}`);
    const htmlWithAssetPaths = rewriteAssetUrls(renderedHtml, publicBasePath);

    entries.push({
      slug,
      ...rewriteMetadataAssetPaths(parsed.data, publicBasePath),
      html: htmlWithAssetPaths
    });

    const publicTarget = path.join(PUBLIC_CONTENT_ROOT, collectionName, slug);
    const labAppTarget = isLab ? path.join(PUBLIC_LAB_ROOT, slug, 'app') : undefined;
    await copyFolderAssets(sourceDir, publicTarget, labAppTarget);
  }

  return sortByDateDesc(entries, isLab ? -Infinity : 0);
}

async function readSitePages() {
  const pages = ['home', 'about'];
  const siteData = {};

  for (const page of pages) {
    const match = path.join(ROOT, 'content', 'site', page, 'index.md');

    try {
      const raw = await readFile(match, 'utf8');
      const parsed = matter(raw);
      const renderedHtml = await markdownToHtml(parsed.content || '');
      const publicBasePath = withBase(`/content/site/${page}`);
      const htmlWithAssetPaths = rewriteAssetUrls(renderedHtml, publicBasePath);
      const pageDir = path.dirname(match);

      await copyFolderAssets(pageDir, path.join(PUBLIC_CONTENT_ROOT, 'site', page));

      siteData[page] = {
        slug: page,
        ...rewriteMetadataAssetPaths(parsed.data, publicBasePath),
        html: htmlWithAssetPaths
      };
    } catch {
      siteData[page] = {
        slug: page,
        html: ''
      };
    }
  }

  return siteData;
}

async function main() {
  await rm(PUBLIC_LAB_ROOT, { recursive: true, force: true });
  await mkdir(path.join(ROOT, 'src', 'content'), { recursive: true });
  await mkdir(PUBLIC_CONTENT_ROOT, { recursive: true });
  await rm(PUBLIC_CONTENT_ROOT, {
    recursive: true,
    force: true,
    maxRetries: 5,
    retryDelay: 100
  });
  await mkdir(PUBLIC_CONTENT_ROOT, { recursive: true });

  let projects = [];
  let otherThings = [];
  let site = {};

  try {
    projects = await readCollection('projects');
  } catch {
    projects = [];
  }

  try {
    otherThings = await readCollection('other-things');
  } catch {
    otherThings = [];
  }

  const labs = await readCollection('labs');
  await writeFile(path.join(ROOT, 'src/content/labs.json'), JSON.stringify(labs, null, 2));
  site = await readSitePages();

  await writeFile(OUTPUT_PROJECTS, JSON.stringify(projects, null, 2));
  await writeFile(OUTPUT_OTHER_THINGS, JSON.stringify(otherThings, null, 2));
  await writeFile(OUTPUT_SITE, JSON.stringify(site, null, 2));

  console.log(
    `Generated ${projects.length} projects, ${otherThings.length} albums, and ${Object.keys(site).length} site pages.`
  );
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
