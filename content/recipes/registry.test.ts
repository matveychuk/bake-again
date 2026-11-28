import assert from 'node:assert/strict';
import { easterBreadRecipe } from './easter-bread.recipe.ts';
import test from 'node:test';
import { recipeInventory } from './inventory.ts';
import { getRecipe, getRecipeContent } from './registry.ts';
import { validateRecipe } from './validate.ts';

void test('reviewed banana bread retains its formula and five concise steps in every locale', () => {
  for (const locale of ['uk', 'en', 'es'] as const) {
    const recipe = getRecipeContent('banana-bread', locale)!;
    assert.equal(recipe.presentation, 'concise');
    assert.equal(recipe.completeness, 'readyToReview');
    assert.equal(recipe.evidence?.status, 'tested');
    assert.equal(recipe.overview.timing.activeMinutes, 30);
    assert.equal(recipe.overview.timing.totalElapsedMinutes, 90);
    assert.equal(recipe.geometry?.shape, 'rectangular');
    assert.equal(recipe.geometry?.widthCm, null);
    assert.equal(recipe.geometry?.lengthCm, null);
    assert.equal(recipe.yield?.count.kind, 'exact');
    assert.equal(recipe.steps.length, 5);
    assert(!recipe.steps.some((step) => step.id === 'prepare-tin'));
    assert(recipe.steps.every((step) => !step.checkpoint && !step.meta));
    assert(
      recipe.steps
        .flatMap((step) => step.media ?? [])
        .every((item) => !item.caption && !item.title),
    );
    assert.equal(recipe.gapNote, undefined);
    assert.equal(recipe.beforeStart, undefined);
    const ingredients = recipe.ingredientSections[0].ingredients;
    for (const [id, value] of [
      ['bananas', 3],
      ['butter', 113],
      ['sugar', 150],
      ['eggs', 2],
      ['flour', 180],
      ['baking-powder', 5],
      ['salt', 3],
      ['vanilla', 0.5],
      ['walnuts', 100],
      ['raisins', 150],
    ] as const) {
      const amount = ingredients.find((item) => item.id === id)?.quantity.base;
      assert(amount?.kind === 'exact');
      assert.equal(amount.value, value);
    }
  }
});

void test('normalizes every recipe into the shared overview model', () => {
  for (const locale of ['en', 'es', 'uk'] as const) {
    for (const inventoryRecipe of recipeInventory) {
      const recipe = getRecipeContent(inventoryRecipe.id, locale);
      assert(recipe, `${inventoryRecipe.id}: missing ${locale} recipe content`);
      assert.equal(typeof recipe.overview.flour, 'string');
      assert(recipe.overview.flour.length > 0);
      assert(
        recipe.overview.difficulty === null ||
          ['easy', 'medium', 'advanced'].includes(recipe.overview.difficulty),
      );
      assert.equal(recipe.overview.yieldLabel, recipe.yield?.label ?? null);
      assert.equal(
        recipe.overview.timing.activeMinutes,
        recipe.timing?.activeMinutes ?? null,
      );
      assert.equal(
        recipe.overview.timing.totalElapsedMinutes,
        recipe.timing?.totalElapsedMinutes ?? null,
      );
      assert(!recipe.overview.timing.planningNote?.includes('{duration}'));
    }
  }
});

void test('shows localized planning guidance without inventing a total time', () => {
  for (const locale of ['en', 'es', 'uk'] as const) {
    const cookies = getRecipeContent('crinkle-cookies', locale);
    assert.match(cookies?.overview.timing.planningNote ?? '', { uk: /Щонайменше 2 год/, en: /At least 2 h/, es: /Como mínimo 2 h/ }[locale]);
    assert.equal(cookies?.overview.timing.totalElapsedMinutes, 150);
    assert.match(
      getRecipeContent('crepes', locale)?.overview.timing.planningNote ?? '',
      /15–20/,
    );
  }
  assert.match(
    getRecipeContent('crinkle-cookies', 'uk')?.overview.timing.planningNote ??
      '',
    /охолодження тіста/,
  );
  assert.equal(
    getRecipeContent('gluten-free-napoleon', 'uk')?.overview.yieldLabel,
    '2 торти',
  );
  for (const locale of ['en', 'es', 'uk'] as const) {
    assert.equal(
      getRecipeContent('gluten-free-napoleon', locale)?.overview.timing
        .totalElapsedMinutes,
      null,
    );
  }
  assert.equal(
    getRecipeContent('gluten-free-napoleon', 'uk')?.evidence?.explanation,
    'Цю версію успішно приготували.',
  );
});

void test('selects the requested locale for a detailed recipe', () => {
  const recipe = getRecipeContent('gluten-free-napoleon', 'uk');
  const ingredients = recipe?.ingredientSections.flatMap(
    (section) => section.ingredients,
  );
  const amount = (id: string) =>
    ingredients?.find((ingredient) => ingredient.id === id)?.quantity.base;

  assert.equal(recipe?.ingredientSections[0]?.title, 'Коржі');
  assert.match(recipe?.beforeStart?.[0] ?? '', /[А-Яа-яІіЇїЄє]/);
  assert.equal(recipe?.beforeStart?.length, 2);
  assert.match(recipe?.beforeStart?.[0] ?? '', /пергамент.*всіх коржів/i);
  assert.equal(recipe?.evidence?.status, 'tested');
  assert.equal(recipe?.steps.length, 16);
  assert.equal(recipe?.steps[0]?.title, 'Сметанна основа');
  assert.equal(recipe?.steps[0]?.meta, undefined);
  assert.equal(recipe?.steps.at(-1)?.title, 'Холодильник: 4–5 годин або ніч');
  assert.deepEqual(amount('schar-mix-b'), {
    kind: 'exact',
    value: 500,
    unit: 'g',
  });
  assert.deepEqual(amount('eggs-custard'), {
    kind: 'exact',
    value: 6,
    unit: 'piece',
  });
  assert.equal(amount('egg-whites-custard'), undefined);
  assert.deepEqual(amount('sugar-custard'), {
    kind: 'exact',
    value: 400,
    unit: 'g',
  });
  assert.deepEqual(amount('starch-custard'), {
    kind: 'exact',
    value: 30,
    unit: 'g',
  });
  const custardCornStarch = ingredients?.find(
    (ingredient) => ingredient.id === 'starch-custard',
  );
  const cornStarchEquivalent = custardCornStarch?.quantity.equivalent;
  assert.equal(cornStarchEquivalent?.kind, 'exact');
  assert.equal(cornStarchEquivalent?.unit, 'tbsp');
  assert(cornStarchEquivalent?.kind === 'exact');
  assert.equal(cornStarchEquivalent.value, 2);
  assert.deepEqual(amount('butter-custard'), {
    kind: 'exact',
    value: 100,
    unit: 'g',
  });
  assert.deepEqual(amount('vanilla-sugar-custard'), {
    kind: 'exact',
    value: 16,
    unit: 'g',
  });
  assert.deepEqual(amount('walnuts'), {
    kind: 'exact',
    value: 150,
    unit: 'g',
  });
  assert.equal(amount('flaked-almonds'), undefined);
  assert.equal(recipe?.gapNote, undefined);
  assert.deepEqual(
    recipe?.steps
      .find((step) => step.id === 'cut-in-butter')
      ?.media?.map((item) => item.id),
    ['napoleon-author-crumb-v1'],
  );
  assert.equal(
    recipe?.steps.find((step) => step.id === 'assemble-cake')?.media?.[0]?.id,
    'napoleon-author-plain-layer-v1',
  );
  assert(
    recipe?.steps
      .flatMap((step) => step.media ?? [])
      .every((item) => !item.title && !item.caption),
  );
});

