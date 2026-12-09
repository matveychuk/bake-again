import { IngredientGuideText } from './ingredient-guide-text';
import type { IngredientGuide } from '@/content/recipes/localized-recipe.types';
import { cn } from '@/lib/utils';
import type { AppLocale } from '@/lib/i18n/config';
import { getUiMessages } from '@/lib/i18n/messages';
import styles from './recipe-ingredient-list.module.css';

export type RecipeIngredientListItem = {
  id: string;
  name: string;
  guide?: IngredientGuide;
  primary?: string;
  secondary?: string;
  note?: string;
  notes?: string[];
  optional?: boolean;
  after?: React.ReactNode;
};

export function RecipeIngredientList({
  items,
  className,
  locale = 'en',
  variant = 'full',
  sections,
}: {
  items: RecipeIngredientListItem[];
  className?: string;
  locale?: AppLocale;
  variant?: 'full' | 'compact';
  sections?: Array<{
    id: string;
    title: string;
    items: RecipeIngredientListItem[];
  }>;
}) {
  const optionalLabel = getUiMessages(locale).recipe.optional;

  if (sections && sections.length > 1) {
    return (
      <div className={styles.sections}>
        {sections.map((section) => (
          <section key={section.id}>
            <h3>{section.title}</h3>
            <RecipeIngredientList
              items={section.items}
              locale={locale}
              variant={variant}
              className={className}
            />
          </section>
        ))}
      </div>
    );
  }

  return (
    <ul
      className={cn(
        styles.list,
        variant === 'compact' && styles.compact,
        className,
      )}
    >
      {items.map((item) => {
        const notes = [
          ...new Set(
            [item.note, ...(item.notes ?? [])].filter((note): note is string =>
              Boolean(note),
            ),
          ),
        ];
        const primary =
          notes.length > 0 &&
          item.primary === getUiMessages(locale).personal.asNeeded
            ? undefined
            : item.primary;
        return (
          <li key={item.id}>
            <div className={styles.copy}>
              <span>
                <IngredientGuideText text={item.name} guide={item.guide} />
                {item.optional ? ` (${optionalLabel})` : ''}
              </span>
              {notes.map((note) => (
                <small key={note}>{note}</small>
              ))}
              {item.after && <div className={styles.after}>{item.after}</div>}
            </div>
            {(primary || item.secondary) && (
              <div className={styles.amounts}>
                {primary && <strong>{primary}</strong>}
                {item.secondary && <span>{item.secondary}</span>}
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
