import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const projectRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '..',
);
const sourceRoot = path.join(projectRoot, 'media/web-source');
const publicRoot = path.join(projectRoot, 'public');
const generatedRoots = ['images', 'media', 'social'];
const codeRoots = ['app', 'components', 'content', 'lib'];
const mediaManifests = new Set([
  path.join(projectRoot, 'content/lead-magnets.json'),
  path.join(projectRoot, 'content/commerce/lessons/napoleon.media.json'),
]);
const rasterExtensions = new Set(['.png', '.jpg', '.jpeg']);
const sourceExtensions = new Set([...rasterExtensions, '.mp4']);
const codeExtensions = new Set(['.ts', '.tsx', '.css']);
const maximumWidth = 1800;
const webpQuality = 82;
const publishBudgetBytes = 64 * 1024 * 1024;

async function walk(directory) {
  const entries = await fs.readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(
    entries.map((entry) => {
      const filename = path.join(directory, entry.name);
      return entry.isDirectory() ? walk(filename) : [filename];
    }),
  );
  return nested.flat();
}

async function readProductSource() {
  const files = (
    await Promise.all(
      codeRoots.map((root) => walk(path.join(projectRoot, root))),
    )
  )
    .flat()
    .filter(
      (filename) =>
        (codeExtensions.has(path.extname(filename)) &&
          !/\.(?:test|spec)\.tsx?$/.test(filename)) ||
        mediaManifests.has(filename),
    );
  return (
    await Promise.all(files.map((filename) => fs.readFile(filename, 'utf8')))
  ).join('\n');
}

function publishRelativePath(sourceFilename) {
  const relative = path.relative(sourceRoot, sourceFilename);
  const extension = path.extname(relative).toLowerCase();
  return rasterExtensions.has(extension)
    ? `${relative.slice(0, -extension.length)}.webp`
    : relative;
}

function isReferenced(relative, productSource, referencedFilenames) {
  const normalized = relative.split(path.sep).join('/');
  return (
    productSource.includes(`/${normalized}`) ||
    referencedFilenames.has(path.basename(normalized))
  );
}

async function prepareAsset(sourceFilename, outputFilename) {
  await fs.mkdir(path.dirname(outputFilename), { recursive: true });
  if (!rasterExtensions.has(path.extname(sourceFilename).toLowerCase())) {
    await fs.copyFile(sourceFilename, outputFilename);
    return;
  }

  const relative = publishRelativePath(sourceFilename);
  let bounds = { width: maximumWidth };
  if (relative.startsWith('images/articles/')) {
    // The blog column is at most 720px. Paired flour photographs share that column.
    const paired = relative.startsWith('images/articles/flour-blend/') &&
      ['rice-flour', 'corn-flour', 'potato-starch', 'flour-layers'].includes(path.basename(relative, '.webp'));
    bounds = paired ? { width: 720, height: 720, fit: 'inside' } : { width: 720 };
  } else if (relative.startsWith('media/recipes/crepes-nalysnyky/')) {
    bounds = { width: relative.endsWith('/plated-3397.webp') ? 1200 : 720 };
  } else if (relative.startsWith('media/recipes/crepes-sushi/')) {
    bounds = { width: relative.endsWith('/rolls-closeup-3364.webp') ? 1200 : 480 };
  } else if (relative.startsWith('media/recipes/christmas-ginger-cookies/steps/')) {
    bounds = { width: 720, height: 720, fit: 'inside' };
  } else if (relative.startsWith('media/recipes/banana-bread/author/')) {
    // Keep detail and Cook Mode photos sharp at twice their display width.
    bounds = { width: 960, height: 720, fit: 'cover' };
  } else if (relative === 'images/recipes/milk-pancakes-powder-linen-v1.webp') {
    bounds = { width: 1200 };
  } else if (relative.startsWith('media/recipes/pancakes/steps/')) {
    // In the portrait dry-ingredient photo the bowl sits below the centre.
    const position = relative.endsWith('/dry-3075.webp') ? 'south' : 'centre';
    bounds = { width: 640, height: 480, fit: 'cover', position };
  }
  await sharp(sourceFilename)
    .rotate()
    .resize({ ...bounds, withoutEnlargement: true })
    .webp({ quality: webpQuality, effort: 6, smartSubsample: true })
    .toFile(outputFilename);
}

function formatMiB(bytes) {
  return `${(bytes / 1024 / 1024).toFixed(2)} MiB`;
}

