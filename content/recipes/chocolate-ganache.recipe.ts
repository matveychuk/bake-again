import type { Recipe } from './recipe.types.ts';

const title = {
  uk: 'Шоколадний ганаш',
  en: 'Chocolate ganache',
  es: 'Ganache de chocolate',
};
const source = {
  id: 'ganache-author-bake',
  file: 'media/recipes/rulet_z_malunoyu/originals',
  locator:
    'IMG_2936–2939, 27 November 2026. Quantities and method confirmed by the author on 28 November.',
};
const provenance = {
  state: 'tested',
  sourceIds: [source.id],
} satisfies Recipe['baseProvenance'];

export const chocolateGanacheRecipe = {
  schemaVersion: 3,
  id: 'chocolate-ganache',
  routeSlug: 'chocolate-ganache',
  slug: {
    uk: 'shokoladnyi-hanash',
    en: 'chocolate-ganache',
    es: 'ganache-de-chocolate',
  },
  versionId: 'chocolate-ganache-v1',
  publicationStatus: 'published',
  translationState: { uk: 'reviewed', en: 'reviewed', es: 'reviewed' },
  translationReview: {
    date: '2026-11-28',
    reviewer: 'implementation',
    scope: 'Author instructions and corresponding localized copy.',
  },
  title,
  summary: {
    uk: 'Ганаш із чорного шоколаду й вершків для покриття одного бісквітного рулету.',
    en: 'Dark chocolate and cream ganache for coating one sponge roll.',
    es: 'Ganache de chocolate negro y nata para cubrir un brazo de gitano.',
  },
  categoryIds: [],
  situationIds: [],
  difficulty: 'easy',
  baseProvenance: provenance,
  timing: {
    activeMinutes: null,
    totalElapsedMinutes: null,
    planningNote: null,
    phases: [
      {
        id: 'ganache-rest',
        relatedStepId: 'make-ganache',
        duration: { kind: 'range', min: 2, max: 3, unit: 'minute' },
        label: {
          uk: 'Шоколад у гарячих вершках',
          en: 'Rest chocolate in hot cream',
          es: 'Reposo del chocolate en nata caliente',
        },
      },
    ],
  },
  yield: {
    default: {
      id: 'one-roll-coating',
      availability: 'default',
      provenance,
      count: { kind: 'exact', value: 1 },
      unit: 'batch',
      label: {
        uk: 'На 1 рулет',
        en: 'For 1 roll',
        es: 'Para 1 brazo de gitano',
      },
    },
    alternatives: [],
  },
  geometry: { state: 'notApplicable', default: null, alternatives: [] },
  configuration: {
    base: {
      geometryId: 'chocolate-ganache-base',
      yieldId: 'one-roll-coating',
      batchScale: 1,
    },
    geometryAdjustment: null,
    quantityAdjustment: {
      batchScale: { allowed: [0.5, 1, 1.5, 2] },
      useWhatIHave: {
        scalingAnchors: [
          { ingredientLineId: 'ganache-chocolate', allowedUnit: 'g' },
        ],
      },
    },
    ingredientScaling: { default: { kind: 'linear' } },
  },
  equipment: [],
  flourConfiguration: null,
  beforeStart: [],
  ingredientSections: [
    {
      id: 'ganache',
      title,
      lines: [
        {
          id: 'ganache-chocolate',
          options: [
            {
              ingredientId: 'ganache-chocolate',
              name: {
                uk: 'Чорний шоколад',
                en: 'Dark chocolate',
                es: 'Chocolate negro',
              },
            },
          ],
          quantity: {
            base: { kind: 'exact', value: 150, unit: 'g' },
            shopping: { mode: 'base' },
          },
        },
        {
          id: 'ganache-cream',
          options: [
            {
              ingredientId: 'ganache-cream',
              name: {
                uk: 'Рідкі вершки для збивання, від 33% жирності',
                en: 'Heavy cream or double cream, at least 33% fat, unwhipped',
                es: 'Nata líquida para montar, con al menos un 33 % de materia grasa',
              },
            },
          ],
          quantity: {
            base: { kind: 'exact', value: 200, unit: 'g' },
            shopping: { mode: 'base' },
          },
        },
      ],
    },
  ],
  steps: [
    {
      id: 'make-ganache',
      title: {
        uk: 'Приготуйте шоколадний ганаш',
        en: 'Make the chocolate ganache',
        es: 'Prepara la ganache de chocolate',
      },
      instruction: {
        uk: 'Дрібно наріжте шоколад або подрібніть його в блендері. Нагрійте рідкі вершки майже до кипіння й залийте ними шоколад. Зачекайте 2–3 хвилини, перемішайте до гладкості й дайте ганашу трохи охолонути.',
        en: 'Finely chop the chocolate with a knife or in a blender. Heat the unwhipped cream until just below boiling and pour it over the chocolate. Leave for 2–3 minutes, stir until smooth and let the ganache cool slightly.',
        es: 'Pica el chocolate fino con un cuchillo o en una picadora. Calienta la nata líquida hasta justo antes de que hierva y viértela sobre el chocolate. Espera 2–3 minutos, remueve hasta que quede uniforme y deja que se enfríe un poco.',
      },
      guidance: [
        {
          id: 'ganache-tip',
          kind: 'practicalTip',
          text: {
            uk: 'Вершки беріть рідкі, без збивання. Шоколад, подрібнений у блендері, швидко тане в гарячих вершках.',
            en: 'Use the cream without whipping it. Chocolate finely chopped in a blender melts quickly in the hot cream.',
            es: 'Usa la nata sin montar. El chocolate triturado en la picadora se funde enseguida en la nata caliente.',
          },
        },
        {
          id: 'ganache-ribbon',
          kind: 'checkpoint',
          text: {
            uk: 'Ганаш готовий до поливання, коли стікає з ложки густою стрічкою.',
            en: 'The ganache is ready to pour when it falls from a spoon in a thick ribbon.',
            es: 'La ganache está lista para verter cuando cae de la cuchara en forma de cinta espesa.',
          },
        },
      ],
      ingredientLineIds: ['ganache-chocolate', 'ganache-cream'],
      durationPhaseId: 'ganache-rest',
      mediaIds: ['ganache-ingredients', 'ganache-smooth'],
    },
  ],
  storage: null,
  makeAhead: null,
  variations: [],
  heroMediaId: 'ganache-smooth',
  media: [
    {
      id: 'ganache-ingredients',
      type: 'image',
      usage: ['step'],
      fit: 'cover',
      path: '/media/recipes/fruit-sponge-roll/author-2026-11-27/ganache-ingredients-2936.webp',
      alt: {
        uk: 'Плитка чорного шоколаду на тарілці, поруч пачка вершків',
        en: 'Dark chocolate on a plate beside a carton of cream',
        es: 'Chocolate negro en un plato junto a un envase de nata',
      },
    },
    {
      id: 'ganache-smooth',
      type: 'image',
      usage: ['hero', 'step'],
      fit: 'cover',
      path: '/media/recipes/fruit-sponge-roll/author-2026-11-27/smooth-ganache-2937.webp',
      alt: {
        uk: 'Гладкий шоколадний ганаш із блискучими слідами від ложки',
        en: 'Smooth chocolate ganache with glossy swirls from the spoon',
        es: 'Ganache de chocolate lisa y brillante con surcos de la cuchara',
      },
    },
  ],
  seo: {
    uk: {
      title: title.uk,
      description:
        'Ганаш із чорного шоколаду та вершків для бісквітного рулету. Як подрібнити шоколад, змішати з гарячими вершками й визначити густоту для поливання.',
    },
    en: {
      title: title.en,
      description:
        'Dark chocolate ganache for a sponge roll. Chop the chocolate, melt it with hot cream and check the consistency before pouring.',
    },
    es: {
      title: title.es,
      description:
        'Ganache de chocolate negro para cubrir un brazo de gitano. Cómo picar el chocolate, fundirlo con nata caliente y comprobar la consistencia.',
    },
  },
  searchMetadata: {
    datePublished: null,
    dateModified: '2026-11-28',
    dateModifiedVersionId: 'chocolate-ganache-v1',
    cookTimeMinutes: null,
    recipeCuisine: { uk: null, en: null, es: null },
    keywords: { uk: [title.uk], en: [title.en], es: [title.es] },
  },
  sources: [source],
  relatedRecipeIds: [],
  presentation: 'concise',
  contentGaps: [],
  discovery: {
    cardTitle: title,
    category: { uk: 'Покриття', en: 'Coating', es: 'Cobertura' },
    flourSummary: null,
    collectionIds: [],
    catalogue: false,
    imageKind: 'author-photo',
    sourceTitle: title.uk,
    launchPriority: 'Linked recipe',
    heroCandidate: 'Yes',
    source: source.locator,
    archiveSections: [],
    needsBeforePublishing: '',
  },
} satisfies Recipe;