void test('keeps the reviewed fruit sponge roll concise in every locale', () => {
  for (const locale of ['uk', 'en', 'es'] as const) {
    const recipe = getRecipeContent('fruit-sponge-roll', locale)!;
    const ingredientIds = recipe.ingredientSections.flatMap((section) =>
      section.ingredients.map((ingredient) => ingredient.id),
    );

    assert.equal(recipe.presentation, 'concise');
    assert.equal(recipe.evidence?.status, 'tested');
    assert.equal(recipe.overview.difficulty, 'easy');
    assert.equal(recipe.overview.timing.activeMinutes, 30);
    assert.equal(recipe.overview.timing.totalElapsedMinutes, null);
    assert.deepEqual(recipe.yield?.count, { kind: 'exact', value: 1 });
    assert.equal(recipe.steps.length, 10);
    assert.deepEqual(recipe.creamOptions, {
      recipeIds: ['mascarpone-whipped-cream', 'vanilla-buttercream'],
      recommendedRecipeId: 'mascarpone-whipped-cream',
    });
    assert.deepEqual(recipe.steps.map((step) => step.media?.length ?? 0), [2, 2, 3, 3, 2, 2, 1, 2, 1, 1]);
    assert.deepEqual(recipe.relatedRecipes, ['chocolate-ganache']);
    assert.deepEqual(recipe.ingredientSections.map((section) => section.id), ['sponge', 'filling', 'ganache']);
    assert(recipe.steps.find((step) => step.id === 'spread-jam')?.tip);
    assert(recipe.steps.find((step) => step.id === 'spread-cream')?.tip);
    assert(
      recipe.steps
        .flatMap((step) => step.media ?? [])
        .every((item) => !item.title && !item.caption),
    );
    assert.equal(recipe.gapNote, undefined);
    assert.equal(new Set(ingredientIds).size, ingredientIds.length);
  }
});

void test('keeps the sponge cake quantities and author-reviewed method together', () => {
  const recipe = getRecipeContent('sponge-cake', 'uk');
  const ingredients = recipe?.ingredientSections[0]?.ingredients ?? [];
  const whitesSugar = ingredients.find(
    (ingredient) => ingredient.id === 'sugar-whites',
  );
  const yolksSugar = ingredients.find(
    (ingredient) => ingredient.id === 'sugar-yolks',
  );

  assert.equal(recipe?.evidence?.status, 'tested');
  assert.equal(recipe?.steps.length, 5);
  assert.deepEqual(whitesSugar?.quantity.base, {
    kind: 'exact',
    value: 120,
    unit: 'g',
  });
  assert.deepEqual(yolksSugar?.quantity.base, {
    kind: 'exact',
    value: 40,
    unit: 'g',
  });
  assert.deepEqual(yolksSugar?.quantity.equivalent, {
    kind: 'exact',
    value: 2,
    unit: 'tbsp',
  });
  assert.match(recipe?.steps[0]?.body ?? '', /густої білої піни/i);
  assert.doesNotMatch(recipe?.steps[0]?.body ?? '', /форм|змаст/);
  assert.match(
    recipe?.steps[0]?.body ?? '',
    /комбайні.*міксером.*ручним вінчиком/,
  );
  assert.match(recipe?.steps[1]?.body ?? '', /світлої густої маси/i);
  assert.equal(recipe?.steps[0]?.media?.[0]?.id, 'sponge-whipped-whites-v1');
  assert.equal(recipe?.steps[1]?.media?.[0]?.id, 'sponge-whipped-yolks-v1');
  assert.equal(recipe?.steps[2]?.media?.[0]?.id, 'sponge-fold-yolks-v1');
  assert.equal(recipe?.steps[2]?.media?.[1]?.id, 'sponge-fold-dry-v1');
  assert.equal(recipe?.steps[3]?.media?.[0]?.id, 'sponge-batter-round-foil-v2');
  assert.match(
    recipe?.steps[2]?.body ?? '',
    /Окремо змішайте борошно й обидва крохмалі/,
  );
  assert.match(
    recipe?.steps[3]?.body ?? '',
    /круглої форми.*двома листами фольги.*навхрест/,
  );
  assert.match(
    recipe?.steps[4]?.body ?? '',
    /вимкніть духовку.*прочиніть.*10–15/,
  );
  assert.match(
    recipe?.steps[4]?.body ?? '',
    /повністю охолонути.*два або три коржі/,
  );
  for (const locale of ['uk', 'en', 'es'] as const) {
    const localized = getRecipeContent('sponge-cake', locale)!;
    assert.equal(localized.presentation, 'concise');
    assert.equal(localized.overview.timing.activeMinutes, 15);
    assert.equal(localized.overview.timing.totalElapsedMinutes, null);
    assert.ok(localized.overview.timing.planningNote);
    assert.equal(localized.overview.difficulty, 'easy');
    assert.deepEqual(localized.yield?.count, { kind: 'exact', value: 1 });
    assert.equal(localized.beforeStart, undefined);
    assert.equal(localized.gapNote, undefined);
    assert(localized.steps.every((step) => !step.meta));
    assert.equal(localized.steps.filter((step) => step.checkpoint).length, 3);
    assert.equal(localized.steps.filter((step) => step.tip).length, 1);
    assert.equal(localized.steps[4]?.id, 'cool-and-slice');
    assert(
      localized.steps
        .flatMap((step) => step.media ?? [])
        .every((item) => !item.caption && !item.title),
    );
  }
});

