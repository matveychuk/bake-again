import type { Metadata } from 'next';
import type { AppLocale } from '../i18n/config.ts';
import { supportedLocales } from '../i18n/config.ts';
import { isUiLocalePublishable } from '../i18n/publication.ts';
import { getLocalizedRecipePath } from '../i18n/routes.ts';
import { recipePresentation } from './recipes.ts';
import { absoluteUrl, siteName } from './site.ts';

export const defaultShareCards = {
  uk: {
    path: '/social/bake-again-home-uk-v5.webp',
    alt: 'Домашній «Наполеон» у розрізі. Унизу напис «Випічка без глютену» і назва Bake Again.',
  },
  es: {
    path: '/social/bake-again-home-es-v5.webp',
    alt: 'Tarta Napoleón casera con una porción cortada. Debajo se lee «Repostería sin gluten» junto al nombre de Bake Again.',
  },
  en: {
    path: '/social/bake-again-home-en-v5.webp',
    alt: 'Homemade Napoleon cake with a wedge cut out. The strip below reads “Gluten-free baking” and “Bake Again.”',
  },
} satisfies Record<AppLocale, { path: string; alt: string }>;

type SharingOptions = {
  title: string;
  description: string;
  locale: AppLocale;
  path?: string;
  image?: string;
  imageAlt?: string;
};

export function sharingMetadata({
  title, description, locale, path, image, imageAlt,
}: SharingOptions): Pick<Metadata, 'openGraph' | 'twitter'> {
  const card = defaultShareCards[locale];
  const images = [{
    url: absoluteUrl(image ?? card.path),
    alt: image ? imageAlt ?? title : card.alt,
    ...(!image && { width: 1200, height: 630, type: 'image/webp' }),
  }];
  return {
    openGraph: {
      type: 'website',
      title,
      description,
      siteName,
      locale: { uk: 'uk_UA', en: 'en_GB', es: 'es_ES' }[locale],
      ...(path && { url: absoluteUrl(path) }),
      images,
    },
    twitter: { card: 'summary_large_image', title, description, images },
  };
}

export function pageMetadata({
  title, description, path, locale, locales = supportedLocales, indexable = true, image, imageAlt,
}: SharingOptions & {
  path: string;
  locales?: readonly AppLocale[];
  indexable?: boolean;
}): Metadata {
  const ready = indexable && isUiLocalePublishable(locale);
  const languages = Object.fromEntries(
    locales
      .filter(isUiLocalePublishable)
      .map((language) => [
        language,
        absoluteUrl(path.replace(/^\/(uk|en|es)(?=\/|$)/, `/${language}`)),
      ]),
  );
  if (languages.en) languages['x-default'] = languages.en;
  return {
    title,
    description,
    robots: ready
      ? { index: true, follow: true }
      : { index: false, follow: false },
    ...(ready && { alternates: { canonical: absoluteUrl(path), languages } }),
    ...sharingMetadata({ title, description, locale, path, image, imageAlt }),
  };
}

export function recipeMetadata(id: string, locale: AppLocale): Metadata {
  const page = recipePresentation(id, locale);
  if (!page) return { robots: { index: false, follow: false } };
  const metadata = pageMetadata({
    title: `${page.seoTitle} — ${siteName}`,
    description: page.seoDescription,
    path: page.path,
    locale,
    locales: page.locales,
    indexable: page.indexable,
    image: page.image || undefined,
    imageAlt: page.image ? page.alt : undefined,
  });
  if (page.indexable && isUiLocalePublishable(locale))
    metadata.alternates = {
      canonical: absoluteUrl(page.path),
      languages: {
        ...Object.fromEntries(
          page.locales
            .filter(isUiLocalePublishable)
            .map((language) => [
              language,
              absoluteUrl(getLocalizedRecipePath(id, language)!),
            ]),
        ),
        ...(page.locales.includes('en') && {
          'x-default': absoluteUrl(getLocalizedRecipePath(id, 'en')!),
        }),
      },
    };
  if (metadata.openGraph)
    metadata.openGraph = { ...metadata.openGraph, type: 'article' };
  return metadata;
}
