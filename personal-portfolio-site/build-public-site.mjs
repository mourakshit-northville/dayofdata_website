import { copyFile, mkdir, readFile, readdir, rm, stat } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { dirname, extname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const output = join(root, 'dist');
const inventory = JSON.parse(await readFile(join(root, 'private-gallery-assets.json'), 'utf8'));
const publicAssets = new Set(inventory.publicAssets);
const protectedPaths = new Set(inventory.protectedAssets.map(item => item.path));
const protectedHashes = new Set(inventory.protectedAssets.map(item => item.sha256));
const sourceFiles = [];

for (const entry of await readdir(root, { withFileTypes: true })) {
  if (!entry.isFile()) continue;
  if (['.html', '.css'].includes(extname(entry.name)) || ['robots.txt', 'sitemap.xml', 'site.webmanifest'].includes(entry.name)) {
    sourceFiles.push(entry.name);
  }
}

async function addArticles(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) await addArticles(path);
    else if (entry.isFile() && extname(entry.name) === '.html') sourceFiles.push(relative(root, path));
  }
}
await addArticles(join(root, 'articles'));

// Explicit asset allowlist: adding a photo to the source cannot publish it.
// Do not copy the repository root, gallery manifests, backups, or source docs.
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });

for (const asset of publicAssets) {
  if (!asset.startsWith('assets/') || asset.includes('..') || protectedPaths.has(asset)) throw new Error(`Invalid public asset: ${asset}`);
  const bytes = await readFile(join(root, asset));
  const sha256 = createHash('sha256').update(bytes).digest('hex');
  if (protectedHashes.has(sha256)) throw new Error(`Public asset duplicates a private photo: ${asset}`);
  sourceFiles.push(asset);
}

for (const path of sourceFiles) {
  if (protectedPaths.has(path)) throw new Error(`Private asset selected for publication: ${path}`);
  const source = join(root, path);
  if (['.html', '.css'].includes(extname(path))) {
    const content = await readFile(source, 'utf8');
    for (const privatePath of protectedPaths) {
      if (content.includes(privatePath)) throw new Error(`Private photo reference in ${path}: ${privatePath}`);
    }
    if (/portfolio-gallery\.js|api\.github\.com.*(?:contents|git\/trees)|verifiedUploads/.test(content)) {
      throw new Error(`Public gallery discovery is prohibited: ${path}`);
    }
  }
  const destination = join(output, path);
  await mkdir(dirname(destination), { recursive: true });
  await copyFile(source, destination);
}

// Ensure no source-only file or protected image can be served by this build.
for (const path of [...protectedPaths, 'private-gallery-assets.json', 'portfolio-gallery.js', 'SITE_AGENT.md', 'site-agent-log.md', 'build-public-site.mjs', 'package.json']) {
  try {
    await stat(join(output, path));
  } catch (error) {
    if (error.code === 'ENOENT') continue;
    throw error;
  }
  throw new Error(`Excluded file was published: ${path}`);
}

console.log(`Built ${sourceFiles.length} public files; excluded ${protectedPaths.size} private photos and all source-only files.`);