void test('keeps the tested Mix B banana-pancake adaptation and step photos together', () => {
  const recipe = getRecipeContent('banana-fritters', 'uk');
  const ingredients = recipe?.ingredientSections[0]?.ingredients ?? [];
  const flour = ingredients.find((ingredient) => ingredient.id === 'flour');
  const yogurt = ingredients.find(
    (ingredient) => ingredient.id === 'greek-yogurt',
  );
  const bananas = ingredients.find((ingredient) => ingredient.id === 'bananas');
  const sugar = ingredients.find((ingredient) => ingredient.id === 'sugar');
  const butter = ingredients.find((ingredient) => ingredient.id === 'butter');
  const bakingPowder = ingredients.find(
    (ingredient) => ingredient.id === 'baking-powder',
  );

  assert.equal(recipe?.evidence?.status, 'tested');
  assert.equal(recipe?.yield?.label, '28 панкейків');
  assert.equal(recipe?.timing?.totalElapsedMinutes, 30);
  assert.equal(recipe?.beforeStart, undefined);
  assert.deepEqual(
    recipe?.steps.map((step) => step.id),
    ['mix-wet', 'mix-batter', 'portion', 'cook'],
  );
  assert.deepEqual(
    ingredients.map((ingredient) => ingredient.id),
    [
      'bananas',
      'flour',
      'sugar',
      'baking-powder',
      'salt',
      'greek-yogurt',
      'eggs',
      'butter',
      'vanilla',
      'oil',
    ],
  );
  assert.deepEqual(flour?.quantity.base, {
    kind: 'exact',
    value: 200,
    unit: 'g',
  });
  assert.deepEqual(yogurt?.quantity.base, {
    kind: 'exact',
    value: 250,
    unit: 'g',
  });
  assert.deepEqual(bananas?.quantity.base, {
    kind: 'exact',
    value: 500,
    unit: 'g',
  });
  assert.deepEqual(bananas?.quantity.equivalent, {
    kind: 'range',
    min: 4,
    max: 5,
    unit: 'piece',
  });
  assert.equal(bananas?.note, 'Зважуйте без шкірки.');
  assert.equal(sugar?.optional, true);
  assert.match(sugar?.note ?? '', /банани дуже стиглі/i);
  assert.deepEqual(butter?.quantity.base, {
    kind: 'exact',
    value: 30,
    unit: 'g',
  });
  assert.deepEqual(butter?.quantity.equivalent, {
    kind: 'exact',
    value: 2,
    unit: 'tbsp',
  });
  assert.equal(butter?.optional, true);
  assert.deepEqual(bakingPowder?.quantity.base, {
    kind: 'exact',
    value: 5,
    unit: 'g',
  });
  assert.match(recipe?.steps[0]?.body ?? '', /яйця, грецький йогурт/i);
  assert.match(recipe?.steps[0]?.body ?? '', /за бажанням.*масло/i);
  assert.match(recipe?.steps[1]?.body ?? '', /ложкою або вінчиком/i);
  assert.match(recipe?.steps[1]?.checkpoint ?? '', /густе, легко набирається/i);
  assert.match(recipe?.steps[2]?.body ?? '', /по столовій ложці тіста на кожен панкейк/i);
  assert.doesNotMatch(recipe?.steps[2]?.body ?? '', /175|чавун|антипригар/i);
  assert.match(recipe?.steps[3]?.body ?? '', /медом/i);
  assert.deepEqual(
    recipe?.steps.map((step) => step.media?.map((item) => item.src.split('/').pop())),
    [
      ['mashed-bananas-2453.webp', 'yogurt-on-banana-2453.webp'],
      ['mixed-batter-2455.webp'],
      ['portioned-batter-2456.webp'],
      ['bubbles-before-flipping.webp', 'browned-pancakes-2456.webp'],
    ],
  );
});

void test('keeps the tested apple-fritter quantities and Ukrainian cooking cues together', () => {
  const recipe = getRecipeContent('apple-fritters', 'uk');
  const ingredients = recipe?.ingredientSections[0]?.ingredients ?? [];
  const apples = ingredients.find((ingredient) => ingredient.id === 'apples');
  const eggs = ingredients.find((ingredient) => ingredient.id === 'eggs');
  const culturedMilk = ingredients.find(
    (ingredient) => ingredient.id === 'kefir-or-yogurt',
  );
  const flour = ingredients.find((ingredient) => ingredient.id === 'flour');
  const batter = recipe?.steps.find((step) => step.id === 'mix-batter');
  const frying = recipe?.steps.find((step) => step.id === 'fry');

  assert.equal(recipe?.evidence?.status, 'tested');
  assert.equal(recipe?.completeness, 'readyToReview');
  assert.equal(recipe?.presentation, 'concise');
  assert.equal(recipe?.overview.difficulty, 'easy');
  assert.equal(recipe?.overview.timing.activeMinutes, 30);
  assert.equal(recipe?.overview.timing.totalElapsedMinutes, null);
  assert.match(
    recipe?.overview.timing.planningNote ?? '',
    /одне велике яблуко/i,
  );
  assert.equal(recipe?.overview.yieldLabel, '20 оладок');
  assert.equal(recipe?.steps.length, 4);
  assert.deepEqual(apples?.quantity.base, {
    kind: 'exact',
    value: 3,
    unit: 'piece',
  });
  assert.deepEqual(apples?.quantity.equivalent, { kind: 'exact', value: 600, unit: 'g' });
  assert.match(apples?.note ?? '', /знімете шкірку й видалите серцевини/);
  assert(!ingredients.some((item) => item.id === 'oil'));
  for (const id of ['cinnamon', 'vanilla']) {
    assert.equal(ingredients.find((item) => item.id === id)?.optional, true);
  }
  assert.equal(recipe?.steps.at(-1)?.title, 'Подавайте з медом');
  assert.deepEqual(eggs?.quantity.base, {
    kind: 'exact',
    value: 2,
    unit: 'piece',
  });
  assert.deepEqual(culturedMilk?.quantity.base, {
    kind: 'exact',
    value: 150,
    unit: 'g',
  });
  assert.deepEqual(flour?.quantity.base, {
    kind: 'exact',
    value: 120,
    unit: 'g',
  });
  assert.deepEqual(flour?.quantity.equivalent, {
    kind: 'exact',
    value: 6,
    unit: 'tbsp',
  });
  assert.match(batter?.body ?? '', /прямо в натерті яблука/i);
  assert.match(frying?.checkpoint ?? '', /золотистий/i);
  assert.match(frying?.tip ?? '', /зменште вогонь/i);
  assert.equal(frying?.meta, 'По 3–4 хв з кожного боку');
  assert.deepEqual(
    recipe?.steps.map((step) => step.media?.map((item) => item.id) ?? []),
    [
      ['whole-apples', 'grated-apples'],
      ['eggs-on-apples', 'mixed-batter'],
      ['portioned-batter', 'browned-fritters'],
      ['fritters-with-honey'],
    ],
  );
  assert(!recipe?.evidence?.explanation.includes('Авторка'));
});

