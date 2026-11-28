import assert from 'node:assert/strict';
import test from 'node:test';
import {
  createRecipeCookIngredients,
  createRecipeCookIngredientSections,
  createRecipeCookSteps,
  isRecipeCookModeAvailable,
} from './cook-mode-adapter.ts';
import { getRecipeContent } from './registry.ts';
import {
  applyRecipeContentConfiguration,
  parseRecipeContentConfiguration,
  recipeAssistantConfiguration,
} from './recipe-content-configuration.ts';

void test('banana bread is cookable with five steps and the confirmed baking timer', () => {
  for (const locale of ['uk', 'en', 'es'] as const) {
    const content = getRecipeContent('banana-bread', locale)!;
    assert.equal(isRecipeCookModeAvailable(content), true);
    const steps = createRecipeCookSteps(content, locale);
    assert.equal(steps.length, 5);
    assert.deepEqual(
      steps[0].ingredients.map((item) => item.id),
      ['butter', 'sugar'],
    );
    assert.deepEqual(
      steps[2].ingredients.map((item) => item.id),
      ['flour', 'baking-powder', 'salt', 'walnuts', 'raisins'],
    );
    assert.deepEqual(steps[3].timerOptionsSeconds, [2400]);
    assert.deepEqual(steps[4].timerOptionsSeconds, [600]);
  }
});

void test('concise detailed cookies preserve chilling/baking timers and omit removed ingredients', () => {
  for (const locale of ['uk', 'en', 'es'] as const) {
    const content = getRecipeContent('crinkle-cookies', locale)!;
    const steps = createRecipeCookSteps(content, locale);
    const step = (id: string) => steps.find(({ stepIds }) => stepIds.includes(id))!;
    assert.equal(steps.length, 9);
    assert.deepEqual(
      step('beat-wet').ingredients.map((item) => item.id),
      ['eggs', 'sugar', 'butter'],
    );
    assert.deepEqual(
      step('mix-dry').ingredients.map((item) => item.id),
      ['cocoa', 'flour', 'baking-powder'],
    );
    assert.deepEqual(
      step('chill-dough').timerOptionsSeconds,
      [7200, 86400],
    );
    assert.ok(step('chill-dough').timerOptionLabels?.[86400]);
    assert.deepEqual(step('bake-cookies').timerOptionsSeconds, [480, 600]);
    assert(
      steps
        .flatMap((step) => step.ingredients)
        .every((item) => item.id !== 'orange-zest'),
    );
  }
});

void test('carrot cake preserves aligned localized steps, ingredients and the baking timer', () => {
  for (const locale of ['uk', 'en', 'es'] as const) {
    const content = getRecipeContent('carrot-cake', locale)!;
    const steps = createRecipeCookSteps(content, locale);
    assert.equal(content.evidence?.status, 'tested');
    assert.equal(content.versionId, 'carrot-cake-v2');
    assert.equal(steps.length, 6);
    assert.deepEqual(steps[0].timerOptionsSeconds, [300]);
    assert.deepEqual(steps[1].ingredients.map(item => item.id), ['butter', 'carrots', 'oil', 'eggs', 'sugar']);
    assert.deepEqual(steps[2].stepIds, ['mix-dry']);
    assert.deepEqual(steps[4].timerOptionsSeconds, [3600]);
    assert.deepEqual(steps[5].timerOptionsSeconds, [1800, 2400]);
    assert.deepEqual(steps.map(step => step.media?.length ?? 0), [2, 3, 0, 3, 2, 0]);
  }
});

void test('crepes Cook Mode preserves Ukrainian step copy and media from the recipe source', () => {
  const content = getRecipeContent('crepes', 'uk');
  assert.ok(content);

  const steps = createRecipeCookSteps(content, 'uk');
  assert.equal(steps.length, 7);
  assert.equal(steps[0].title, 'Збийте густу основу');
  assert.equal(content.evidence?.status, 'tested');
  assert.equal(steps[0].media?.length, 1);
  assert.equal(steps[0].media?.[0].id, 'pdf-v6-base');
  assert.deepEqual(steps[1].stepIds, ['add-milk']);
  assert.match(steps[1].instructions[0], /15–20/);
  assert.deepEqual(steps[1].timerOptionsSeconds, [900, 1200]);
  assert.ok(steps.every((step) => step.media?.length === 1));
  assert.equal(steps[5].media?.[0].id, 'pdf-v6-edge');
});

