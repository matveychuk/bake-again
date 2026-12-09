import type {
  Duration,
  Quantity,
  Unit,
} from '../../content/recipes/recipe.types.ts';
import type { AppLocale } from './config.ts';

const localeTags: Record<AppLocale, string> = { en: 'en', es: 'es', uk: 'uk' };

const unitLabels: Record<
  AppLocale,
  Record<Unit, { one: string; other: string }>
> = {
  en: {
    g: { one: 'g', other: 'g' },
    ml: { one: 'ml', other: 'ml' },
    piece: { one: 'pc', other: 'pcs' },
    tsp: { one: 'tsp', other: 'tsp' },
    tbsp: { one: 'tbsp', other: 'tbsp' },
    packet: { one: 'packet', other: 'packets' },
    cup: { one: 'cup', other: 'cups' },
    pinch: { one: 'pinch', other: 'pinches' },
  },
  es: {
    g: { one: 'g', other: 'g' },
    ml: { one: 'ml', other: 'ml' },
    piece: { one: 'ud.', other: 'uds.' },
    tsp: { one: 'cdta.', other: 'cdtas.' },
    tbsp: { one: 'cda.', other: 'cdas.' },
    packet: { one: 'sobre', other: 'sobres' },
    cup: { one: 'taza', other: 'tazas' },
    pinch: { one: 'pizca', other: 'pizcas' },
  },
  uk: {
    g: { one: 'г', other: 'г' },
    ml: { one: 'мл', other: 'мл' },
    piece: { one: 'шт.', other: 'шт.' },
    tsp: { one: 'ч. л.', other: 'ч. л.' },
    tbsp: { one: 'ст. л.', other: 'ст. л.' },
    packet: { one: 'пакет', other: 'пакетів' },
    cup: { one: 'склянка', other: 'склянок' },
    pinch: { one: 'дрібка', other: 'дрібок' },
  },
};

const durationLabels: Record<
  AppLocale,
  Record<Duration['unit'], { one: string; other: string }>
> = {
  en: {
    second: { one: 'sec', other: 'sec' },
    minute: { one: 'min', other: 'min' },
    hour: { one: 'hour', other: 'hours' },
  },
  es: {
    second: { one: 's', other: 's' },
    minute: { one: 'min', other: 'min' },
    hour: { one: 'h', other: 'h' },
  },
  uk: {
    second: { one: 'с', other: 'с' },
    minute: { one: 'хв', other: 'хв' },
    hour: { one: 'год', other: 'год' },
  },
};

const asNeeded: Record<AppLocale, string> = {
  en: 'As needed',
  es: 'Según sea necesario',
  uk: 'За потреби',
};

const minimumPrefix: Record<AppLocale, string> = {
  en: 'At least',
  es: 'Como mínimo',
  uk: 'Щонайменше',
};

function pluralForm(locale: AppLocale, value: number) {
  return new Intl.PluralRules(localeTags[locale]).select(value) === 'one'
    ? 'one'
    : 'other';
}

export function formatNumber(
  locale: AppLocale,
  value: number,
  maximumFractionDigits = 2,
): string {
  return new Intl.NumberFormat(localeTags[locale], {
    maximumFractionDigits,
    minimumFractionDigits: 0,
  }).format(value);
}

export function formatUnit(
  locale: AppLocale,
  unit: Unit,
  value: number,
): string {
  if (locale === 'uk' && (unit === 'cup' || unit === 'pinch')) {
    const form = new Intl.PluralRules('uk').select(value);
    if (form === 'one') return unitLabels.uk[unit].one;
    if (form === 'many') return unitLabels.uk[unit].other;
    return unit === 'cup' ? 'склянки' : 'дрібки';
  }
  return unitLabels[locale][unit][pluralForm(locale, value)];
}

export function formatQuantity(
  locale: AppLocale,
  quantity: Quantity | null,
): string {
  if (!quantity) return asNeeded[locale];
  if (quantity.kind === 'range') {
    if (quantity.min === 0) {
      const upTo = { uk: 'до', en: 'up to', es: 'hasta' }[locale];
      return `${upTo} ${formatNumber(locale, quantity.max)} ${formatUnit(locale, quantity.unit, quantity.max)}`;
    }
    return `${formatNumber(locale, quantity.min)}–${formatNumber(locale, quantity.max)} ${formatUnit(locale, quantity.unit, quantity.max)}`;
  }
  const unit = formatUnit(locale, quantity.unit, quantity.value);
  if (quantity.display === 'unitOnly' && quantity.value === 1) return unit;
  const fractions: Partial<Record<number, string>> = { 0.25: '¼', 0.5: '½' };
  if (quantity.display === 'fraction' && fractions[quantity.value]) {
    return `${fractions[quantity.value]} ${unit}`;
  }
  const amount = quantity.unit === 'tsp' && quantity.value === 0.125
    ? '⅛'
    : formatNumber(locale, quantity.value);
  return `${amount} ${unit}`;
}

export function formatDuration(locale: AppLocale, duration: Duration): string {
  const label = (value: number) =>
    durationLabels[locale][duration.unit][pluralForm(locale, value)];
  if (duration.kind === 'range') {
    if (
      duration.unit === 'minute' &&
      duration.min < 60 &&
      duration.max >= 60 &&
      duration.max % 60 === 0
    ) {
      return `${formatDuration(locale, { kind: 'exact', value: duration.min, unit: 'minute' })}–${formatDuration(locale, { kind: 'exact', value: duration.max / 60, unit: 'hour' })}`;
    }
    return `${formatNumber(locale, duration.min)}–${formatNumber(locale, duration.max)} ${label(duration.max)}`;
  }
  if (duration.kind === 'minimum') {
    return `${minimumPrefix[locale]} ${formatNumber(locale, duration.min)} ${label(duration.min)}`;
  }
  return `${formatNumber(locale, duration.value)} ${label(duration.value)}`;
}

/** Human-readable elapsed minutes without flattening long durations to minutes. */
export function formatElapsedMinutes(
  locale: AppLocale,
  totalMinutes: number,
): string {
  if (totalMinutes < 60) {
    return formatDuration(locale, {
      kind: 'exact',
      value: totalMinutes,
      unit: 'minute',
    });
  }
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  const hourLabel = formatDuration(locale, {
    kind: 'exact',
    value: hours,
    unit: 'hour',
  });
  return minutes === 0
    ? hourLabel
    : `${hourLabel} ${formatDuration(locale, {
        kind: 'exact',
        value: minutes,
        unit: 'minute',
      })}`;
}

export function formatRecipeCount(locale: AppLocale, count: number): string {
  const label = {
    en: pluralForm(locale, count) === 'one' ? 'recipe' : 'recipes',
    es: pluralForm(locale, count) === 'one' ? 'receta' : 'recetas',
    uk: pluralForm(locale, count) === 'one' ? 'рецепт' : 'рецептів',
  }[locale];
  return `${formatNumber(locale, count, 0)} ${label}`;
}