void test('keeps the apple-banana substitution separate and explicitly suggested', () => {
  const recipe = getRecipeContent('apple-banana-fritters', 'uk');
  const ingredients = recipe?.ingredientSections[0]?.ingredients ?? [];
  const banana = ingredients.find((ingredient) => ingredient.id === 'banana');
  const sweetener = ingredients.find(
    (ingredient) => ingredient.id === 'sweetener',
  );
  const batter = recipe?.steps.find((step) => step.id === 'finish-batter');

  assert.equal(recipe?.evidence?.status, 'suggested');
  assert.match(recipe?.evidence?.explanation ?? '', /ще не перевіряли/i);
  assert.equal(recipe?.steps.length, 7);
  assert.deepEqual(banana?.quantity.base, {
    kind: 'exact',
    value: 1,
    unit: 'piece',
  });
  assert.equal(sweetener, undefined);
  assert.match(batter?.tip ?? '', /вологість банана/i);
  assert.match(recipe?.gapNote ?? '', /перевірте заміну цукру бананом/i);
});

void test('keeps the tested profiterole quantities, yield and Ukrainian guidance together', () => {
  const recipe = getRecipeContent('eclairs', 'uk');
  const ingredients =
    recipe?.ingredientSections.flatMap((section) => section.ingredients) ?? [];
  const flour = ingredients.find((ingredient) => ingredient.id === 'flour');
  const eggs = ingredients.find((ingredient) => ingredient.id === 'eggs');

  assert.equal(recipe?.evidence?.status, 'tested');
  assert.match(recipe?.evidence?.explanation ?? '', /20 профітролів/i);
  assert.equal(recipe?.yield?.label, 'Близько 20 профітролів');
  assert.match(recipe?.geometry?.label ?? '', /волоський горіх/);
  assert.equal(recipe?.overview.timing.activeMinutes, 30);
  assert.equal(recipe?.overview.timing.totalElapsedMinutes, 60);
  assert.deepEqual(ingredients.find((line) => line.id === 'powdered-sugar')?.quantity.base, {
    kind: 'exact', value: 1, unit: 'tsp',
  });
  assert(ingredients.every((line) => !line.note));
  assert.match(recipe?.steps[0].title ?? '', /змішайте/i);
  assert.equal(recipe?.overview.difficulty, 'medium');
  assert.equal(recipe?.presentation, 'concise');
  assert.deepEqual(flour?.quantity.base, {
    kind: 'exact',
    value: 110,
    unit: 'g',
  });
  assert.match(flour?.name ?? '', /Schär Mix B Bread/);
  assert.deepEqual(eggs?.quantity.base, {
    kind: 'exact',
    value: 4,
    unit: 'piece',
  });
  assert.equal(recipe?.steps.length, 14);
  const byId = (id: string) => recipe?.steps.find((step) => step.id === id);
  assert.match(byId('check-dough')?.checkpoint ?? '', /важкою стрічкою/i);
  assert.equal(byId('bake')?.meta, '200°C · 10 хв, потім 180°C · 15 хв');
  const filling = recipe?.ingredientSections.find((section) => section.id === 'condensed-milk-cream');
  assert.deepEqual(filling?.ingredients.map((line) => line.quantity.base), [
    { kind: 'exact', value: 200, unit: 'g' },
    { kind: 'exact', value: 100, unit: 'ml' },
  ]);
  assert.equal(byId('fill')?.media?.at(-1)?.id, 'eclairs-filled-shell-2432');
  assert.equal(recipe?.gapNote, undefined);
});

