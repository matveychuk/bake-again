import { RecipeCard } from '@/components/recipe/recipe-card';
import styles from '@/components/personal-state/recent-recipes.module.css';
import {
  recipeCollections,
  type RecipeCollectionId,
} from '@/content/recipes/collections';
import { searchRecipes } from '@/content/recipes/search';
import type { AppLocale } from '@/lib/i18n/config';
import { getUiMessages } from '@/lib/i18n/messages';
import { localeHomePath } from '@/lib/i18n/routes';

export function OtherCollections({
  locale,
  current,
  query = '',
}: {
  locale: AppLocale;
  current: RecipeCollectionId;
  query?: string;
}) {
  const recipes = searchRecipes(locale, query);
  const cards = recipeCollections.flatMap((collection) => {
    if (collection.id === current) return [];
    const members = recipes.filter((recipe) =>
      recipe.collections.some(({ id }) => id === collection.id),
    );
    const cover =
      members.find(({ id }) => id === collection.coverRecipeId) ?? members[0];
    if (!cover) return [];

    const params = new URLSearchParams({ collection: collection.id });
    if (query) params.set('q', query);
    return (
      <RecipeCard
        key={collection.id}
        recipe={{ ...cover, locale }}
        variant="discovery"
        discoveryLink={{
          title: collection.title[locale],
          href: `${localeHomePath(locale)}?${params}#recipes`,
        }}
      />
    );
  });
  if (!cards.length) return null;

  return (
    <section
      className={styles.section}
      aria-labelledby="other-collections-title"
    >
      <h2 className={styles.title} id="other-collections-title">
        {getUiMessages(locale).home.otherCollections}
      </h2>
      <div className={styles.discoveryGrid}>{cards}</div>
    </section>
  );
}
