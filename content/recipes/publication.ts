import { getRecipeDocument } from './registry.ts';
import { isRecipeLocalePublishable } from '../../lib/i18n/publication.ts';
import { defaultLocale, type AppLocale } from '../../lib/i18n/config.ts';
import type { PublicationStatus } from './recipe.types.ts';

export function getRecipePublicationStatus(recipeId: string, locale?: AppLocale): PublicationStatus | null {
  const recipe = getRecipeDocument(recipeId)?.recipe;
  if (!recipe) return null;
  if (locale && recipe.publicationStatus === 'published' && !isRecipeLocalePublishable(recipe, locale)) {
    return 'unpublished';
  }
  return recipe.publicationStatus;
}

export function canReadRecipe(recipeId: string, localDevelopment: boolean, locale: AppLocale = defaultLocale): boolean {
  const status = getRecipePublicationStatus(recipeId, locale);
  return status === 'published' || (localDevelopment && status === 'unpublished');
}