void test('stores four tested reusable creams with ingredients and practical guidance', () => {
  const expected = {
    'mascarpone-whipped-cream': {
      ingredientCount: 3,
      stepCount: 3,
      activeMinutes: 10,
      totalMinutes: 10,
      difficulty: 'easy',
      yieldPattern: /580 г/,
    },
    'vanilla-egg-custard': {
      ingredientCount: 7,
      stepCount: 5,
      activeMinutes: 25,
      totalMinutes: 150,
      difficulty: 'medium',
      yieldPattern: /900 г/,
    },
    'eggless-vanilla-custard': {
      ingredientCount: 5,
      stepCount: 4,
      activeMinutes: 25,
      totalMinutes: 150,
      difficulty: 'medium',
      yieldPattern: /1,8 кг/,
    },
    'vanilla-buttercream': {
      ingredientCount: 5,
      stepCount: 4,
      activeMinutes: 25,
      totalMinutes: 75,
      difficulty: 'medium',
      yieldPattern: /450 г/,
    },
  } as const;

  for (const [id, counts] of Object.entries(expected)) {
    const recipe = getRecipeContent(id, 'uk');
    const ingredients =
      recipe?.ingredientSections.flatMap((section) => section.ingredients) ??
      [];

    assert(recipe, `${id}: missing reusable cream`);
    assert.equal(recipe.evidence?.status, 'tested');
    assert.equal(ingredients.length, counts.ingredientCount);
    assert.equal(recipe.steps.length, counts.stepCount);
    assert.equal(recipe.presentation, 'concise');
    assert.equal(recipe.overview.timing.activeMinutes, counts.activeMinutes);
    assert.equal(
      recipe.overview.timing.totalElapsedMinutes,
      counts.totalMinutes,
    );
    assert.equal(recipe.overview.difficulty, counts.difficulty);
    assert.match(recipe.overview.yieldLabel ?? '', counts.yieldPattern);
  }

  const mascarpone = getRecipeContent('mascarpone-whipped-cream', 'uk')!;
  assert.deepEqual(
    mascarpone.steps.map((step) => [step.id, step.cookIngredients?.map((item) => item.ingredientId)]),
    [
      ['whip-cream', ['whipping-cream']],
      ['add-sugar', ['sugar']],
      ['add-mascarpone', ['mascarpone']],
    ],
  );
  assert.deepEqual(
    mascarpone.ingredientSections[0].ingredients.find(
      (ingredient) => ingredient.id === 'mascarpone',
    )?.quantity.base,
    { kind: 'exact', value: 250, unit: 'g' },
  );

  const eggless = getRecipeContent('eggless-vanilla-custard', 'uk')!;
  const egglessFlour = eggless.ingredientSections[0].ingredients.find(
    (ingredient) => ingredient.id === 'flour',
  )!;
  assert.equal(egglessFlour.name, 'Борошно Schär Mix B Bread');
  assert.deepEqual(egglessFlour.quantity.base, {
    kind: 'exact',
    value: 120,
    unit: 'g',
  });
  assert.deepEqual(egglessFlour.quantity.shopping, { mode: 'base' });
  assert.deepEqual(
    eggless.ingredientSections[0].ingredients.find(
      (ingredient) => ingredient.id === 'milk',
    )?.quantity.base,
    { kind: 'exact', value: 1500, unit: 'ml' },
  );
  assert.deepEqual(
    eggless.ingredientSections[0].ingredients.find(
      (ingredient) => ingredient.id === 'flour',
    )?.quantity.equivalent,
    { kind: 'exact', value: 6, unit: 'tbsp' },
  );

  const buttercream = getRecipeContent('vanilla-buttercream', 'uk')!;
  assert.equal(buttercream.steps[0]?.id, 'cook-base');
  assert.match(
    buttercream.beforeStart?.[0] ?? '',
    /однакової кімнатної температури/i,
  );

  assert.equal(
    mascarpone.steps.at(-1)?.media?.at(-1)?.id,
    'mascarpone-cream-final-v1',
  );
  assert.equal(
    getRecipeContent('vanilla-egg-custard', 'uk')?.steps.at(-1)?.media?.[0]?.id,
    'vanilla-egg-custard-final-v1',
  );
  assert.equal(
    eggless.steps.at(-1)?.media?.[0]?.id,
    'eggless-vanilla-custard-final-v1',
  );
  assert.equal(
    buttercream.steps.at(-1)?.media?.[0]?.id,
    'vanilla-buttercream-final-v1',
  );
});

void test('keeps cream compatibility and recommendation on the host recipe', () => {
  const expectedCreamIds = [
    'mascarpone-whipped-cream',
    'vanilla-egg-custard',
    'eggless-vanilla-custard',
    'vanilla-buttercream',
  ];

  for (const locale of ['en', 'es', 'uk'] as const) {
    const eclairs = getRecipeContent('eclairs', locale);
    assert.deepEqual(eclairs?.creamOptions?.recipeIds, expectedCreamIds);
    assert.equal(
      eclairs?.creamOptions?.recommendedRecipeId,
      'condensed-milk-cream',
    );
  }

  for (const creamId of expectedCreamIds) {
    assert.equal(getRecipeContent(creamId, 'uk')?.creamOptions, undefined);
  }
});

void test('keeps the source-backed cinnamon rolls cookable in Ukrainian', () => {
  const recipe = getRecipeContent('cinnamon-rolls', 'uk');
  const ingredients =
    recipe?.ingredientSections.flatMap((section) => section.ingredients) ?? [];
  const xanthan = ingredients.find((ingredient) => ingredient.id === 'xanthan');

  assert.equal(recipe?.completeness, 'readyToReview');
  assert.equal(recipe?.evidence?.status, 'tested');
  assert.equal(recipe?.steps.length, 9);
  assert.deepEqual(xanthan?.quantity.base, {
    kind: 'exact',
    value: 12,
    unit: 'g',
  });
  assert.equal(recipe?.steps[0]?.title, 'Активуйте дріжджі');
  assert.match(recipe?.steps[0]?.checkpoint ?? '', /бульбашки|піна/i);
  assert.equal(recipe?.steps[6]?.meta, '40–60 хв · 180°C');
  assert.match(recipe?.steps[7]?.tip ?? '', /перепечені/i);
  assert.equal(recipe?.steps[8]?.title, 'Додайте обране покриття');
  assert.deepEqual(
    recipe?.steps.flatMap((step) => step.media?.map((item) => item.id) ?? []),
    [
      'cinnamon-rolls-activated-yeast-v1',
      'cinnamon-rolls-mixed-dough-v1',
      'cinnamon-rolls-first-proof-v1',
      'cinnamon-rolls-rolled-rectangle-v1',
      'cinnamon-rolls-cinnamon-filling-v1',
      'cinnamon-rolls-cut-rolls-v1',
      'cinnamon-rolls-second-proof-v1',
      'cinnamon-rolls-lightly-golden-v1',
      'cinnamon-rolls-cream-cheese-glaze-v1',
    ],
  );
  assert.match(recipe?.gapNote ?? '', /начинку й покриття/i);
});

