import type { IngredientGuide } from '@/content/recipes/localized-recipe.types';
import styles from './recipe-ingredient-list.module.css';

export function IngredientGuideText({ text, guide }: { text: string; guide?: IngredientGuide }) {
  if (!guide) return text;
  const start = text.indexOf(guide.label);
  if (start < 0) return text;
  return (
    <>
      {text.slice(0, start)}
      <a className={styles.guide} href={guide.href}>{guide.label}</a>
      {text.slice(start + guide.label.length)}
    </>
  );
}
