import type { ReactNode } from 'react';
import { Clock3 } from 'lucide-react';
import type { BeforeStartItem } from '@/content/recipes/recipe.types';
import { getLocalizedRecipePath } from '@/lib/i18n/routes';
import type { AppLocale } from '@/lib/i18n/config';
import { IngredientGuideText } from './ingredient-guide-text';
import styles from './recipe-plan-item.module.css';

export function RecipePlanNote({ text, items, locale }: { text: string; items?: BeforeStartItem[]; locale: AppLocale }) {
  const link = items?.find((item) => item.text[locale] === text)?.recipeLink;
  const href = link && getLocalizedRecipePath(link.recipeId, locale);
  const guide = link && href ? { label: link.label[locale], href } : undefined;
  return <IngredientGuideText text={text} guide={guide} />;
}

export function RecipePlanItem({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <article className={styles.item}>
      <div className={styles.heading}>
        <Clock3 aria-hidden="true" size={19} />
        <strong>{label}</strong>
      </div>
      <p>{children}</p>
    </article>
  );
}