void test('keeps the published prune cake structured', () => {
  const recipe = getRecipeContent('prune-cake', 'uk');
  const ingredients = recipe?.ingredientSections.flatMap(
    (section) => section.ingredients,
  );
  const amount = (id: string) =>
    ingredients?.find((ingredient) => ingredient.id === id)?.quantity.base;

  assert.equal(recipe?.completeness, 'readyToReview');
  assert.equal(recipe?.presentation, 'concise');
  assert.equal(recipe?.ingredientSections.length, 3);
  assert.equal(recipe?.steps.length, 11);
  assert.equal(recipe?.steps[0]?.title, 'Підготуйте духовку й форму');
  assert.equal(
    recipe?.steps.find((step) => step.id === 'make-cream')?.media?.[0]?.id,
    'prune-cake-chopped-prunes-author-v1',
  );
  assert.equal(
    recipe?.steps.find((step) => step.id === 'glaze-and-decorate')?.media?.[0]
      ?.id,
    'prune-cake-finished-author-v2',
  );
  assert.equal(
    recipe?.steps.find((step) => step.id === 'bake-covered')?.meta,
    '200°C · 30 хв',
  );
  assert.equal(
    recipe?.steps.find((step) => step.id === 'bake-uncovered')?.meta,
    '200°C · 20 хв',
  );
  assert.match(
    recipe?.steps.find((step) => step.id === 'glaze-and-decorate')?.body ?? '',
    /не доводьте до кипіння.*не допускайте, щоб масло розшарувалося.*Дайте глазурі охолонути/i,
  );
  assert.deepEqual(amount('greek-yogurt'), {
    kind: 'exact',
    value: 200,
    unit: 'g',
  });
  assert.deepEqual(amount('sugar'), { kind: 'exact', value: 150, unit: 'g' });
  assert.deepEqual(amount('cocoa'), { kind: 'exact', value: 65, unit: 'g' });
  assert.deepEqual(amount('flour'), { kind: 'exact', value: 160, unit: 'g' });
  assert.deepEqual(amount('cream-base'), {
    kind: 'exact',
    value: 700,
    unit: 'g',
  });
  assert.deepEqual(amount('prunes'), {
    kind: 'exact',
    value: 150,
    unit: 'g',
  });
  assert.deepEqual(amount('butter'), { kind: 'exact', value: 50, unit: 'g' });
  assert.deepEqual(amount('cream-sugar'), {
    kind: 'exact',
    value: 70,
    unit: 'g',
  });
  assert.deepEqual(amount('sweetened-condensed-milk'), {
    kind: 'exact',
    value: 70,
    unit: 'g',
  });
  assert.deepEqual(amount('nuts'), { kind: 'exact', value: 30, unit: 'g' });
  assert.deepEqual(amount('cream-lemon-juice'), {
    kind: 'exact',
    value: 1,
    unit: 'tbsp',
  });
  assert.equal(recipe?.overview.timing.activeMinutes, 60);
  assert.equal(recipe?.overview.timing.totalElapsedMinutes, null);
  assert.equal(recipe?.overview.difficulty, 'medium');
  assert.equal(recipe?.overview.yieldLabel, '1 торт');
  assert.equal(recipe?.geometry?.diameterCm, 24);
  assert.equal(recipe?.beforeStart?.length, 2);
  assert.equal(recipe?.gapNote, undefined);
  assert.match(
    recipe?.steps.find((step) => step.id === 'bake-covered')?.meta ?? '',
    /200°C.*30 хв/,
  );
  assert.match(
    recipe?.steps.find((step) => step.id === 'bake-uncovered')?.meta ?? '',
    /200°C.*20 хв/,
  );
  assert.equal(recipe?.evidence?.status, 'tested');
  assert(
    !recipe?.steps.some((step) => /Confirm|Mix sour cream/.test(step.body)),
  );
});

void test('keeps crinkle-cookie quantities, guidance and step media together', () => {
  validateRecipe(getRecipe('crinkle-cookies', 'uk')!);
  const recipe = getRecipeContent('crinkle-cookies', 'uk');
  const ingredients = recipe?.ingredientSections[0]?.ingredients ?? [];
  const powderedSugar = ingredients.find(
    (ingredient) => ingredient.id === 'powdered-sugar',
  );
  const shaping = recipe?.steps.find((step) => step.id === 'shape-and-coat');
  const baking = recipe?.steps.find((step) => step.id === 'bake-cookies');

  assert.deepEqual(powderedSugar?.quantity.base, {
    kind: 'exact',
    value: 100,
    unit: 'g',
  });
  assert.equal(shaping?.title, 'Сформуйте й обкачайте кульки');
  assert.match(shaping?.body ?? '', /набирайте холодне тісто ложкою/i);
  assert.match(shaping?.tip ?? '', /не катайте його довго/i);
  assert.deepEqual(shaping?.media?.map(({ id }) => id), ['cold-dough-pecans-v2', 'coat-in-sugar-v2', 'tray-spacing-v2']);
  assert.match(baking?.body ?? '', /180 °C 8–10 хвилин.*вологим/i);
  assert.deepEqual(baking?.media?.map(({ id }) => id), ['cookies-in-oven-v2', 'cracks-in-oven-v2']);
  assert.equal(recipe?.presentation, 'concise');
  assert.equal(recipe?.evidence?.status, 'tested');
  assert.equal(recipe?.overview.timing.activeMinutes, 30);
  assert.deepEqual(recipe?.steps.map(({ id }) => id), [
    'prepare-ingredients', 'beat-wet', 'mix-dry', 'combine-dough', 'chill-dough',
    'preheat-oven', 'shape-and-coat', 'bake-cookies', 'cool-cookies',
  ]);
  assert.equal(recipe?.overview.yieldLabel, '20 печив');
  assert.deepEqual(recipe?.timing?.phases.find(({ id }) => id === 'chill')?.duration, {
    kind: 'minimum', min: 2, unit: 'hour',
  });
  assert.equal(recipe?.beforeStart, undefined);
  assert(recipe?.steps.every((step) => !step.checkpoint && !step.meta));
  assert(
    recipe?.steps
      .flatMap((step) => step.media ?? [])
      .every((item) => !item.title && !item.caption),
  );
  for (const locale of ['uk', 'en', 'es'] as const) {
    const localized = getRecipeContent('crinkle-cookies', locale)!;
    assert.doesNotMatch(
      JSON.stringify(localized),
      /цедр|апельсин|orange|zest|ralladura|naranja/i,
    );
    assert.equal(localized.ingredientSections[0].ingredients.length, 7);
    const flour = localized.ingredientSections[0].ingredients.find(({ id }) => id === 'flour');
    assert.equal(flour?.choose, 1);
    assert.deepEqual(flour?.quantity.base, { kind: 'exact', value: 120, unit: 'g' });
    assert.equal(flour?.quantity.equivalent, undefined);
    assert.equal(flour?.name, localized.overview.flour);
    assert.deepEqual(flour?.options?.map(({ name }) => name), [
      'Schär Mix B Bread', 'King Arthur Gluten-Free Measure for Measure Flour',
    ]);
    const photos = localized.steps.flatMap((step) => step.media ?? []);
    assert.equal(photos.length, 13);
    if (locale !== 'uk') {
      for (const text of [...localized.steps.map((step) => step.body), ...photos.map((photo) => photo.alt)]) {
        assert.doesNotMatch(text, /[А-Яа-яІіЇїЄє]/u);
      }
    }
  }
});

void test('uses reviewed source-draft translations without leaking English instructions', () => {
  const sourceDraft = getRecipeContent('apple-charlotte', 'es');
  assert.equal(sourceDraft?.ingredientSections[0]?.title, 'Carlota de manzana');
  assert.equal(
    sourceDraft?.steps[0]?.title,
    'Prepara la mantequilla y las manzanas',
  );
  assert(!sourceDraft?.steps.some((step) => step.body.includes('Finely chop')));
});

