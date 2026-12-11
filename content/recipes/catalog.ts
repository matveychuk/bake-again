import { getLocalizedRecipePath } from '../../lib/i18n/routes.ts';
import { recipeInventory, recipeInventoryView } from './inventory.ts';
import { catalogLocaleCopy } from './catalog-locales.ts';
import { catalogOrder } from './catalog-order.ts';
import { getRecipe, projectRecipeContent } from './registry.ts';
import { getRecipePublicationStatus } from './publication.ts';
import type { AppLocale } from '../../lib/i18n/config.ts';
import { formatElapsedMinutes } from '../../lib/i18n/format.ts';
import { getUiMessages } from '../../lib/i18n/messages.ts';
import {
  getLocalizedRecipeCollection,
  type RecipeCollectionId,
} from './collections.ts';
import type { PublicationStatus } from './recipe.types.ts';
import type { StructuredRecipeOverview } from './localized-recipe.types.ts';

export type CatalogScope = 'published' | 'unpublished' | 'all';
export type RecipeCatalogEntry = {
  id: string;
  title: string;
  /** Search-only classification; never rendered above the title. */
  category: string;
  detail: string | null;
  difficulty: string | null;
  flour: string;
  image: string;
  alt: string;
  cardImage?: string;
  cardAlt?: string;
  cardImagePosition?: 'left-quarter';
  href: string;
  publicationStatus: PublicationStatus;
  imageKind: 'generated-preview' | 'author-photo' | 'edited-author-photo';
  collections: Array<{ id: RecipeCollectionId; label: string }>;
};

export function cardTime(
  locale: AppLocale,
  timing: StructuredRecipeOverview['timing'],
): string | null {
  const total = timing.totalElapsedMinutes;
  const minutes = total ?? timing.activeMinutes;
  if (minutes === null) return null;
  const duration = formatElapsedMinutes(locale, minutes);
  const messages = getUiMessages(locale).recipe;
  return `${total === null ? messages.activeTime : messages.totalTime}: ${duration}`;
}

/** Public by default. Editorial callers must explicitly request unpublished records. */
export function getRecipeCatalog(
  locale: AppLocale,
  scope: CatalogScope = 'published',
): RecipeCatalogEntry[] {
  const entries: RecipeCatalogEntry[] = recipeInventory.flatMap((recipe) => {
    const publicationStatus = getRecipePublicationStatus(recipe.id, locale);
    if (
      !publicationStatus ||
      publicationStatus === 'archived' ||
      (scope !== 'all' && publicationStatus !== scope)
    )
      return [];
    const copy = catalogLocaleCopy[recipe.id];
    const localized = getRecipe(recipe.id, locale)!;
    const inventory = recipeInventoryView(localized, locale);
    const overview = projectRecipeContent(localized, locale).overview;
    const messages = getUiMessages(locale).recipe;
    const difficulty = overview?.difficulty;
    return [
      {
        id: recipe.id,
        title: copy?.title[locale] ?? recipe.title,
        category: copy?.category[locale] ?? recipe.category,
        detail: overview ? cardTime(locale, overview.timing) : null,
        difficulty: difficulty
          ? `${messages.difficulty}: ${difficulty === 'easy' ? messages.difficultyEasy : difficulty === 'medium' ? messages.difficultyMedium : messages.difficultyAdvanced}`
          : null,
        flour: overview?.flour.replace(' Bread', '') ?? '',
        image: inventory.image,
        cardImage: inventory.cardImage,
        imageKind: inventory.imageKind,
        alt: inventory.imageAlt,
        cardAlt: inventory.cardImageAlt?.[locale],
        cardImagePosition: inventory.cardImagePosition,
        href: getLocalizedRecipePath(recipe.id, locale)!,
        publicationStatus,
        collections: inventory.collectionIds.map((id) => ({
          id,
          label: getLocalizedRecipeCollection(id, locale),
        })),
      },
    ];
  });

  // Keep editorial inventories and local drafts in source order. Public filters
  // inherit discovery order; search applies its relevance score afterwards.
  if (scope !== 'published') return entries;
  const ranks = new Map(catalogOrder[locale].map((id, index) => [id, index]));
  // Newly published recipes remain visible after curated entries, in source order.
  return entries.sort(
    (a, b) => (ranks.get(a.id) ?? ranks.size) - (ranks.get(b.id) ?? ranks.size),
  );
}

/** @deprecated Use getRecipeCatalog(locale) in locale-aware surfaces. */
export const recipeCatalog = getRecipeCatalog('en');
