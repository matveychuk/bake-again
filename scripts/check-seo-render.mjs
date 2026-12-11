import assert from 'node:assert/strict';

const origin = process.env.SEO_CHECK_URL ?? 'http://localhost:3011';
const expectedVerification = process.env.SEO_EXPECT_VERIFICATION;
const request = (path, options = {}) =>
  fetch(new URL(path, origin), {
    redirect: 'manual',
    signal: AbortSignal.timeout(30_000),
    ...options,
  });
const attr = (tag, name) =>
  tag.match(new RegExp(`\\b${name}="([^"]*)"`, 'i'))?.[1];
const meta = (html, name) =>
  [...html.matchAll(/<meta\b[^>]*>/gi)]
    .map((match) => match[0])
    .find(
      (tag) => attr(tag, 'name') === name || attr(tag, 'property') === name,
    );
const link = (html, language) =>
  [...html.matchAll(/<link\b[^>]*>/gi)]
    .map((match) => match[0])
    .find((tag) => attr(tag, 'hreflang') === language);
const schemas = (html) =>
  [
    ...html.matchAll(
      /<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi,
    ),
  ].map((match) => JSON.parse(match[1]));
const decode = (text) =>
  text
    .replaceAll('&amp;', '&')
    .replaceAll('&#x27;', "'")
    .replaceAll('&#39;', "'")
    .replaceAll('&quot;', '"')
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>');
const checkVerification = (html) => {
  const value = meta(html, 'google-site-verification');
  if (expectedVerification)
    assert.equal(attr(value ?? '', 'content'), expectedVerification);
  else assert.equal(value, undefined);
};