void test('keeps the apple and plum sponge adaptations distinct and honest', () => {
  const apple = getRecipeContent('apple-charlotte', 'uk');
  const plum = getRecipeContent('plum-cake', 'uk');
  const appleIngredients = apple?.ingredientSections[0]?.ingredients ?? [];
  const plumIngredients = plum?.ingredientSections[0]?.ingredients ?? [];

  assert.equal(apple?.evidence?.status, 'tested');
  assert.equal(apple?.presentation, 'concise');
  assert.equal(apple?.overview.timing.activeMinutes, 20);
  assert.equal(apple?.overview.timing.totalElapsedMinutes, 50);
  assert.equal(apple?.overview.difficulty, 'easy');
  assert.deepEqual(
    appleIngredients.find((ingredient) => ingredient.id === 'butter')?.quantity
      .base,
    { kind: 'exact', value: 50, unit: 'g' },
  );
  assert.deepEqual(
    appleIngredients.find((ingredient) => ingredient.id === 'eggs')?.quantity
      .base,
    { kind: 'exact', value: 5, unit: 'piece' },
  );
  assert.match(
    apple?.steps.find((step) => step.id === 'fold-batter')?.body ?? '',
    /вмішайте яблука/i,
  );
  assert.equal(
    apple?.steps.find((step) => step.id === 'fold-batter')?.media?.[0]?.id,
    'folded-apple-batter-v1',
  );

  assert.equal(plum?.evidence?.status, 'tested');
  assert.equal(plum?.presentation, 'concise');
  assert.equal(plum?.overview.timing.activeMinutes, 30);
  assert.equal(plum?.overview.timing.totalElapsedMinutes, 60);
  assert.equal(plum?.overview.difficulty, 'medium');
  assert.deepEqual(
    plumIngredients.find((ingredient) => ingredient.id === 'butter')?.quantity
      .base,
    { kind: 'exact', value: 50, unit: 'g' },
  );
  assert.deepEqual(
    plumIngredients.find((ingredient) => ingredient.id === 'xanthan')?.quantity
      .base,
    { kind: 'exact', value: 5, unit: 'g' },
  );
  assert.deepEqual(
    plumIngredients.find((ingredient) => ingredient.id === 'xanthan')?.quantity
      .equivalent,
    { kind: 'exact', value: 1, unit: 'tsp' },
  );
  assert.deepEqual(
    plumIngredients.find((ingredient) => ingredient.id === 'eggs')?.quantity
      .base,
    { kind: 'exact', value: 5, unit: 'piece' },
  );
  assert.match(plum?.steps[0]?.body ?? '', /скибочками/i);
  assert.match(
    plum?.steps.find((step) => step.id === 'bake')?.meta ?? '',
    /200°C · 30 хв/,
  );
  assert.match(plum?.steps.at(-1)?.body ?? '', /переверніть/i);
  assert.equal(plum?.steps[0]?.media?.[0]?.id, 'plum-wedges-author-v1');
});

void test('keeps localized crepe step media and practical guidance together', () => {
  const recipe = getRecipeContent('crepes', 'uk');
  const firstStep = recipe?.steps[0];
  const restStep = recipe?.steps.find((step) => step.id === 'add-milk');
  const cookStep = recipe?.steps.find((step) => step.id === 'flip-crepe');

  assert.equal(firstStep?.title, 'Збийте густу основу');
  assert.equal(recipe?.evidence?.status, 'tested');
  assert.match(firstStep?.tip ?? '', /легше розбити грудочки/i);
  assert.equal(firstStep?.media?.length, 1);
  assert.equal(firstStep?.media?.[0].id, 'pdf-v6-base');
  assert.match(restStep?.body ?? '', /15–20 хвилин/);
  assert.equal(cookStep?.media?.length, 1);
  assert.equal(cookStep?.media?.[0].id, 'pdf-v6-flip');
  assert.deepEqual(recipe?.steps.map((step) => step.id), ['start-batter', 'add-milk', 'check-consistency', 'add-oil', 'pour-batter', 'check-edge', 'flip-crepe']);
  const oil = recipe?.ingredientSections[0]?.ingredients.find(
    (item) => item.id === 'oil',
  );
  assert.deepEqual(oil?.quantity.base, {
    kind: 'exact',
    value: 5,
    unit: 'tbsp',
  });
  assert.equal(oil?.quantity.equivalent, undefined);
  assert.equal(recipe?.yield?.label, 'Близько 15 млинців');
  assert.equal(recipe?.geometry?.label, 'Кругла пательня, 24 см');
  assert.equal(recipe?.timing?.activeMinutes, 40);
  assert.equal(recipe?.timing?.totalElapsedMinutes, 60);
  assert.equal(recipe?.beforeStart, undefined);
  assert.match(recipe?.overview.timing.planningNote ?? '', /15–20/);
});

