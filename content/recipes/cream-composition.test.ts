import assert from 'node:assert/strict';
import test from 'node:test';
import {
  composeRecipeWithCream,
  resolveSelectedCreamRecipeId,
} from './cream-composition.ts';
import { getRecipeCreamOptions } from './cream-option-copy.ts';
import { getLocalizedRecipePath } from '../../lib/i18n/routes.ts';
import { getRecipe, getRecipeContent } from './registry.ts';

void test('profiteroles start with the photographed condensed milk buttercream', () => {
  const eclairs = getRecipeContent('eclairs', 'uk');
  assert.ok(eclairs);

  assert.equal(resolveSelectedCreamRecipeId(eclairs, undefined), null);
  const unselected = composeRecipeWithCream(eclairs, null, null);
  assert.deepEqual(unselected.ingredientSections.map((s) => s.id), ['choux', 'condensed-milk-cream']);
  assert.equal(
    unselected.steps.some((step) => step.id === 'fill'),
    true,
  );
  assert.deepEqual(unselected.steps, eclairs.steps);
});

void test('the original profiterole filling opens the standalone card with the same ingredients and method', () => {
  const host = getRecipe('eclairs')!;
  const cream = getRecipe('condensed-milk-cream')!;
  for (const locale of ['uk', 'en', 'es'] as const) {
    const [original] = getRecipeCreamOptions(host, locale, (id) => getLocalizedRecipePath(id, locale)!);
    assert.equal(original.id, cream.id);
    assert.equal(original.title, cream.title[locale]);
    assert.equal(original.href, getLocalizedRecipePath(cream.id, locale));
  }
  assert.deepEqual(host.ingredientSections.find((part) => part.id === cream.id), cream.ingredientSections[0]);
  assert.deepEqual(host.steps.find((step) => step.id === cream.id), cream.steps[0]);
  assert(cream.relatedRecipeIds.includes(host.id));
});

void test('a selected cream contributes namespaced ingredients and steps before filling', () => {
  const eclairs = getRecipeContent('eclairs', 'uk');
  const custard = getRecipeContent('vanilla-egg-custard', 'uk');
  assert.ok(eclairs);
  assert.ok(custard);

  const selectedId = resolveSelectedCreamRecipeId(
    eclairs,
    'vanilla-egg-custard',
  );
  assert.equal(selectedId, 'vanilla-egg-custard');
  const composed = composeRecipeWithCream(eclairs, custard, selectedId);

  assert.equal(composed.ingredientSections.length, 2);
  assert(!composed.steps.some((step) => step.id === 'condensed-milk-cream'));
  assert(!composed.ingredientSections.some((section) => section.id === 'condensed-milk-cream'));
  assert.equal(composed.evidence?.status, 'suggested');
  assert(
    composed.ingredientSections[1].ingredients.every((ingredient) =>
      ingredient.id.startsWith('cream-vanilla-egg-custard-'),
    ),
  );
  assert.equal(composed.steps.at(-1)?.id, 'fill');
  assert(composed.steps.at(-2)?.id.startsWith('cream-vanilla-egg-custard-'));
  assert(
    composed.steps
      .flatMap((step) => step.cookIngredients ?? [])
      .filter((ingredient) => ingredient.ingredientId.includes('custard'))
      .every((ingredient) =>
        ingredient.ingredientId.startsWith('cream-vanilla-egg-custard-'),
      ),
  );
});

void test('an unsupported cream id is not accepted by the host recipe', () => {
  const eclairs = getRecipeContent('eclairs', 'en');
  assert.ok(eclairs);
  assert.equal(resolveSelectedCreamRecipeId(eclairs, 'unknown-cream'), null);
});

void test('fruit sponge roll recommends mascarpone cream and keeps buttercream as an alternative', () => {
  const roll = getRecipeContent('fruit-sponge-roll', 'uk');
  const mascarpone = getRecipeContent('mascarpone-whipped-cream', 'uk');
  assert.ok(roll);
  assert.ok(mascarpone);

  assert.deepEqual(roll.creamOptions, {
    recipeIds: ['mascarpone-whipped-cream', 'vanilla-buttercream'],
    recommendedRecipeId: 'mascarpone-whipped-cream',
  });
  const selectedId = resolveSelectedCreamRecipeId(
    roll,
    'mascarpone-whipped-cream',
  );
  const composed = composeRecipeWithCream(roll, mascarpone, selectedId);
  assert.equal(composed.steps.at(-1)?.id, 'serve-chilled');
  assert(
    composed.steps.at(-7)?.id.startsWith('cream-mascarpone-whipped-cream-'),
  );
  assert.equal(
    composed.ingredientSections.some((section) => section.id === 'cream'),
    false,
  );
});

void test('the complete roll method is visible before selection and follows either selected cream', () => {
  for (const locale of ['uk', 'en', 'es'] as const) {
    const roll = getRecipeContent('fruit-sponge-roll', locale)!;
    const baseIds = ['whip-eggs', 'fold-batter', 'bake-roll', 'roll-and-cool'];
    const assemblyIds = ['spread-jam', 'spread-cream', 'fill', 'make-ganache', 'coat-with-ganache', 'serve-chilled'];
    assert.deepEqual(
      composeRecipeWithCream(roll, null, null).steps.map((step) => step.id),
      [...baseIds, ...assemblyIds],
    );
    const unselected = composeRecipeWithCream(roll, null, null);
    assert.deepEqual(unselected.ingredientSections, roll.ingredientSections);
    assert.equal(unselected.steps.at(-1)?.id, 'serve-chilled');
    for (const id of ['spread-jam', 'spread-cream', 'fill']) {
      assert(unselected.steps.find((step) => step.id === id)?.media?.length);
    }
    for (const creamId of roll.creamOptions!.recipeIds) {
      const cream = getRecipeContent(creamId, locale)!;
      const composed = composeRecipeWithCream(roll, cream, creamId);
      assert.deepEqual(
        composed.steps.map((step) => step.id),
        [
          ...baseIds,
          ...cream.steps.map((step) => `cream-${creamId}-${step.id}`),
          ...assemblyIds,
        ],
      );
      assert.deepEqual(composed.ingredientSections.map((section) => section.id), ['sponge', 'filling', 'ganache']);
      assert(composed.ingredientSections[1].ingredients.some((line) => line.id.startsWith('cream-' + creamId)));
      assert.deepEqual(composed.ingredientSections[2].ingredients.map((line) => line.quantity.base), [
        { kind: 'exact', value: 150, unit: 'g' },
        { kind: 'exact', value: 200, unit: 'g' },
      ]);
      const ingredientIds = new Set(
        composed.ingredientSections.flatMap((section) =>
          section.ingredients.map((ingredient) => ingredient.id),
        ),
      );
      for (const step of composed.steps) {
        for (const ingredient of step.cookIngredients ?? [])
          assert(ingredientIds.has(ingredient.ingredientId));
      }
    }
  }
});
