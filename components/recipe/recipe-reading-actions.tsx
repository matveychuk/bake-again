import type { ReactNode } from 'react';
/* oxlint-disable next/no-html-link-for-pages -- vinext preview currently fails when next/link is hydrated */
import { RecipeCookLink } from './recipe-quantity-navigation';
import { ArrowDown, Play } from 'lucide-react';
import { recipeReaderCopy } from '@/content/recipes/reader-copy';
import type { AppLocale } from '@/lib/i18n/config';
import { getUiMessages } from '@/lib/i18n/messages';
import { cookStepHref } from '@/lib/persistence/cook-mode';
import styles from './recipe-reading-actions.module.css';

/** The recipe's existing anchor navigation, shared with the Design Lab. */
export function RecipeSectionNavigation({
  locale,
  ingredientsHref = '#ingredients',
  methodHref = '#recipe-method',
  stepLink,
}: {
  locale: AppLocale;
  ingredientsHref?: string;
  methodHref?: string | null;
  stepLink?: { href: string; label: string };
}) {
  const copy = recipeReaderCopy[locale];
  return (
    <nav className={styles.navigation} aria-label={copy.onThisPage}>
      <a href={ingredientsHref}>
        <span>{copy.toIngredients}</span>
        <ArrowDown size={16} aria-hidden="true" />
      </a>
      {methodHref && (
        <a href={methodHref}>
          <span>{copy.toSteps}</span>
          <ArrowDown size={16} aria-hidden="true" />
        </a>
      )}
      {stepLink && (
        <a href={stepLink.href}>
          <span>{stepLink.label}</span>
          <ArrowDown size={16} aria-hidden="true" />
        </a>
      )}
    </nav>
  );
}

/** The existing Cook Mode entry, now placed beside the written method. */
export function RecipeCookEntry({
  locale,
  href,
  needsCream = false,
  hasMethod = true,
  secondaryAction,
  heading,
  step,
}: {
  locale: AppLocale;
  href: string;
  needsCream?: boolean;
  hasMethod?: boolean;
  secondaryAction?: ReactNode;
  heading?: ReactNode;
  step?: { id: string; title: string };
}) {
  const copy = recipeReaderCopy[locale];
  const messages = getUiMessages(locale).recipe;
  if (step) {
    if (needsCream) return null;
    return (
      <div className={styles.stepEntry}>
        <RecipeCookLink
          variant="link"
          href={cookStepHref(href, step.id)}
          label={`${copy.cookFromStep}: ${step.title}`}
        >
          <Play size={16} aria-hidden="true" />
          <span>{copy.cookFromStep}</span>
        </RecipeCookLink>
      </div>
    );
  }
  return (
    <div className={`${styles.cookEntry} ${heading ? styles.withHeading : ''}`}>
      {heading && <div className={styles.methodTitle}>{heading}</div>}
      <div className={styles.cookActions}>
        <RecipeCookLink
          variant="default"
          href={href}
          launch={!needsCream && hasMethod}
        >
          {!needsCream && (
            <Play size={16} fill="currentColor" aria-hidden="true" />
          )}
          <span>
            {needsCream
              ? messages.chooseCreamBeforeCooking
              : hasMethod
                ? copy.cookStepByStep
                : messages.openCookMode}
          </span>
        </RecipeCookLink>
        {secondaryAction && (
          <div className={styles.secondaryAction}>{secondaryAction}</div>
        )}
      </div>
      <p>
        {hasMethod
          ? copy.cookModeDescription
          : messages.methodPendingDescription}
      </p>
    </div>
  );
}
