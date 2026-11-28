import type { Recipe } from './recipe.types.ts';

export const cottageCheeseWafflesRecipe = {
  schemaVersion: 3,
  id: 'cottage-cheese-waffles',
  versionId: 'cottage-cheese-waffles-source-v1',
  publicationStatus: 'published',
  translationState: {
    uk: 'reviewed',
    en: 'reviewed',
    es: 'reviewed',
  },
  slug: {
    en: 'cottage-cheese-waffles',
    es: 'cottage-cheese-waffles',
    uk: 'cottage-cheese-waffles',
  },
  title: {
    en: 'Gluten-free cottage cheese waffles',
    es: 'Gofres de queso fresco sin gluten',
    uk: 'Безглютенові сирні вафлі',
  },
  summary: {
    en: 'For these breakfast waffles, I blend dry curd cottage cheese with eggs and plain yoghurt. They come out so tender they melt in your mouth. Any jam goes well with them, but cherry is my favourite.',
    es: 'Para estos gofres de desayuno, trituro el queso fresco con los huevos y el yogur natural. Quedan tan tiernos que se deshacen en la boca. Les va bien cualquier mermelada, aunque mi favorita es la de cereza.',
    uk: 'Для цих вафель я збиваю кисломолочний сир з яйцями та натуральним йогуртом. Вафлі виходять такі ніжні, що тануть у роті. На сніданок люблю їх із варенням, особливо з вишневим.',
  },
  categoryIds: [],
  situationIds: [],
  difficulty: 'easy',
  baseProvenance: {
    state: 'tested',
    sourceIds: ['cottage-cheese-waffles-recorded-source'],
  },
  timing: {
    activeMinutes: 30,
    totalElapsedMinutes: 40,
    planningNote: null,
    phases: [
      {
        id: 'batter-rest',
        label: {
          en: 'Batter rest',
          es: 'Reposo de la masa',
          uk: 'Відпочинок тіста',
        },
        duration: {
          kind: 'range',
          min: 7,
          max: 10,
          unit: 'minute',
        },
        relatedStepId: 'rest',
      },
      {
        id: 'waffle-baking',
        label: {
          en: 'Cooking time per waffle',
          es: 'Cocción de cada gofre',
          uk: 'Випікання однієї вафлі',
        },
        duration: {
          kind: 'range',
          min: 5,
          max: 7,
          unit: 'minute',
        },
        relatedStepId: 'bake',
      },
    ],
  },
  yield: {
    default: {
      id: 'four-waffles',
      label: {
        en: '4 waffles',
        es: '4 gofres',
        uk: '4 вафлі',
      },
      count: {
        kind: 'exact',
        value: 4,
      },
      unit: 'serving',
      provenance: {
        state: 'tested',
        sourceIds: ['cottage-cheese-waffles-recorded-source'],
      },
      availability: 'default',
    },
    alternatives: [],
  },
  geometry: {
    state: 'notApplicable',
    default: null,
    alternatives: [],
  },
  configuration: {
    base: {
      geometryId: 'cottage-cheese-waffles-base',
      yieldId: 'four-waffles',
      batchScale: 1,
    },
    geometryAdjustment: null,
    quantityAdjustment: {
      batchScale: {
        allowed: [0.5, 1, 1.5, 2],
      },
      useWhatIHave: {
        scalingAnchors: [
          {
            ingredientLineId: 'cottage-cheese',
            allowedUnit: 'g',
          },
        ],
      },
    },
    ingredientScaling: {
      default: {
        kind: 'linear',
      },
    },
  },
  equipment: [
    {
      id: 'bowl',
      name: {
        en: 'bowl',
        es: 'bol',
        uk: 'миска',
      },
    },
    {
      id: 'blender',
      name: {
        en: 'blender',
        es: 'batidora',
        uk: 'блендер',
      },
    },
    {
      id: 'waffle-maker',
      name: {
        en: 'waffle maker',
        es: 'gofrera',
        uk: 'вафельниця',
      },
    },
  ],
  flourConfiguration: {
    commercialMixLineId: 'flour',
    additionalStarchLineIds: ['corn-starch'],
    provenance: {
      state: 'tested',
      sourceIds: ['cottage-cheese-waffles-recorded-source'],
    },
    testedAlternativeMixes: [],
    knownUnsupportedMixes: [],
    basis: 'commercialMix',
  },
  beforeStart: [],
  ingredientSections: [
    {
      id: 'waffles',
      title: {
        en: 'Waffles',
        es: 'Gofres',
        uk: 'Вафлі',
      },
      lines: [
        {
          id: 'cottage-cheese',
          qualifier: {
            en: 'I use the firm, crumbly kind sold in blocks. Look for tvorog or farmer’s cheese on the label.',
            es: 'En tiendas de Europa del Este se vende como «tvorog» o «requesón tipo tvorog». Se reconoce por su textura firme y granulosa.',
            uk: 'Я беру сир у брикеті. За кордоном такий сир можна знайти під назвою «tvorog».',
          },
          options: [
            {
              ingredientId: 'cottage-cheese',
              name: {
                en: 'Dry curd cottage cheese',
                es: 'Queso fresco granulado (tvorog)',
                uk: 'Кисломолочний сир',
              },
            },
          ],
          quantity: {
            base: {
              kind: 'exact',
              value: 200,
              unit: 'g',
            },
            shopping: {
              mode: 'base',
            },
          },
        },
        {
          id: 'eggs',
          options: [
            {
              ingredientId: 'eggs',
              name: {
                en: 'Eggs',
                es: 'Huevos',
                uk: 'Яйця',
              },
            },
          ],
          quantity: {
            base: {
              kind: 'exact',
              value: 2,
              unit: 'piece',
            },
            shopping: {
              mode: 'base',
              increment: 1,
              rounding: 'up',
            },
          },
        },
        {
          id: 'yogurt',
          options: [
            {
              ingredientId: 'yogurt',
              name: {
                en: 'Plain yoghurt',
                es: 'Yogur natural',
                uk: 'Натуральний йогурт',
              },
            },
          ],
          quantity: {
            base: {
              kind: 'exact',
              value: 100,
              unit: 'ml',
            },
            shopping: {
              mode: 'base',
            },
          },
        },
        {
          id: 'oil',
          options: [
            {
              ingredientId: 'oil',
              name: {
                en: 'Neutral oil or melted butter',
                es: 'Aceite neutro o mantequilla derretida',
                uk: 'Олія без запаху або розтоплене вершкове масло',
              },
            },
          ],
          quantity: {
            base: {
              kind: 'exact',
              value: 40,
              unit: 'g',
            },
            shopping: {
              mode: 'base',
            },
          },
        },
        {
          id: 'flour',
          options: [
            {
              ingredientId: 'flour',
              name: {
                en: 'Schär Mix B Bread flour mix',
                es: 'Mezcla de harina Schär Mix B Bread',
                uk: 'Борошняна суміш Schär Mix B Bread',
              },
            },
          ],
          quantity: {
            base: {
              kind: 'exact',
              value: 120,
              unit: 'g',
            },
            equivalent: {
              kind: 'exact',
              value: 6,
              unit: 'tbsp',
            },
            shopping: {
              mode: 'base',
            },
          },
        },
        {
          id: 'corn-starch',
          options: [
            {
              ingredientId: 'corn-starch',
              name: {
                en: 'Corn starch',
                es: 'Almidón de maíz',
                uk: 'Кукурудзяний крохмаль',
              },
            },
          ],
          quantity: {
            base: {
              kind: 'exact',
              value: 7,
              unit: 'g',
            },
            equivalent: {
              kind: 'exact',
              value: 1,
              unit: 'tbsp',
            },
            shopping: {
              mode: 'base',
            },
          },
        },
        {
          id: 'baking-powder',
          options: [
            {
              ingredientId: 'baking-powder',
              name: {
                en: 'Baking powder',
                es: 'Levadura química',
                uk: 'Розпушувач',
              },
            },
          ],
          quantity: {
            base: {
              kind: 'exact',
              value: 5,
              unit: 'g',
            },
            equivalent: {
              kind: 'exact',
              value: 1,
              unit: 'tsp',
            },
            shopping: {
              mode: 'base',
            },
          },
        },
        {
          id: 'sugar',
          options: [
            {
              ingredientId: 'sugar',
              name: {
                en: 'Sugar',
                es: 'Azúcar',
                uk: 'Цукор',
              },
            },
          ],
          quantity: {
            base: {
              kind: 'exact',
              value: 20,
              unit: 'g',
            },
            equivalent: {
              kind: 'exact',
              value: 1,
              unit: 'tbsp',
            },
            shopping: {
              mode: 'base',
            },
          },
        },
        {
          id: 'salt',
          options: [
            {
              ingredientId: 'salt',
              name: {
                en: 'Salt',
                es: 'Sal',
                uk: 'Сіль',
              },
            },
          ],
          quantity: {
            base: null,
            equivalent: {
              kind: 'exact',
              value: 1,
              unit: 'pinch',
            },
            shopping: {
              mode: 'nameOnly',
            },
          },
          scaling: {
            kind: 'fixed',
          },
        },
        {
          id: 'vanilla',
          options: [
            {
              ingredientId: 'vanilla',
              name: {
                en: 'Vanilla',
                es: 'Vainilla',
                uk: 'Ваніль',
              },
            },
          ],
          quantity: {
            base: null,
            shopping: {
              mode: 'nameOnly',
            },
          },
        },
      ],
    },
  ],
  steps: [
    {
      id: 'blend-base',
      title: {
        en: 'Blend the cheese mixture',
        es: 'Tritura el queso con los huevos',
        uk: 'Збийте основу',
      },
      instruction: {
        en: 'I put the cheese, eggs, yoghurt, sugar, salt and vanilla in a bowl and blend until smooth, with no visible lumps of cheese.',
        es: 'Pongo el queso, los huevos, el yogur, el azúcar, la sal y la vainilla en un bol y trituro todo con la batidora hasta que no se vean grumos de queso.',
        uk: 'Кладу в миску сир, яйця, йогурт, цукор, сіль і ваніль. Збиваю блендером, доки маса не стане гладенькою, без помітних грудочок сиру.',
      },
      ingredientLineIds: [
        'cottage-cheese',
        'eggs',
        'yogurt',
        'sugar',
        'salt',
        'vanilla',
      ],
      guidance: [],
      mediaIds: ['ingredients-before-blending', 'blended-base'],
      equipmentIds: ['blender'],
    },
    {
      id: 'add-wet',
      title: {
        en: 'Add the butter or oil',
        es: 'Añade la mantequilla o el aceite',
        uk: 'Додайте масло або олію',
      },
      instruction: {
        en: 'I pour in the oil or melted butter in a thin stream, stirring gently.',
        es: 'Incorporo el aceite o la mantequilla derretida en un hilo fino, removiendo con suavidad.',
        uk: 'Тонкою цівкою вливаю олію або розтоплене вершкове масло й обережно перемішую.',
      },
      ingredientLineIds: ['oil'],
      guidance: [],
    },
    {
      id: 'mix-dry',
      title: {
        en: 'Make the batter',
        es: 'Prepara la masa',
        uk: 'Приготуйте тісто',
      },
      instruction: {
        en: 'In a separate bowl, I stir together the gluten-free flour mix, corn starch and baking powder. I add the dry ingredients to the cheese mixture and blend until the batter is thick and smooth, with no pockets of flour.',
        es: 'En otro bol mezclo la harina sin gluten con el almidón de maíz y la levadura química. Lo añado todo a la mezcla de queso y bato hasta que la masa quede espesa y homogénea, sin restos de harina seca.',
        uk: 'В окремій мисці змішую борошняну суміш із крохмалем і розпушувачем. Всипаю до сирної основи й збиваю блендером. Тісто виходить густе й однорідне, без слідів сухого борошна.',
      },
      ingredientLineIds: ['flour', 'corn-starch', 'baking-powder'],
      guidance: [],
      cook: {
        ingredients: [
          {
            ingredientId: 'flour',
          },
          {
            ingredientId: 'corn-starch',
          },
          {
            ingredientId: 'baking-powder',
          },
        ],
      },
      mediaIds: ['add-dry-ingredients', 'mixed-batter'],
      equipmentIds: ['bowl', 'blender'],
    },
    {
      id: 'rest',
      title: {
        en: 'Rest the batter',
        es: 'Deja reposar la masa',
        uk: 'Дайте тісту відпочити',
      },
      instruction: {
        en: 'I let the batter rest for 7–10 minutes.',
        es: 'Dejo reposar la masa entre 7 y 10 minutos.',
        uk: 'Залишаю тісто на 7–10 хвилин.',
      },
      ingredientLineIds: [],
      guidance: [],
      durationPhaseId: 'batter-rest',
      displayMeta: {
        en: '7–10 min',
        es: '7–10 min',
        uk: '7–10 хв',
      },
      timeBesideNumber: true,
    },
    {
      id: 'bake',
      title: {
        en: 'Cook the waffles',
        es: 'Cocina los gofres',
        uk: 'Спечіть вафлі',
      },
      instruction: {
        en: 'I preheat the waffle maker, then cook each waffle for 5–7 minutes, until the ridges turn golden.',
        es: 'Caliento bien la gofrera y cocino cada gofre entre 5 y 7 minutos, hasta que se dore la cuadrícula.',
        uk: 'Добре розігріваю вафельницю. Випікаю кожну вафлю 5–7 хвилин, доки реберця не стануть золотистими.',
      },
      ingredientLineIds: [],
      guidance: [],
      mediaIds: ['served-waffles'],
      equipmentIds: ['waffle-maker'],
      durationPhaseId: 'waffle-baking',
      displayMeta: {
        en: '5–7 min per waffle',
        es: '5–7 min por gofre',
        uk: '5–7 хв на вафлю',
      },
      timeBesideNumber: true,
    },
  ],
  storage: null,
  makeAhead: null,
  variations: [],
  heroMediaId: 'golden-waffles',
  media: [
    {
      id: 'ingredients-before-blending',
      type: 'image',
      path: '/media/recipes/cottage-cheese-waffles/selected/step-01-ingredients-before-blending-2951.webp',
      fit: 'cover',
      usage: ['step'],
      alt: {
        en: 'A block of curd cheese, eggs and plain yoghurt in a bowl before blending',
        es: 'Un bloque de queso fresco, huevos y yogur natural en un bol antes de triturar la mezcla',
        uk: 'Брикет кисломолочного сиру, яйця та йогурт у мисці перед збиванням',
      },
    },
    {
      id: 'blended-base',
      type: 'image',
      path: '/media/recipes/cottage-cheese-waffles/selected/step-01-blended-base-2954-still.webp',
      fit: 'cover',
      usage: ['step'],
      alt: {
        en: 'Hand blender in the smooth cheese mixture, with no visible curds',
        es: 'Batidora de mano en la mezcla de queso ya triturada, sin grumos visibles',
        uk: 'Занурювальний блендер у гладенькій сирній масі без видимих крупинок',
      },
    },
    {
      id: 'add-dry-ingredients',
      type: 'image',
      path: '/media/recipes/cottage-cheese-waffles/selected/step-03-dry-ingredients-2952.webp',
      fit: 'cover',
      usage: ['step'],
      alt: {
        en: 'Gluten-free flour, corn starch and baking powder in three separate bowls',
        es: 'Harina sin gluten, almidón de maíz y levadura química en tres cuencos separados',
        uk: 'Безглютенове борошно, кукурудзяний крохмаль і розпушувач у трьох окремих мисках',
      },
    },
    {
      id: 'mixed-batter',
      type: 'image',
      path: '/media/recipes/cottage-cheese-waffles/selected/step-03-mixed-batter-2955-bright.webp',
      fit: 'cover',
      usage: ['step'],
      alt: {
        en: 'Thick waffle batter in a white bowl with a spoon',
        es: 'Masa espesa para gofres en un bol blanco con una cuchara',
        uk: 'Густе тісто для вафель у білій мисці з ложкою',
      },
    },
    {
      id: 'served-waffles',
      type: 'image',
      path: '/media/recipes/cottage-cheese-waffles/selected/step-05-served-waffles-2965.webp',
      fit: 'cover',
      usage: ['step'],
      alt: {
        en: 'Two golden waffles on a ceramic plate, with cherry jam on top',
        es: 'Dos gofres dorados con mermelada de cereza en un plato de cerámica',
        uk: 'Дві золотисті вафлі на керамічній тарілці, верхня з вишневим варенням',
      },
    },
    {
      id: 'golden-waffles',
      type: 'image',
      path: '/images/recipes/cottage-cheese-waffles-2957.webp',
      usage: ['hero'],
      alt: {
        en: 'Square cottage cheese waffles with golden ridges on a plate beside a bowl of cherry jam',
        es: 'Gofres cuadrados de queso fresco con la cuadrícula dorada, junto a un cuenco de mermelada de cereza',
        uk: 'Квадратні сирні вафлі із золотистою решіткою на тарілці біля мисочки вишневого варення',
      },
    },
  ],
  relatedRecipeIds: [],
  sources: [
    {
      id: 'cottage-cheese-waffles-recorded-source',
      file: 'docs/reference/recipe-inventory.xlsx',
      locator: 'Recipe Archive · Сирні вафлі',
    },
  ],
  contentGaps: [],
  presentation: 'concise',
  evidenceExplanation: {
    en: 'This exact recipe has been baked successfully.',
    es: 'Esta versión se ha horneado con éxito.',
    uk: 'Цю версію успішно випікали.',
  },
  searchMetadata: {
    datePublished: null,
    dateModified: '2026-11-28',
    dateModifiedVersionId: 'cottage-cheese-waffles-source-v1',
    cookTimeMinutes: null,
    recipeCuisine: {
      uk: 'Українська кухня',
      en: 'Ukrainian',
      es: 'Ucraniana',
    },
    keywords: {
      uk: ['вафлі з кисломолочного сиру', 'вафлі у вафельниці'],
      en: ['dry curd cottage cheese waffles', 'tvorog waffles'],
      es: ['gofres de queso fresco', 'gofres de tvorog'],
    },
  },
  discovery: {
    cardTitle: {
      en: 'Cottage cheese waffles',
      es: 'Gofres de queso fresco',
      uk: 'Сирні вафлі',
    },
    category: {
      en: 'Breakfast / snack',
      es: 'Desayuno / tentempié',
      uk: 'Сніданок / перекус',
    },
    flourSummary: {
      en: 'Schär Mix B Bread + corn starch',
      es: 'Schär Mix B Bread + almidón de maíz',
      uk: 'Schär Mix B Bread + кукурудзяний крохмаль',
    },
    collectionIds: [
      'breakfast',
      'everyday',
      'cottage-cheese',
      'batter-on-hand',
    ],
    catalogue: true,
    imageKind: 'author-photo',
    sourceTitle: 'Творожні вафлі',
    launchPriority: 'Medium',
    heroCandidate: 'No',
    source: 'Handwritten notebook page, IMG_1276.jpeg',
    archiveSections: [
      {
        title: 'Ingredients · original notes',
        content:
          'Творог — 500 г (2 пачки)\nЯйця — 4 шт.\nНатуральний йогурт — 200 мл (2 пачки)\nОлія соняшникова — 60–80 мл\nБорошно — 250 г\nКукурудзяний крохмаль — 1 ст. л.\nРозпушувач — 2 ч. л.\nЦукор — 1 ст. л.\nДрібка солі\nВаніль',
      },
      {
        title: 'Method · original notes',
        content:
          '1. Творог проблендерити з яйцями і йогуртом до однорідної маси.\n2. Додати олію, цукор, сіль і ваніль.\n3. Окремо змішати борошно, крохмаль і розпушувач.\n4. Всипати до вологої маси і замішати.\n5. Залишити тісто на 7–10 хв.\n6. Добре розігріти вафельницю. Випікати по 5–7 хв.',
      },
    ],
    needsBeforePublishing: '',
  },
  translationReview: {
    date: '2026-11-28',
    reviewer: 'implementation',
    scope:
      'First-person Ukrainian copy and culinary localization in English and Spanish. Cheese labels cross-checked against lazy dumplings, and photo descriptions against the waffle images.',
  },
  seo: {
    uk: {
      title: 'Сирні вафлі без глютену у вафельниці',
      description:
        'З 200 г кисломолочного сиру виходять 4 ніжні вафлі без глютену. Показую на фото, яким має бути тісто з йогуртом. У вафельниці кожна вафля печеться 5–7 хвилин.',
    },
    en: {
      title: 'Gluten-free cottage cheese waffles with yoghurt',
      description:
        'Make 4 tender gluten-free waffles with 200 g of dry curd cottage cheese and plain yoghurt. Follow the step photos and cook each waffle for 5–7 minutes.',
    },
    es: {
      title: 'Gofres de queso fresco y yogur sin gluten',
      description:
        'Con 200 g de queso fresco tipo tvorog y yogur natural salen 4 gofres tiernos sin gluten. Las fotos muestran la textura de la masa. Cada gofre tarda de 5 a 7 minutos.',
    },
  },
  routeSlug: 'cottage-cheese-waffles',
} satisfies Recipe;
