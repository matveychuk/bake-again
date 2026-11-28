import type { Recipe } from './recipe.types.ts';
import { getRecipe } from './registry.ts';
import type { AppLocale } from '../../lib/i18n/config.ts';
export type CreamOptionCopy = { title: string; description: string };
export const reusableCreamRecipeIds = [
  'mascarpone-whipped-cream',
  'vanilla-egg-custard',
  'eggless-vanilla-custard',
  'vanilla-buttercream',
  'condensed-milk-cream',
  'sour-cream',
  'lemon-cream-cheese',
] as const;

export function isReusableCreamRecipeId(
  recipeId: string,
): recipeId is (typeof reusableCreamRecipeIds)[number] {
  return reusableCreamRecipeIds.some((candidate) => candidate === recipeId);
}

export function getCreamOptionCopy(
  recipeId: string,
  locale: AppLocale,
): CreamOptionCopy {
  const recipe = getRecipe(recipeId);
  return (
    recipe?.creamOption?.[locale] ?? {
      title: recipe?.discovery.cardTitle[locale] ?? recipeId,
      description: recipe?.summary[locale] ?? '',
    }
  );
}

export function getRecipeCreamOptions(
  host: Recipe | undefined,
  locale: AppLocale,
  pathFor: (id: string) => string,
) {
  if (!host?.creamOptions) return [];
  const { recipeIds, recommendedRecipeId, includedCreamId } = host.creamOptions;
  const ids = includedCreamId ? [includedCreamId, ...recipeIds] : recipeIds;
  return ids
    .map((id) => ({
      id,
      href: pathFor(id),
      ...getCreamOptionCopy(id, locale),
    }))
    .sort(
      (a, b) =>
        Number(b.id === recommendedRecipeId) -
        Number(a.id === recommendedRecipeId),
    );
}