const productSource = await readProductSource();
// Helpers may build a path from a filename. Match the whole filename so that
// apple-banana-fritters-card-v1.webp cannot select banana-fritters-card-v1.webp.
// Fully qualified URLs identify one asset. Only relative references may need
// the basename fallback when a helper supplies the directory.
const relativeSource = productSource.replace(
  /(['"`])\/(?:images|media|social)\/[\w./-]+\.(?:webp|mp4)\1/g,
  '',
);
const referencedFilenames = new Set(relativeSource.match(/[\w.-]+\.(?:webp|mp4)\b/g) ?? []);
const oldRasterReferences =
  productSource.match(
    /\/(?:images|media|social)\/[^'"`\s)]+\.(?:png|jpe?g)/gi,
  ) ?? [];
if (oldRasterReferences.length) {
  throw new Error(
    `Use generated .webp URLs in product code:\n${[...new Set(oldRasterReferences)].join('\n')}`,
  );
}

const sourceFiles = (await walk(sourceRoot)).filter((filename) =>
  sourceExtensions.has(path.extname(filename).toLowerCase()),
);

// A read-only inventory for future cleanup. Unreferenced website files may still
// be inputs to a publication or an editing master; this is not a deletion list.
if (process.argv.includes('--audit')) {
  const inventory = await Promise.all(
    sourceFiles.map(async (filename) => ({
      source: path.relative(projectRoot, filename),
      publicPath: `/${publishRelativePath(filename)}`,
      referenced: isReferenced(publishRelativePath(filename), productSource, referencedFilenames),
      bytes: (await fs.stat(filename)).size,
    })),
  );
  console.log(
    JSON.stringify(
      {
        sourceCount: inventory.length,
        sourceBytes: inventory.reduce((sum, asset) => sum + asset.bytes, 0),
        referencedCount: inventory.filter((asset) => asset.referenced).length,
        unreferenced: inventory.filter((asset) => !asset.referenced),
      },
      null,
      2,
    ),
  );
  process.exit(0);
}

for (const root of generatedRoots) {
  await fs.rm(path.join(publicRoot, root), { recursive: true, force: true });
}

let generatedBytes = 0;
let generatedCount = 0;
let skippedCount = 0;
for (const sourceFilename of sourceFiles) {
  const relative = publishRelativePath(sourceFilename);
  if (!isReferenced(relative, productSource, referencedFilenames)) {
    skippedCount += 1;
    continue;
  }
  const outputFilename = path.join(publicRoot, relative);
  await prepareAsset(sourceFilename, outputFilename);
  generatedBytes += (await fs.stat(outputFilename)).size;
  generatedCount += 1;
}

// Search-only crops are derived from the same approved hero; never enlarge sources.
const searchImages = JSON.parse(
  await fs.readFile(
    path.join(projectRoot, 'content/recipes/search-images.json'),
    'utf8',
  ),
);
for (const { source, images } of Object.values(searchImages)) {
  const sourceFilename = sourceFiles.find(
    (filename) => publishRelativePath(filename) === source.slice(1),
  );
  if (!sourceFilename)
    throw new Error(`Missing source for SEO crops: ${source}`);
  const metadata = await sharp(sourceFilename).rotate().metadata();
  const rotated = [5, 6, 7, 8].includes(metadata.orientation);
  const width = rotated ? metadata.height : metadata.width;
  const height = rotated ? metadata.width : metadata.height;
  for (const image of images) {
    if (width < image.width || height < image.height)
      throw new Error(`SEO crop would enlarge ${source}: ${image.url}`);
    const output = path.join(publicRoot, image.url.slice(1));
    await fs.mkdir(path.dirname(output), { recursive: true });
    await sharp(sourceFilename)
      .rotate()
      .resize(image.width, image.height, {
        fit: 'cover',
        position: 'centre',
        withoutEnlargement: true,
      })
      .webp({ quality: webpQuality, effort: 6, smartSubsample: true })
      .toFile(output);
    generatedBytes += (await fs.stat(output)).size;
    generatedCount += 1;
  }
}

const literalReferences = [
  ...productSource.matchAll(
    /['"`](\/(?:images|media|social)\/[^'"`$\s)]+)['"`]/g,
  ),
].map((match) => match[1]);
const missing = [];
for (const reference of new Set(literalReferences)) {
  try {
    await fs.access(path.join(publicRoot, reference.slice(1)));
  } catch {
    missing.push(reference);
  }
}
if (missing.length) {
  throw new Error(
    `Missing generated media for product references:\n${missing.join('\n')}`,
  );
}
if (generatedBytes > publishBudgetBytes) {
  throw new Error(
    `Generated media is ${formatMiB(generatedBytes)}; keep it under ${formatMiB(publishBudgetBytes)}.`,
  );
}

console.log(
  `Prepared ${generatedCount} referenced media files (${formatMiB(generatedBytes)}); ` +
    `left ${skippedCount} source files out of the publish bundle.`,
);