void test('crepes Cook Mode resolves Spanish content through the same adapter', () => {
  const content = getRecipeContent('crepes', 'es');
  assert.ok(content);

  const steps = createRecipeCookSteps(content, 'es');
  assert.equal(steps[0].title, 'Bate la masa sin grumos');
  assert.equal(steps[0].media?.[0].id, 'pdf-v6-base');
  assert.equal(steps[6].title, 'Dale la vuelta');
});

void test('crepes Cook Mode uses the same 2x quantities and calculated configuration', () => {
  const base = getRecipeContent('crepes', 'en')!;
  const configuration = parseRecipeContentConfiguration(
    '?mode=scale&scale=2',
    base,
    'flour',
  );
  const configured = applyRecipeContentConfiguration(base, configuration, 'en');
  const allIngredients = createRecipeCookIngredients(configured, 'en');
  const steps = createRecipeCookSteps(configured, 'en');
  assert.deepEqual(
    recipeAssistantConfiguration('crepes', configured, configuration),
    {
      kind: 'adjusted',
      geometryId: 'round-pan-24-cm',
      quantityAdjustment: { mode: 'batchScale', factor: 2 },
    },
  );
  assert.equal(
    allIngredients.find((ingredient) => ingredient.id === 'eggs')?.primary,
    '10 pcs',
  );
  assert.equal(
    allIngredients.find((ingredient) => ingredient.id === 'flour')?.primary,
    '280 g',
  );
  assert.equal(
    steps[0].ingredients.find((ingredient) => ingredient.id === 'eggs')
      ?.primary,
    '10 pcs',
  );
});

void test('lazy dumplings Cook Mode follows the seven PDF steps and preserves the rest timer', () => {
  for (const locale of ['uk', 'en', 'es'] as const) {
    const content = getRecipeContent('lazy-dumplings', locale)!;
    const steps = createRecipeCookSteps(content, locale);
    assert.equal(steps.length, 7);
    assert.deepEqual(steps.map(step => step.title), content.steps.map(step => step.title));
    assert.equal(content.evidence?.status, 'tested');
    assert.deepEqual(steps[1].timerOptionsSeconds, [900, 1200]);
    assert.deepEqual(steps[0].ingredients.map(item => item.id), ['cottage-cheese', 'eggs', 'flour', 'tapioca', 'sugar']);
    assert.deepEqual(steps[6].stepIds, ['cook-frozen']);
  }
});