void test('keeps the lazy-dumpling base, equivalents and author guidance together', () => {
  const recipe = getRecipeContent('lazy-dumplings', 'uk');
  const ingredients = recipe?.ingredientSections[0]?.ingredients ?? [];
  const cottageCheese = ingredients.find(
    (ingredient) => ingredient.id === 'cottage-cheese',
  );
  const sugar = ingredients.find((ingredient) => ingredient.id === 'sugar');
  const flour = ingredients.find((ingredient) => ingredient.id === 'flour');
  const tapioca = ingredients.find((ingredient) => ingredient.id === 'tapioca');
  const shaping = recipe?.steps.find((step) => step.id === 'shape-dumplings');
  const cooking = recipe?.steps.find((step) => step.id === 'cook-dumplings');
  const inventory = recipeInventory.find(
    (item) => item.id === 'lazy-dumplings',
  );

  assert.deepEqual(cottageCheese?.quantity.base, {
    kind: 'exact',
    value: 500,
    unit: 'g',
  });
  assert.equal(cottageCheese?.name, 'Сухий зернистий кисломолочний сир');
  assert.equal(cottageCheese?.quantity.equivalent, undefined);
  assert.match(cottageCheese?.note ?? '', /сироватки/);
  assert.deepEqual(sugar?.quantity.base, {
    kind: 'exact',
    value: 60,
    unit: 'g',
  });
  assert.deepEqual(sugar?.quantity.equivalent, {
    kind: 'exact',
    value: 3,
    unit: 'tbsp',
  });
  assert.deepEqual(tapioca?.quantity.base, {
    kind: 'exact',
    value: 10,
    unit: 'g',
  });
  assert.deepEqual(tapioca?.quantity.equivalent, {
    kind: 'exact',
    value: 1,
    unit: 'tbsp',
  });
  assert.deepEqual(flour?.quantity.base, {
    kind: 'exact',
    value: 100,
    unit: 'g',
  });
  assert.deepEqual(flour?.quantity.equivalent, {
    kind: 'exact',
    value: 5,
    unit: 'tbsp',
  });
  assert.equal(recipe?.versionId, 'lazy-dumplings-pdf-v5');
  assert.match(shaping?.checkpoint ?? '', /не злипаються/);
  assert(!ingredients.some((ingredient) => ingredient.id === 'water'));
  assert.equal(recipe?.presentation, 'concise');
  assert.equal(recipe?.evidence?.status, 'tested');
  assert.equal(recipe?.overview.difficulty, 'medium');
  assert.equal(recipe?.overview.timing.activeMinutes, 45);
  assert.equal(recipe?.overview.timing.totalElapsedMinutes, 60);
  assert.equal(recipe?.overview.yieldLabel, '≈75 вареників');
  assert.equal(recipe?.evidence?.explanation, '');
  assert.match(recipe?.overview.timing.planningNote ?? '', /15–20/);
  assert(recipe?.steps.every(step => step.media?.length === 1));
  assert.deepEqual(recipe?.steps.map(step => step.id), [
    'mix-dough', 'rest-and-roll', 'shape-dumplings', 'cook-dumplings',
    'serve', 'freeze-raw', 'cook-frozen',
  ]);
  assert.match(cooking?.checkpoint ?? '', /спливли/);
  assert.equal(inventory?.scalingAnchorIngredientId, 'cottage-cheese');
});

void test('Ukrainian carrot cake uses the November bake with the reviewed method and photo sequence', () => {
  const recipe = getRecipeContent('carrot-cake', 'uk')!;
  assert.equal(recipe.versionId, 'carrot-cake-v2');
  assert.equal(recipe.evidence?.status, 'tested');
  assert.equal(recipe.overview.yieldLabel, '1 кекс');
  assert.equal(recipe.overview.timing.activeMinutes, 30);
  assert.equal(recipe.overview.timing.totalElapsedMinutes, 120);
  assert.match(recipe.steps[0].body, /^Дно й боки форми застели пергаментом/);
  const amounts = Object.fromEntries(recipe.ingredientSections[0].ingredients.map(
    ({ id, quantity }) => [id, quantity.base?.kind === 'exact' ? quantity.base.value : null],
  ));
  assert.deepEqual(amounts, {
    carrots: 200, oil: 55, butter: 45, eggs: 3, sugar: 100,
    flour: 180, 'tapioca-starch': 20, yeast: 5, 'baking-powder': 4, salt: 1.5, nuts: 100, raisins: 80,
  });
  assert.deepEqual(recipe.ingredientSections[0].ingredients.find(i => i.id === 'oil')?.quantity.equivalent,
    { kind: 'exact', value: 60, unit: 'ml' });
  assert.deepEqual(recipe.steps.map(step => step.media?.map(image => image.id) ?? []), [
    ['lined-tin', 'add-ins'],
    ['grated-carrots', 'blend-carrots', 'carrot-base'],
    [],
    ['dry-into-carrot-base', 'fold-add-ins', 'filled-tin'],
    ['before-proof', 'after-proof'],
    [],
  ]);
  assert(recipe.steps.flatMap(step => step.media ?? []).every(image => image.alt));
  assert.match(recipe.steps[3].body, /ложкою/i);
  assert.match(recipe.steps[4].body, /вдвічі/);
  assert.match(recipe.steps[5].body, /175 °C/);
  assert.match(recipe.steps[5].checkpoint ?? '', /слідів сирого тіста/);
  assert.deepEqual(recipe.steps.filter(step => step.timeBesideNumber).map(step => step.meta),
    ['Близько 1 год', '30–40 хв']);
});
void test('reviewed paska is concise, timed and yields three medium paskas', () => {
  for (const locale of ['en', 'uk'] as const) {
    const recipe = getRecipeContent('easter-bread', locale)!;
    assert.equal(recipe.evidence?.status, 'tested');
    assert.equal(recipe.presentation, 'concise');
    assert.equal(recipe.timing?.activeMinutes, 30);
    assert.equal(recipe.timing?.totalElapsedMinutes, 290);
    assert.deepEqual(recipe.yield?.count, { kind: 'exact', value: 3 });
    assert.equal(recipe.steps.length, 9);
    assert.equal(recipe.gapNote, undefined);
    assert.equal(recipe.beforeStart, undefined);
    assert(recipe.steps.every((step) => !step.meta && !step.tip));
    assert(
      recipe.steps
        .flatMap((step) => step.media ?? [])
        .every((media) => !media.title && !media.caption && media.alt),
    );
    for (const phase of recipe.timing?.phases ?? []) {
      assert(recipe.steps.some((step) => step.id === phase.relatedStepId));
    }
    const flour = recipe.ingredientSections
      .flatMap((section) => section.ingredients)
      .find((ingredient) => ingredient.id === 'schar-mix-b');
    assert.deepEqual(flour?.quantity.base, {
      kind: 'exact',
      value: 450,
      unit: 'g',
    });
  }
  assert.equal(easterBreadRecipe.publicationStatus, 'unpublished');
});

void test('keeps the apple-meringue pie honest about source gaps', () => {
  const recipe = getRecipeContent('apple-meringue-pie', 'uk');
  assert(recipe);
  assert.equal(recipe.completeness, 'incompleteSource');
  assert.equal(recipe.evidence?.status, 'suggested');
  assert.equal(recipe.steps.length, 7);
  assert.deepEqual(
    recipe.timing?.phases.find((phase) => phase.id === 'bake')?.duration,
    { kind: 'exact', value: 40, unit: 'minute' },
  );
  assert.equal(recipe.overview.timing.totalElapsedMinutes, null);

  const ingredients = recipe.ingredientSections.flatMap(
    (section) => section.ingredients,
  );
  assert.equal(
    ingredients.find((ingredient) => ingredient.id === 'apples')?.quantity.base,
    null,
  );
  assert.equal(
    ingredients.find((ingredient) => ingredient.id === 'baking-powder')
      ?.quantity.base,
    null,
  );
  assert.match(recipe.gapNote ?? '', /кількість і сорт яблук/);
  assert(recipe.steps.every((step) => step.checkpoint));
});
