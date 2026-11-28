import type { Recipe } from './recipe.types.ts';

const title = {
  uk: 'Масляний крем зі згущеним молоком',
  en: 'Condensed milk buttercream',
  es: 'Crema de mantequilla y leche condensada',
};

const source = {
  id: 'condensed-milk-cream-author',
  file: 'media/recipes/eclairs/2026-10-31/',
  locator: 'IMG_2432, filling the profiteroles. Sasha confirmed the method, quantities and five-minute preparation time when starting with softened butter on 28 November 2026.',
};

const provenance = {
  state: 'tested',
  sourceIds: [source.id],
} satisfies Recipe['baseProvenance'];

export const condensedMilkCreamRecipe = {
  schemaVersion: 3,
  id: 'condensed-milk-cream',
  routeSlug: 'condensed-milk-cream',
  slug: {
    uk: 'maslianyi-krem-zi-zghushchenym-molokom',
    en: 'condensed-milk-buttercream',
    es: 'crema-de-mantequilla-y-leche-condensada',
  },
  versionId: 'condensed-milk-cream-v1',
  publicationStatus: 'published',
  translationState: { uk: 'reviewed', en: 'reviewed', es: 'reviewed' },
  translationReview: {
    date: '2026-11-28', reviewer: 'implementation',
    scope: 'Author-confirmed filling, quantities and photographed use in profiteroles.',
  },
  title,
  summary: {
    uk: 'Цим кремом я наповнюю охололі профітролі. Для нього беру м’яке вершкове масло й згущене молоко, а готовий крем кладу в тістечка чайною ложкою.',
    en: 'I fill cooled profiteroles with this buttercream. I mix softened butter with sweetened condensed milk, then spoon the filling into each shell with a teaspoon.',
    es: 'Con esta crema relleno los profiteroles una vez fríos. Mezclo mantequilla blanda con leche condensada y pongo la crema en cada pieza con una cucharita.',
  },
  creamOption: {
    uk: { title: title.uk, description: 'Крем із двох інгредієнтів, яким я наповнила профітролі на фото.' },
    en: { title: title.en, description: 'The two-ingredient filling I used for the profiteroles in the photos.' },
    es: { title: title.es, description: 'La crema de dos ingredientes que usé para rellenar los profiteroles de las fotos.' },
  },
  categoryIds: [],
  situationIds: [],
  difficulty: 'easy',
  baseProvenance: provenance,
  timing: {
    activeMinutes: 5,
    totalElapsedMinutes: 5,
    planningNote: {
      text: {
        uk: 'Якщо масло вже м’яке, крем буде готовий за 5 хвилин.',
        en: 'If the butter is already soft, the buttercream will be ready in 5 minutes.',
        es: 'Si la mantequilla ya está blanda, la crema estará lista en 5 minutos.',
      },
    },
    phases: [],
  },
  yield: {
    default: {
      id: 'one-batch', label: { uk: '1 порція крему', en: '1 batch of buttercream', es: '1 tanda de crema' },
      count: { kind: 'exact', value: 1 }, unit: 'batch', provenance, availability: 'default',
    },
    alternatives: [],
  },
  geometry: { state: 'notApplicable', default: null, alternatives: [] },
  configuration: {
    base: { geometryId: 'condensed-milk-cream-base', yieldId: 'one-batch', batchScale: 1 },
    geometryAdjustment: null,
    quantityAdjustment: {
      batchScale: { allowed: [0.5, 1, 1.5, 2] },
      useWhatIHave: { scalingAnchors: [{ ingredientLineId: 'filling-butter', allowedUnit: 'g' }] },
    },
    ingredientScaling: { default: { kind: 'linear' } },
  },
  equipment: [
    { id: 'bowl', name: { uk: 'миска', en: 'bowl', es: 'bol' } },
    { id: 'spatula', name: { uk: 'лопатка', en: 'spatula', es: 'espátula' } },
  ],
  flourConfiguration: null,
  beforeStart: [],
  ingredientSections: [{
    id: 'condensed-milk-cream',
    title,
    lines: [
      {
        id: 'filling-butter',
        options: [{ ingredientId: 'filling-butter', name: {
          uk: 'Вершкове масло', en: 'Butter', es: 'Mantequilla',
        } }],
        quantity: { base: { kind: 'exact', value: 200, unit: 'g' }, shopping: { mode: 'base' } },
      },
      {
        id: 'condensed-milk',
        options: [{ ingredientId: 'condensed-milk', name: {
          uk: 'Згущене молоко', en: 'Sweetened condensed milk', es: 'Leche condensada',
        } }],
        quantity: { base: { kind: 'exact', value: 100, unit: 'ml' }, shopping: { mode: 'base' } },
      },
    ],
  }],
  steps: [{
    id: 'condensed-milk-cream',
    title: {
      uk: 'Змішайте масло зі згущеним молоком',
      en: 'Mix the butter with the condensed milk',
      es: 'Mezcla la mantequilla con la leche condensada',
    },
    instruction: {
      uk: 'Покладіть масло в миску й притисніть лопаткою. Щойно воно легко розмазується, можна додавати згущене молоко. Перемішуйте, час від часу збираючи масло зі стінок і дна миски, доки крем не стане гладким.',
      en: 'Press the butter against the side of a bowl with a spatula. Once it spreads easily, add the condensed milk. Stir until smooth, scraping the sides and bottom of the bowl to work in any pieces of butter.',
      es: 'Presiona la mantequilla contra la pared del bol con una espátula. Cuando se unte con facilidad, añade la leche condensada. Mezcla hasta que la crema quede lisa, recogiendo la mantequilla que quede en el fondo y las paredes.',
    },
    guidance: [],
    ingredientLineIds: ['filling-butter', 'condensed-milk'],
    equipmentIds: ['bowl', 'spatula'],
  }],
  storage: null,
  makeAhead: null,
  variations: [],
  heroMediaId: 'buttercream-in-profiterole',
  media: [{
    id: 'buttercream-in-profiterole',
    type: 'image',
    usage: ['hero'],
    fit: 'cover',
    path: '/media/recipes/eclairs/author-2026-10-31/filled-shell-2432.webp',
    alt: {
      uk: 'Світлий масляний крем у розкритому профітролі',
      en: 'Pale buttercream inside an opened profiterole',
      es: 'Crema de mantequilla en el interior de un profiterol abierto',
    },
  }],
  seo: {
    uk: { title: title.uk, description: 'Крем для профітролів із 200 г м’якого вершкового масла й 100 мл згущеного молока. Як перевірити м’якість масла та змішати крем лопаткою.' },
    en: { title: title.en, description: 'Make a profiterole filling with 200 g of softened butter and 100 ml of sweetened condensed milk. Check the butter with a spatula, then mix until smooth.' },
    es: { title: title.es, description: 'Relleno para profiteroles con 200 g de mantequilla blanda y 100 ml de leche condensada. Cómo comprobar el punto de la mantequilla y mezclar la crema.' },
  },
  searchMetadata: {
    datePublished: null, dateModified: '2026-11-28', dateModifiedVersionId: 'condensed-milk-cream-v1',
    cookTimeMinutes: null, recipeCuisine: { uk: null, en: null, es: null },
    keywords: { uk: [title.uk], en: [title.en], es: [title.es] },
  },
  sources: [source],
  relatedRecipeIds: ['eclairs'],
  presentation: 'concise',
  contentGaps: [],
  discovery: {
    cardTitle: title,
    category: { uk: 'Крем', en: 'Cream', es: 'Crema' },
    flourSummary: null, collectionIds: [], catalogue: false, imageKind: 'author-photo',
    sourceTitle: title.uk, launchPriority: 'Linked recipe', heroCandidate: 'Yes',
    source: source.locator, archiveSections: [], needsBeforePublishing: '',
  },
} satisfies Recipe;