void test('tested cottage-cheese waffles keep five concise steps, ingredients and timers', () => {
  const content = getRecipeContent('cottage-cheese-waffles', 'uk');
  assert.ok(content);

  const steps = createRecipeCookSteps(content, 'uk');
  assert.equal(steps.length, 5);
  assert.equal(content.evidence?.status, 'tested');
  assert.equal(steps[0].title, 'Збийте основу');
  assert.match(content.steps[0].body, /йогурт, цукор, сіль і ваніль/);
  assert.deepEqual(
    steps[0].ingredients.map((ingredient) => ingredient.id),
    ['cottage-cheese', 'eggs', 'yogurt', 'sugar', 'salt', 'vanilla'],
  );
  assert.equal(steps[1].title, 'Додайте масло або олію');
  assert.equal(
    content.steps[1].body,
    'Тонкою цівкою вливаю олію або розтоплене вершкове масло й обережно перемішую.',
  );
  assert.deepEqual(
    steps[1].ingredients.map((ingredient) => ingredient.id),
    ['oil'],
  );
  assert.deepEqual(steps[2].stepIds, ['mix-dry']);
  assert.deepEqual(
    steps[2].ingredients.map((ingredient) => ingredient.id),
    ['flour', 'corn-starch', 'baking-powder'],
  );
  assert.equal(steps[0].media?.length, 2);
  assert.equal(steps[2].media?.length, 2);
  assert.equal(steps[4].media?.length, 1);
  assert.deepEqual(
    steps.flatMap((step) => step.media?.map((item) => item.id) ?? []),
    [
      'ingredients-before-blending',
      'blended-base',
      'add-dry-ingredients',
      'mixed-batter',
      'served-waffles',
    ],
  );
  assert.deepEqual(
    steps.flatMap((step) => step.media?.map((item) => item.src.split('/').at(-1)) ?? []),
    [
      'step-01-ingredients-before-blending-2951.webp',
      'step-01-blended-base-2954-still.webp',
      'step-03-dry-ingredients-2952.webp',
      'step-03-mixed-batter-2955-bright.webp',
      'step-05-served-waffles-2965.webp',
    ],
  );
  assert(steps.every((step) => !step.checkpoint));
  assert.equal(content.steps[3].meta, '7–10 хв');
  assert.equal(content.steps[3].timeBesideNumber, true);
  assert.deepEqual(steps[3].timerOptionsSeconds, [420, 600]);
  assert.match(content.steps[2].body, /збиваю блендером.*густе й однорідне/);
  assert.equal(steps[4].title, 'Спечіть вафлі');
  assert.equal(content.steps[4].meta, '5–7 хв на вафлю');
  assert.equal(content.steps[4].timeBesideNumber, true);
  assert.deepEqual(steps[4].timerOptionsSeconds, [300, 420]);
});

void test('fruit sponge roll Cook Mode keeps Ukrainian guidance and step ingredients', () => {
  const content = getRecipeContent('fruit-sponge-roll', 'uk');
  assert.ok(content);

  const steps = createRecipeCookSteps(content, 'uk');
  assert.equal(steps.length, 10);
  assert.deepEqual(
    steps[0].ingredients.map((ingredient) => ingredient.id),
    ['eggs', 'sugar-sponge', 'salt'],
  );
  assert.match(steps[0].checkpoint ?? '', /широкою стрічкою/i);
  assert.deepEqual(
    steps[1].ingredients.map((ingredient) => ingredient.id),
    ['oil', 'water', 'flour'],
  );
  assert.deepEqual(
    steps[4].ingredients.map((ingredient) => ingredient.id),
    ['jam'],
  );
  assert.deepEqual(steps[3].ingredients, []);
  assert.deepEqual(steps.slice(0, 4).map((step) => step.media?.map((item) => item.id)), [
    ['eggs-and-sugar', 'whipped-eggs'],
    ['mixing-batter', 'finished-batter'],
    ['lined-tray', 'batter-on-tray', 'baked-sponge'],
    ['release-sponge', 'roll-warm-sponge', 'wrap-to-cool'],
  ]);
  assert.deepEqual(
    steps[7].ingredients.map((ingredient) => ingredient.id),
    ['ganache-chocolate', 'ganache-cream'],
  );
  assert.deepEqual(steps[2].timerOptionsSeconds, [900, 1200]);
  assert.deepEqual(steps[7].timerOptionsSeconds, [120, 180]);
  assert.equal(steps[8].media?.[0]?.id, 'fruit-roll-glaze');
  assert.equal(steps[9].media?.[0]?.id, 'fruit-roll-slice');
  assert.equal(steps[9].timerSeconds, 7200);
});

void test('sponge cake Cook Mode separates sugar for whites and yolks', () => {
  const content = getRecipeContent('sponge-cake', 'uk');
  assert.ok(content);

  const steps = createRecipeCookSteps(content, 'uk');
  assert.equal(steps.length, 5);
  assert.deepEqual(
    steps[0].ingredients.map((ingredient) => ingredient.id),
    ['eggs', 'sugar-whites'],
  );
  assert.deepEqual(
    steps[1].ingredients.map((ingredient) => ingredient.id),
    ['sugar-yolks'],
  );
  assert.deepEqual(
    steps[2].ingredients.map((ingredient) => ingredient.id),
    ['corn-starch', 'tapioca', 'flour'],
  );
  assert.equal(steps[0].media?.[0]?.id, 'sponge-whipped-whites-v1');
  assert.equal(steps[3].media?.[0]?.id, 'sponge-batter-round-foil-v2');
  assert.deepEqual(steps[3].timerOptionsSeconds, [2400, 3000]);
  assert.deepEqual(steps[4].timerOptionsSeconds, [600, 900]);
  assert.deepEqual(steps[4].stepIds, ['cool-and-slice']);
  assert.deepEqual(steps[4].ingredients, []);
});

