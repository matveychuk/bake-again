import { catalogLocaleCopy } from '@/content/recipes/catalog-locales';
import { canReadRecipe } from '@/content/recipes/publication';
import { recipeReaderCopy } from '@/content/recipes/reader-copy';
import type { AppLocale } from '@/lib/i18n/config';
import { getLocalizedRecipePath } from '@/lib/i18n/routes';
import { canViewDrafts } from '@/lib/runtime/local-development.server';
import { getRecipe } from '@/content/recipes/registry';
import { recipeInventoryView } from '@/content/recipes/inventory';
import { RecipeCard } from './recipe-card';
import discovery from '@/components/personal-state/recent-recipes.module.css';
import styles from './inventory-recipe-detail.module.css';
import { RecipeRelatedLink } from './recipe-related-link';

export async function RelatedRecipeNavigation({
  recipeIds,
  heading,
  locale,
}: {
  recipeIds: string[];
  heading?: string;
  locale: AppLocale;
}) {
  const preview =
    process.env.NODE_ENV === 'development' && (await canViewDrafts());
  const links = recipeIds.flatMap((id) => {
    const href = getLocalizedRecipePath(id, locale);
    const title = catalogLocaleCopy[id]?.title[locale];
    return href && title && canReadRecipe(id, preview, locale)
      ? [{ id, href, title }]
      : [];
  });
  if (!links.length) return null;

  if (heading) {
    return (
      <nav className={discovery.section} aria-label={heading}>
        <h2 className={discovery.title}>{heading}</h2>
        <div className={discovery.discoveryGrid}>
          {links.map(({ id, href, title }) => {
            const item = recipeInventoryView(getRecipe(id, locale)!, locale);
            return (
              <RecipeCard
                key={id}
                variant="discovery"
                recipe={{
                  id, href, title, locale, image: item.image, alt: item.imageAlt,
                  cardImage: item.cardImage, cardAlt: item.cardImageAlt?.[locale],
                  cardImagePosition: item.cardImagePosition,
                }}
              />
            );
          })}
        </div>
      </nav>
    );
  }
  return (
    <nav
      className={styles.sectionNavigation}
      aria-label={recipeReaderCopy[locale].recipeParts}
    >
      {links.map(({ href, title }) => (
        <RecipeRelatedLink key={href} href={href}>
          {title}
        </RecipeRelatedLink>
      ))}
    </nav>
  );
}