for (const [language, target, cookie] of [
  [null, 'en'],
  ['uk-UA,uk;q=0.9,en;q=0.5', 'uk'],
  ['es-ES,es;q=0.9', 'es'],
  ['en-GB', 'en'],
  ['de-DE', 'en'],
  ['en-GB', 'es', 'ba_locale=es'],
]) {
  const response = await request('/?campaign=seo', {
    headers: { ...(language && { 'Accept-Language': language }), ...(cookie && { Cookie: cookie }) },
  });
  assert.equal(response.status, 307);
  const location = new URL(response.headers.get('location'), origin);
  assert.equal(location.pathname, `/${target}`);
  assert.equal(location.search, '?campaign=seo');
  assert.ok(
    response.headers.get('vary')?.toLowerCase().includes('accept-language'),
  );
  assert.match(response.headers.get('cache-control') ?? '', /no-store/);
}
const sitemapResponse = await request('/sitemap.xml');
assert.equal(sitemapResponse.status, 200);
const sitemap = await sitemapResponse.text();
const entries = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(
  (match) => match[1],
);
assert.equal(entries.length, 101);
const pancakePaths = [
  '/uk/recipes/bezghliutenovi-pankeiky-na-molotsi',
  '/en/recipes/fluffy-gluten-free-pancakes',
  '/es/recipes/tortitas-americanas-sin-gluten',
];
const cookiePaths = [
  '/uk/recipes/rizdviane-imbyrne-pechyvo-bez-hliutenu',
  '/en/recipes/christmas-ginger-cookies',
  '/es/recipes/galletas-navidenas-de-jengibre-sin-gluten',
];
const salmonPath = '/uk/recipes/malosolnyi-losos';
const filledCrepeImages = new Map([
  ...['/uk/recipes/nalysnyky-z-syrom-i-rodzynkamy', '/en/recipes/gluten-free-ukrainian-cheese-crepes', '/es/recipes/crepes-sin-gluten-rellenos-de-queso-y-pasas']
    .map(path => [path, '/media/recipes/crepes-nalysnyky/plated-3397.webp']),
  ...['/uk/recipes/mlyntsevi-roly-z-ryboiu-ta-manho', '/en/recipes/gluten-free-sushi-crepe-rolls-with-salmon', '/es/recipes/rollitos-de-crepes-sin-gluten-con-salmon']
    .map(path => [path, '/media/recipes/crepes-sushi/rolls-closeup-3364.webp']),
]);
const isUkBlogPath = (path) => path === '/uk/blog' || path.startsWith('/uk/blog/');
for (const entry of entries) {
  const path = new URL(entry.match(/<loc>(.*?)<\/loc>/)[1]).pathname;
  if (isUkBlogPath(path) || path === salmonPath) {
    if (path === salmonPath) assert.match(entry, /<lastmod>2026-12-12/);
    else assert.doesNotMatch(entry, /<lastmod>/);
    assert.match(entry, /hreflang="uk"/);
    assert.doesNotMatch(entry, /hreflang="(?:en|es|x-default)"/);
  } else {
    assert.match(entry, /<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/);
    assert.match(entry, /hreflang="x-default" href="https:\/\/bakeagain\.com\/en(?:\/|")/);
  }
  assert.ok(
    !/\/(saved|shopping-list|account|api|drafts|cook)(\/|<)/.test(entry),
  );
}
const slugs = {
  uk: 'bezghliutenovyi-napoleon',
  en: 'gluten-free-napoleon-cake',
  es: 'tarta-napoleon-sin-gluten',
};
const homeCopy = {
  uk: ['Перевірені рецепти без глютену — Bake Again', 'Показую, на якій суміші печу, яким має бути тісто й як зрозуміти, що випічка готова.'],
  es: ['Recetas sin gluten que he probado en casa — Bake Again', 'Te enseño qué mezcla de harinas uso, qué textura debe tener la masa y cómo reconocer el punto de cocción.'],
  en: ['Tried-and-tested gluten-free recipes — Bake Again', 'I show you which flour blend I use, what the dough or batter should look like, and how to tell when your bake is ready.'],
};
const cleanPhoto = '/images/seo/bake-again-napoleon-cut-v1.webp';
const site = 'https://bakeagain.com';
const content = (head, name) => decode(attr(meta(head, name) ?? '', 'content') ?? '');
function checkSharePhoto(head, path) {
  assert.equal(content(head, 'og:image'), site + path);
  assert.equal(content(head, 'twitter:image'), site + path);
  assert.ok(content(head, 'og:image:alt'));
  assert.equal(content(head, 'twitter:image:alt'), content(head, 'og:image:alt'));
  assert.equal(content(head, 'twitter:card'), 'summary_large_image');
}
async function checkWebp(path, captioned) {
  for (const method of ['GET', 'HEAD']) {
    const response = await request(path, { method, headers: { 'User-Agent': 'Googlebot' } });
    assert.equal(response.status, 200, path);
    assert.equal(response.headers.get('content-type'), 'image/webp', path);
    assert.equal(response.headers.get('x-robots-tag'), captioned ? 'googlebot: noindex' : null, path);
    const bytes = Buffer.from(await response.arrayBuffer());
    if (method === 'GET') {
      assert.equal(bytes.toString('ascii', 0, 4), 'RIFF', path);
      assert.equal(bytes.toString('ascii', 8, 12), 'WEBP', path);
    } else assert.equal(bytes.length, 0, path);
  }
}
let recipePages = 0;
for (const entry of entries) {
  const path = new URL(entry.match(/<loc>(.*?)<\/loc>/)[1]).pathname;
  const response = await request(path);
  assert.equal(response.status, 200, path);
  const html = await response.text();
  const head = html.slice(0, html.indexOf('</head>'));
  assert.ok(head.toLowerCase().includes(isUkBlogPath(path) || path === salmonPath ? 'hreflang="uk"' : 'hreflang="x-default"'), path);
  checkVerification(head);
  if (path.includes('/recipes/')) {
    const recipe = schemas(html).find((schema) => schema['@type'] === 'Recipe');
    assert.ok(recipe, path);
    assert.equal(
      recipe.description,
      decode(attr(meta(head, 'description'), 'content')),
    );
    assert.equal(attr(meta(head, 'og:type'), 'content'), 'article');
    assert.equal(recipe.suitableForDiet, 'https://schema.org/GlutenFreeDiet');
    assert.ok(recipe.author.name && recipe.author.url);
    assert.ok(recipe.dateModified, path);
    if (pancakePaths.includes(path)) {
      assert.equal(recipe.datePublished, '2026-12-10');
      assert.equal(recipe.totalTime, 'PT50M');
      assert.match(recipe.recipeYield, /15/);
    } else if (filledCrepeImages.has(path) || path === salmonPath) {
      assert.equal(recipe.datePublished, '2026-12-12');
    } else {
      assert.ok(!('datePublished' in recipe));
    }
    for (const forbidden of ['aggregateRating', 'review', 'nutrition'])
      assert.ok(!(forbidden in recipe));
    if (cookiePaths.includes(path)) {
      assert.equal(recipe.prepTime, 'PT40M');
      assert.deepEqual(recipe.image, ['https://bakeagain.com/images/recipes/christmas-ginger-cookies-hero-v2.webp']);
      recipePages++;
      continue;
    }
    if (filledCrepeImages.has(path) || path === salmonPath) {
      assert.deepEqual(recipe.image, path === salmonPath ? undefined : [site + filledCrepeImages.get(path)]);
      recipePages++;
      continue;
    }
    const expectedCrops = ['4x3', '16x9'];
    if (recipe.image.some((url) => /^\/images\/seo\/(?:milk-pancakes|banana-bread|lazy-dumplings|crinkle-cookies|carrot-cake|cottage-cheese-waffles|apple-fritters)-/.test(new URL(url).pathname))) {
      expectedCrops.push('1x1');
    }
    assert.equal(recipe.image.length, expectedCrops.length, path);
    for (const crop of expectedCrops)
      assert.ok(recipe.image.some((url) => url.endsWith(`-${crop}.webp`)), `${path} ${crop}`);
    recipePages++;
  }
}
assert.equal(recipePages, 85);
for (const [locale, slug] of Object.entries(slugs)) {
  const html = await (await request(`/${locale}/recipes/${slug}`)).text();
  assert.equal(
    attr(link(html, 'x-default'), 'href'),
    `https://bakeagain.com/en/recipes/${slugs.en}`,
  );
  const recipe = schemas(html).find((schema) => schema['@type'] === 'Recipe');
  assert.equal(recipe.prepTime, 'PT2H');
  const expected = {
    uk: 'борошно для підпилу — за потреби',
    en: 'flour for dusting, as needed',
    es: 'harina para espolvorear, al gusto',
  }[locale];
  assert.ok(recipe.recipeIngredient.includes(expected));
  for (const image of recipe.image) {
    const result = await request(new URL(image).pathname);
    assert.equal(result.status, 200, image);
    assert.match(result.headers.get('content-type'), /image\/webp/);
  }
  checkSharePhoto(html, '/media/recipes/gluten-free-napoleon/hero-img-2359-crop-v1.webp');
  const response = await request(`/${locale}`, { headers: { Cookie: 'ba_locale=en', 'Accept-Language': 'es' } });
  assert.equal(response.status, 200);
  assert.equal(response.headers.get('x-robots-tag'), null);
  const home = await response.text();
  const head = home.split('</head>')[0];
  const [title, description] = homeCopy[locale];
  assert.equal(attr(home.match(/<html\b[^>]*>/i)[0], 'lang'), locale);
  assert.equal(decode(head.match(/<title>(.*?)<\/title>/s)[1]), title);
  for (const name of ['og:title', 'twitter:title']) assert.equal(content(head, name), title);
  for (const name of ['description', 'og:description', 'twitter:description']) assert.equal(content(head, name), description);
  const card = `/social/bake-again-home-${locale}-v5.webp`;
  checkSharePhoto(head, card);
  assert.equal(content(head, 'og:image:width'), '1200');
  assert.equal(content(head, 'og:image:height'), '630');
  assert.equal(content(head, 'og:image:type'), 'image/webp');
  assert.equal(content(head, 'robots'), 'index, follow');
  await checkWebp(card, true);
  const graph = schemas(home).find((schema) => schema['@graph'])?.['@graph'];
  assert.equal(graph?.length, 3);
  assert.ok(!JSON.stringify(graph).includes('SearchAction'));
  const page = graph.find((node) => node['@type'] === 'WebPage');
  assert.equal(page.url, site + '/' + locale);
  assert.equal(page.isPartOf['@id'], graph.find((node) => node['@type'] === 'WebSite')['@id']);
  assert.deepEqual(page.primaryImageOfPage, { '@type': 'ImageObject', url: site + cleanPhoto, width: 1200, height: 630 });
  const image = [...home.matchAll(/<img\b[^>]*>/gi)].map(([tag]) => tag).find((tag) => attr(tag, 'src') === cleanPhoto);
  assert.ok(image && attr(image, 'alt'), `visible primary image in ${locale}`);
  for (const path of ['saved', 'shopping-list', 'account']) {
    const response = await request(`/${locale}/${path}`);
    assert.equal(response.status, 200);
    const html = await response.text();
    assert.equal(attr(meta(html, 'robots'), 'content'), 'noindex, follow');
    checkVerification(html);
  }
}
const lesson = await request('/uk/urok/napoleon');
assert.equal(lesson.status, 200);
checkSharePhoto(await lesson.text(), '/media/recipes/gluten-free-napoleon/lesson-page-krok8/napoleon-rozriz-1080x1350.webp');
await checkWebp(cleanPhoto, false);
for (const path of ['/social/bake-again-share-v4.webp', '/share-image.webp', '/share-image-v4.webp']) await checkWebp(path, true);
console.log(
  `SEO render checks passed: ${recipePages} recipe pages, ${entries.length} sitemap URLs with lastmod/x-default, home graphs, 9 noindex pages, 6 language redirects, localized previews, lesson image and image indexing headers and verification ${expectedVerification ? 'present' : 'absent'}.`,
);