void test('banana pancakes Cook Mode keeps Mix B ingredients, cues and photography', () => {
  const content = getRecipeContent('banana-fritters', 'uk');
  assert.ok(content);

  const steps = createRecipeCookSteps(content, 'uk');
  assert.equal(steps.length, 4);
  assert.deepEqual(
    steps[0].ingredients.map((ingredient) => ingredient.id),
    ['bananas', 'eggs', 'greek-yogurt', 'butter', 'vanilla'],
  );
  assert.deepEqual(
    steps[1].ingredients.map((ingredient) => ingredient.id),
    ['flour', 'baking-powder', 'salt', 'sugar'],
  );
  assert.equal(steps[0].media?.[0]?.id, 'banana-pancakes-mashed-bananas-v1');
  assert.equal(steps[0].media?.[1]?.id, 'banana-pancakes-wet-mixture-v1');
  assert.equal(steps[1].media?.[0]?.id, 'banana-pancakes-lumpy-batter-v1');
  assert.equal(steps[2].media?.[0]?.id, 'banana-pancakes-portioned-batter');
  assert.deepEqual(
    steps[3].media?.map((item) => item.id),
    [
      'banana-pancakes-flip-cue-author-v1',
      'banana-pancakes-finished-pan-author-v1',
    ],
  );
  assert.equal(steps[3].timerOptionsSeconds, undefined);
});

void test('apple-banana Cook Mode uses banana instead of added sweetener', () => {
  const content = getRecipeContent('apple-banana-fritters', 'uk');
  assert.ok(content);

  const steps = createRecipeCookSteps(content, 'uk');
  assert.equal(steps.length, 7);
  assert.deepEqual(
    steps[0].ingredients.map((ingredient) => ingredient.id),
    ['apples', 'banana'],
  );
  assert.deepEqual(
    steps[1].ingredients.map((ingredient) => ingredient.id),
    ['egg', 'kefir-or-yogurt', 'banana'],
  );
  assert(
    !steps.some((step) =>
      step.ingredients.some((item) => item.id === 'sweetener'),
    ),
  );
  assert.match(steps[6].tip ?? '', /банан швидко підрум’янюється/i);
});

void test('profiterole Cook Mode preserves the author’s photo sequence and cream quantities', () => {
  const content = getRecipeContent('eclairs', 'uk')!;
  const steps = createRecipeCookSteps(content, 'uk');
  assert.equal(steps.length, 14);
  const photos = steps.flatMap((step) => step.media ?? []);
  assert.equal(photos.length, 20);
  assert.deepEqual(photos.map((photo) => photo.id), content.steps.flatMap((step) => step.media ?? []).map((photo) => photo.id));
  assert(photos.every((photo) => photo.src.includes('/eclairs/author-2026-10-31/') && photo.fit === 'cover'));
  assert.deepEqual(steps.find((step) => step.stepIds.includes('condensed-milk-cream'))?.ingredients.map((i) => i.id),
    ['filling-butter', 'condensed-milk']);
});

void test('both profiterole oven phases are available without scaling their duration', () => {
  for (const locale of ['uk', 'en', 'es'] as const) {
    const content = getRecipeContent('eclairs', locale)!;
    const configured = applyRecipeContentConfiguration(
      content,
      { kind: 'adjusted', scaleFactor: 2 },
      locale,
    );
    const bake = createRecipeCookSteps(configured, locale).find((step) =>
      step.stepIds.includes('bake'),
    )!;
    assert.deepEqual(bake.timerOptionsSeconds, [600, 900]);
    assert.equal(bake.timerSeconds, 600);
    assert.match(bake.timerOptionLabels![600], /200°C/);
    assert.match(bake.timerOptionLabels![900], /180°C/);
  }
});

void test('Cook drawer groups retain every scaled ingredient and localized section title', () => {
  for (const locale of ['uk', 'en', 'es'] as const) {
    const content = applyRecipeContentConfiguration(
      getRecipeContent('gluten-free-napoleon', locale)!,
      { kind: 'adjusted', scaleFactor: 2 },
      locale,
    );
    const sections = createRecipeCookIngredientSections(content, locale);
    assert.deepEqual(
      sections.map(({ title }) => title),
      content.ingredientSections.map(({ title }) => title),
    );
    assert.deepEqual(
      sections.flatMap(({ items }) => items),
      createRecipeCookIngredients(content, locale),
    );
    assert.ok(sections.length > 1);
  }
});

void test('cinnamon-roll Cook Mode keeps baking and finishing as separate steps', () => {
  const content = getRecipeContent('cinnamon-rolls', 'uk');
  assert.ok(content);

  const steps = createRecipeCookSteps(content, 'uk');
  assert.equal(steps.length, 9);
  assert.match(steps[0].checkpoint ?? '', /бульбашки|піна/i);
  assert.equal(steps[0].media?.[0]?.id, 'cinnamon-rolls-activated-yeast-v1');
  assert.deepEqual(steps[6].timerOptionsSeconds, [2400, 3600]);
  assert.equal(steps[6].media?.[0]?.id, 'cinnamon-rolls-second-proof-v1');
  assert.match(steps[7].instructions[0] ?? '', /Випікайте при 180°C/i);
  assert.equal(steps[7].timerSeconds, 1200);
  assert.equal(steps[7].media?.[0]?.id, 'cinnamon-rolls-lightly-golden-v1');
  assert.equal(steps[8].title, 'Додайте обране покриття');
  assert.equal(steps[8].media?.[0]?.id, 'cinnamon-rolls-cream-cheese-glaze-v1');
  assert.deepEqual(
    steps[8].ingredients.map((ingredient) => ingredient.id),
    ['cream-cheese', 'icing-sugar', 'glaze-water'],
  );
});

void test('keeps the author prune-cake revision, spoon weights and baking timers aligned in every locale', () => {
  for (const locale of ['uk', 'en', 'es'] as const) {
    const content = getRecipeContent('prune-cake', locale)!;
    assert.equal(content.versionId, 'prune-cake-24cm-v2');
    assert.equal(isRecipeCookModeAvailable(content), true);
    const steps = createRecipeCookSteps(content, locale);
    assert.equal(steps.length, 11);
    assert.deepEqual(steps[0].stepIds, ['prepare-pan']);
    assert.deepEqual(
      steps.find((step) => step.stepIds.includes('bake-covered'))
        ?.timerOptionsSeconds,
      [1800],
    );
    assert.deepEqual(
      steps.find((step) => step.stepIds.includes('bake-uncovered'))
        ?.timerOptionsSeconds,
      [1200],
    );
    assert(
      steps
        .find((step) => step.stepIds.includes('make-cream'))
        ?.ingredients.some((item) => item.id === 'cream-lemon-juice'),
    );
    const doubled = applyRecipeContentConfiguration(
      content,
      parseRecipeContentConfiguration('mode=scale&scale=2', content),
      locale,
    )!;
    const ingredients = doubled.ingredientSections.flatMap(
      (section) => section.ingredients,
    );
    for (const [id, grams] of [
      ['greek-yogurt', 400],
      ['sweetened-condensed-milk', 140],
      ['cocoa', 130],
    ] as const) {
      const quantity = ingredients.find((item) => item.id === id)!.quantity;
      assert.deepEqual(quantity.base, {
        kind: 'exact',
        value: grams,
        unit: 'g',
      });
      assert.deepEqual(quantity.equivalent, {
        kind: 'exact',
        value: 10,
        unit: 'tbsp',
      });
    }
    assert.equal(doubled.evidence?.status, 'calculated');
  }
});
