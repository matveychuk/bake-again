import type { Recipe } from './recipe.types.ts';

export const appleFrittersRecipe = {
  schemaVersion: 3,
  id: 'apple-fritters',
  versionId: 'apple-fritters-v2',
  publicationStatus: 'published',
  translationState: {
    uk: 'reviewed',
    en: 'reviewed',
    es: 'reviewed',
  },
  slug: {
    en: 'apple-fritters',
    es: 'apple-fritters',
    uk: 'apple-fritters',
  },
  title: {
    en: 'Gluten-free apple pancakes',
    es: 'Tortitas de manzana sin gluten',
    uk: 'Безглютенові яблучні оладки',
  },
  summary: {
    en: 'I grate the apples coarsely so you can still see the shreds in the batter. The pancakes turn out tender, and I love them with a drizzle of honey.',
    es: 'Rallo las manzanas por la parte gruesa del rallador para que se vean las hebras en la masa. Las tortitas quedan muy tiernas y me encantan con un hilo de miel.',
    uk: 'Яблука натираю на грубій тертці, щоб у тісті було видно довгу стружку. Виходять найніжніші оладки, які чудово смакують із медом.',
  },
  categoryIds: [],
  situationIds: [],
  difficulty: 'easy',
  baseProvenance: {
    state: 'tested',
    sourceIds: ['apple-fritters-author-revision', 'apple-fritters-recorded-source'],
  },
  timing: {
    activeMinutes: 30,
    totalElapsedMinutes: null,
    planningNote: {
      text: {
        en: 'Allow one large apple per person.',
        es: 'Como orientación, calcula una manzana grande por persona.',
        uk: 'Я беру одне велике яблуко на людину.',
      },
    },
    phases: [
      {
        id: 'fry-one-side',
        relatedStepId: 'fry',
        duration: {
          kind: 'range',
          min: 3,
          max: 4,
          unit: 'minute',
        },
        label: {
          en: 'Fry one side',
          es: 'Freír un lado',
          uk: 'Смаження одного боку',
        },
      },
    ],
  },
  yield: {
    default: {
      id: 'twenty-fritters',
      label: {
        en: '20 pancakes',
        es: '20 tortitas',
        uk: '20 оладок',
      },
      count: {
        kind: 'exact',
        value: 20,
      },
      unit: 'serving',
      provenance: {
        state: 'tested',
        sourceIds: ['apple-fritters-author-revision', 'apple-fritters-recorded-source'],
      },
      availability: 'default',
    },
    alternatives: [],
  },
  geometry: {
    state: 'known',
    default: {
      id: 'apple-fritters-base',
      label: {
        en: 'Frying pan',
        es: 'Sartén',
        uk: 'Пательня',
      },
      shape: 'round',
      kind: 'other',
      application: 'other',
      diameterCm: null,
      layerCount: null,
      material: null,
      availability: 'default',
      provenance: {
        state: 'tested',
        sourceIds: ['apple-fritters-author-revision', 'apple-fritters-recorded-source'],
      },
    },
    alternatives: [],
  },
  configuration: {
    base: {
      geometryId: 'apple-fritters-base',
      yieldId: 'twenty-fritters',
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
            ingredientLineId: 'flour',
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
      id: 'grater',
      name: {
        en: 'grater',
        es: 'rallador',
        uk: 'тертка',
      },
    },
    {
      id: 'frying-pan',
      name: {
        en: 'frying pan',
        es: 'sartén',
        uk: 'пательня',
      },
    },
  ],
  flourConfiguration: {
    commercialMixLineId: 'flour',
    additionalStarchLineIds: [],
    provenance: {
      state: 'tested',
      sourceIds: ['apple-fritters-author-revision', 'apple-fritters-recorded-source'],
    },
    testedAlternativeMixes: [],
    knownUnsupportedMixes: [],
    basis: 'commercialMix',
  },
  beforeStart: [],
  ingredientSections: [
    {
      id: 'batter',
      title: {
        en: 'Apple pancake batter',
        es: 'Masa de las tortitas de manzana',
        uk: 'Тісто для яблучних оладок',
      },
      lines: [
        {
          id: 'apples',
          options: [
            {
              ingredientId: 'apples',
              name: {
                en: 'Large apples',
                es: 'Manzanas grandes',
                uk: 'Великі яблука',
              },
            },
          ],
          quantity: {
            base: {
              kind: 'exact',
              value: 3,
              unit: 'piece',
            },
            equivalent: {
              kind: 'exact',
              value: 600,
              unit: 'g',
            },
            shopping: {
              mode: 'base',
              increment: 1,
              rounding: 'up',
            },
          },
          qualifier: {
            en: 'Weigh the apples after peeling and coring.',
            es: 'Pesa las manzanas una vez peladas y sin corazón.',
            uk: 'Зважуйте яблука після того, як знімете шкірку й видалите серцевини.',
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
          id: 'kefir-or-yogurt',
          options: [
            {
              ingredientId: 'kefir-or-yogurt',
              name: {
                en: 'Kefir or plain yoghurt',
                es: 'Kéfir o yogur natural',
                uk: 'Кефір або натуральний йогурт',
              },
            },
          ],
          quantity: {
            base: {
              kind: 'exact',
              value: 150,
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
                es: 'Mezcla de harinas Schär Mix B Bread',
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
          id: 'sweetener',
          options: [
            {
              ingredientId: 'sweetener',
              name: {
                en: 'Sugar or a ripe banana',
                es: 'Azúcar o plátano maduro',
                uk: 'Цукор або стиглий банан',
              },
            },
          ],
          quantity: {
            base: {
              kind: 'exact',
              value: 1,
              unit: 'tbsp',
            },
            shopping: {
              mode: 'base',
            },
          },
          qualifier: {
            en: 'The spoon measure is for sugar. For the banana variation, try one mashed ripe banana per tablespoon of sugar.',
            es: 'La medida en cucharadas es para el azúcar. Si prefieres probar la variante con plátano, usa un plátano maduro machacado por cada cucharada de azúcar.',
            uk: 'Ложкою відміряйте цукор. Якщо хочете спробувати варіант із бананом, розімніть один стиглий банан на кожну столову ложку цукру.',
          },
        },
        {
          id: 'baking-soda',
          options: [
            {
              ingredientId: 'baking-soda',
              name: {
                en: 'Bicarbonate of soda',
                es: 'Bicarbonato sódico',
                uk: 'Харчова сода',
              },
            },
          ],
          quantity: {
            base: {
              kind: 'exact',
              value: 3,
              unit: 'g',
            },
            equivalent: {
              kind: 'exact',
              value: 0.5,
              unit: 'tsp',
            },
            shopping: {
              mode: 'base',
            },
          },
        },
        {
          id: 'cinnamon',
          options: [
            {
              ingredientId: 'cinnamon',
              name: { en: 'Cinnamon', es: 'Canela', uk: 'Кориця' },
            },
          ],
          quantity: { base: null, shopping: { mode: 'nameOnly' } },
          optional: true,
        },
        {
          id: 'vanilla',
          options: [
            {
              ingredientId: 'vanilla',
              name: { en: 'Vanilla', es: 'Vainilla', uk: 'Ваніль' },
            },
          ],
          quantity: { base: null, shopping: { mode: 'nameOnly' } },
          optional: true,
        },
      ],
    },
  ],
  steps: [
    {
      id: 'prepare-apples',
      title: {
        en: 'Grate the apples',
        es: 'Ralla las manzanas',
        uk: 'Натріть яблука',
      },
      instruction: {
        en: 'Wash, peel and core the apples, then grate them on the coarse side of a grater. If a lot of juice collects in the bowl, pour off the excess.',
        es: 'Lava las manzanas, pélalas y quítales el corazón. Rállalas por la parte gruesa del rallador. Si sueltan mucho zumo, escurre el exceso.',
        uk: 'Помийте яблука, зніміть шкірку й видаліть серцевини. Натріть яблука на грубій тертці. Якщо вони пустили багато соку, злийте зайвий.',
      },
      ingredientLineIds: ['apples'],
      guidance: [
        {
          id: 'prepare-apples-checkpoint',
          kind: 'checkpoint',
          text: {
            en: 'You should be able to see individual shreds of apple.',
            es: 'Las hebras de manzana se distinguen a simple vista.',
            uk: 'У мисці добре видно окремі яблучні стружки.',
          },
        },
      ],
      cook: {
        ingredients: [
          {
            ingredientId: 'apples',
          },
        ],
      },
      mediaIds: ['whole-apples', 'grated-apples'],
      equipmentIds: ['grater'],
    },
    {
      id: 'mix-batter',
      title: {
        en: 'Mix the batter',
        es: 'Mezcla la masa',
        uk: 'Замішайте тісто',
      },
      instruction: {
        en: 'Crack the eggs into the grated apple. Stir in the kefir or yoghurt and the sugar (or mashed banana). Mix in the flour and bicarbonate of soda, along with cinnamon and vanilla if you like.',
        es: 'Casca los huevos sobre la manzana rallada. Añade el kéfir o el yogur y el azúcar (o el plátano machacado). Mezcla e incorpora la harina y el bicarbonato. Si te apetece, añade canela y vainilla.',
        uk: 'Вбийте яйця прямо в натерті яблука. Додайте кефір або йогурт і цукор (або розім’ятий банан). Перемішайте. Всипте борошно й соду, за бажанням додайте корицю та ваніль і ще раз перемішайте.',
      },
      ingredientLineIds: [
        'eggs',
        'kefir-or-yogurt',
        'sweetener',
        'flour',
        'baking-soda',
        'cinnamon',
        'vanilla',
      ],
      guidance: [
        {
          id: 'mix-batter-checkpoint',
          kind: 'checkpoint',
          text: {
            en: 'The batter is thick, with long shreds of apple visible throughout.',
            es: 'La masa queda espesa y se distinguen las hebras largas de manzana.',
            uk: 'Тісто густе, у ньому добре видно довгу яблучну стружку.',
          },
        },
      ],
      cook: {
        ingredients: [
          {
            ingredientId: 'eggs',
          },
          {
            ingredientId: 'kefir-or-yogurt',
          },
          {
            ingredientId: 'sweetener',
          },
          {
            ingredientId: 'flour',
          },
          {
            ingredientId: 'baking-soda',
          },
          { ingredientId: 'cinnamon' },
          { ingredientId: 'vanilla' },
        ],
      },
      mediaIds: ['eggs-on-apples', 'mixed-batter'],
    },
    {
      id: 'fry',
      title: {
        en: 'Cook the pancakes',
        es: 'Cocina las tortitas',
        uk: 'Посмажте оладки',
      },
      instruction: {
        en: 'Heat a little oil in a frying pan over medium heat. Use a tablespoon of batter for each pancake. Cook for 3–4 minutes on each side to give the apple time to soften.',
        es: 'Calienta un poco de aceite en una sartén a fuego medio. Echa una cucharada de masa por tortita. Cocina las tortitas de 3 a 4 minutos por cada lado para que la manzana se haga por dentro.',
        uk: 'Розігрійте пательню з невеликою кількістю олії на середньому вогні. Викладайте по столовій ложці тіста на кожну оладку. Смажте по 3–4 хвилини з кожного боку, щоб яблука встигли розм’якнути.',
      },
      ingredientLineIds: [],
      guidance: [
        {
          id: 'fry-checkpoint',
          kind: 'checkpoint',
          text: {
            en: 'Flip when the underside is golden and the edges start to set. Once the second side is cooked, the batter in the centre should no longer look wet.',
            es: 'Dales la vuelta cuando la base esté dorada y los bordes empiecen a cuajar. Al terminar de cocinar el otro lado, comprueba que la masa del centro ya no tenga aspecto húmedo.',
            uk: 'Перевертайте, коли низ уже золотистий, а тісто по краях почало схоплюватися. Коли підсмажиться другий бік, перевірте серединку. Там не має бути вологого тіста.',
          },
        },
        {
          id: 'fry-tip',
          kind: 'practicalTip',
          text: {
            en: 'Lower the heat if the outside browns before the top begins to set.',
            es: 'Baja el fuego si se doran antes de que la superficie empiece a cuajar.',
            uk: 'Зменште вогонь, якщо скоринка темнішає раніше, ніж поверхня починає схоплюватися.',
          },
        },
      ],
      displayMeta: {
        en: '3–4 min per side',
        es: '3–4 min por lado',
        uk: 'По 3–4 хв з кожного боку',
      },
      mediaIds: ['portioned-batter', 'browned-fritters'],
      equipmentIds: ['frying-pan'],
    },
    {
      id: 'serve',
      title: {
        en: 'Serve with honey',
        es: 'Sirve con miel',
        uk: 'Подавайте з медом',
      },
      instruction: {
        en: 'Drizzle the pancakes with honey just before serving.',
        es: 'Échales un hilo de miel justo antes de servirlas.',
        uk: 'Полийте оладки медом перед подачею.',
      },
      ingredientLineIds: [],
      mediaIds: ['fritters-with-honey'],
    },
  ],
  storage: null,
  makeAhead: null,
  variations: [],
  heroMediaId: 'apple-fritters-hero',
  media: [
    {
      id: 'apple-fritters-hero',
      type: 'image',
      path: '/images/recipes/apple-fritters-plate-2888.webp',
      usage: ['hero'],
      alt: {
        en: 'Golden apple pancakes piled on a light-coloured plate',
        es: 'Tortitas de manzana doradas y apiladas en un plato claro',
        uk: 'Підрум’янені яблучні оладки гіркою на світлій тарілці',
      },
    },
    {
      id: 'whole-apples',
      type: 'image',
      path: '/media/recipes/apple-fritters/selected/step-01-whole-apples-2862.webp',
      usage: ['step'],
      fit: 'cover',
      alt: {
        en: 'Three red apples on a plate',
        es: 'Tres manzanas rojas en un plato',
        uk: 'Три червоні яблука на тарілці',
      },
    },
    {
      id: 'grated-apples',
      type: 'image',
      path: '/media/recipes/apple-fritters/selected/step-01-grated-apples-2865.webp',
      usage: ['step'],
      fit: 'cover',
      alt: {
        en: 'Coarsely grated apple in a white bowl',
        es: 'Manzana rallada en hebras gruesas en un bol blanco',
        uk: 'Яблука, натерті великою стружкою, у білій мисці',
      },
    },
    {
      id: 'eggs-on-apples',
      type: 'image',
      path: '/media/recipes/apple-fritters/selected/step-02-eggs-on-apples-2875.webp',
      usage: ['step'],
      fit: 'cover',
      alt: {
        en: 'Two eggs cracked over the grated apple before mixing',
        es: 'Dos huevos cascados sobre la manzana rallada antes de mezclar',
        uk: 'Два яйця поверх тертих яблук перед замішуванням',
      },
    },
    {
      id: 'mixed-batter',
      type: 'image',
      path: '/media/recipes/apple-fritters/selected/step-02-mixed-batter-2877.webp',
      usage: ['step'],
      fit: 'cover',
      alt: {
        en: 'Long shreds of apple visible in the thick batter',
        es: 'Hebras largas de manzana visibles en la masa espesa',
        uk: 'У густому тісті видно довгу яблучну стружку',
      },
    },
    {
      id: 'portioned-batter',
      type: 'image',
      path: '/media/recipes/apple-fritters/selected/step-03-portioned-batter-2879.webp',
      usage: ['step'],
      fit: 'cover',
      alt: {
        en: 'Separate spoonfuls of apple batter in the pan before turning',
        es: 'Porciones de masa de manzana en la sartén antes de darles la vuelta',
        uk: 'Окремі порції яблучного тіста на пательні до перевертання',
      },
    },
    {
      id: 'browned-fritters',
      type: 'image',
      path: '/media/recipes/apple-fritters/selected/step-03-browned-fritters-2884.webp',
      usage: ['step'],
      fit: 'cover',
      alt: {
        en: 'Golden crusts on the apple pancakes after flipping',
        es: 'Superficie dorada de las tortitas después de darles la vuelta',
        uk: 'Золотиста скоринка на оладках після перевертання',
      },
    },
    {
      id: 'fritters-with-honey',
      type: 'image',
      path: '/media/recipes/apple-fritters/selected/step-04-honey-2891.webp',
      usage: ['step'],
      fit: 'cover',
      alt: {
        uk: 'Яблучні оладки, политі бурштиновим медом, на світлій тарілці',
        en: 'Apple pancakes drizzled with amber honey on a light-coloured plate',
        es: 'Tortitas de manzana con miel de color ámbar en un plato claro',
      },
    },
  ],
  relatedRecipeIds: [],
  sources: [
    {
      id: 'apple-fritters-author-revision',
      file: 'media/recipes/apple-pancakes/originals',
      locator: 'Author corrections, 2026-11-28: 3 large apples (600 g after peeling and coring), 120 g flour (6 tbsp), optional cinnamon and vanilla, 3–4 minutes per side, honey to serve.',
    },
    {
      id: 'apple-fritters-recorded-source',
      file: 'https://trueua.info/news/smachno-ta-korysno-retsept-yabluchnykh-oladkiv-bez-tsukru',
      locator:
        'Яблучні оладки · exact ingredient list and method supplied by the author, adapted with Schär Mix B Bread',
    },
  ],
  contentGaps: [],
  presentation: 'concise',
  evidenceExplanation: {
    en: 'This exact version was cooked successfully.',
    es: 'Esta versión se ha preparado con éxito.',
    uk: 'Цю версію успішно приготовано.',
  },
  searchMetadata: {
    datePublished: null,
    dateModified: '2026-11-28',
    cookTimeMinutes: null,
    recipeCuisine: {
      uk: null,
      en: null,
      es: null,
    },
    keywords: {
      uk: ['Безглютенові яблучні оладки'],
      en: ['Gluten-free apple pancakes'],
      es: ['Tortitas de manzana sin gluten'],
    },
  },
  discovery: {
    cardTitle: {
      en: 'Apple pancakes',
      es: 'Tortitas de manzana',
      uk: 'Яблучні оладки',
    },
    category: {
      en: 'Breakfast',
      es: 'Desayuno',
      uk: 'Сніданок',
    },
    flourSummary: {
      en: 'Schär Mix B Bread',
      es: 'Schär Mix B Bread',
      uk: 'Schär Mix B Bread',
    },
    collectionIds: ['breakfast', 'everyday'],
    catalogue: true,
    imageKind: 'author-photo',
    sourceTitle: 'Яблучні оладки',
    launchPriority: 'Medium',
    heroCandidate: 'No',
    source:
      'Full recipe supplied by the author with a reference to trueua.info',
    archiveSections: [
      {
        title: 'Ingredients · original notes',
        content:
          'Яблука — 2 шт.\nЯйце — 1 шт.\nКефір або натуральний йогурт — 160 г\nБезглютенове борошно Schär Mix B Bread — 140 г\nЦукор або мед — 1 ст. л. (за смаком)\nСода — 0,5 ч. л.\nОлія — для смаження',
      },
      {
        title: 'Method · original notes',
        content:
          'Помити й очистити яблука, натерти на середній тертці. Збити яйце з йогуртом та цукром чи медом. Додати яблука. Всипати борошно та соду й перемішати до консистенції густої сметани. Розігріти пательню з невеликою кількістю олії на середньому вогні. Викладати невеликі оладки ложкою. Смажити під кришкою по 2–3 хвилини з кожного боку до золотистої скоринки.',
      },
    ],
    needsBeforePublishing: '',
  },
  translationReview: {
    date: '2026-11-28',
    reviewer: 'implementation',
    scope:
      'UK, EN and ES terminology, ingredient notes, cooking cues, photo descriptions and search copy checked against the current recipe and author corrections.',
  },
  showImageNote: false,
  seo: {
    uk: {
      title: 'Яблучні оладки без глютену на кефірі або йогурті',
      description:
        'Із трьох великих яблук і 120 г суміші Schär Mix B Bread виходить 20 ніжних оладок. Натріть яблука на грубій тертці, підсмажте оладки й подайте з медом.',
    },
    en: {
      title: 'Gluten-free apple pancakes with kefir or yoghurt',
      description:
        'Three coarsely grated apples and 120 g of Schär Mix B Bread make 20 tender gluten-free apple pancakes. Pan-fry until golden and serve with a drizzle of honey.',
    },
    es: {
      title: 'Tortitas de manzana sin gluten con kéfir o yogur',
      description:
        'Con tres manzanas ralladas y 120 g de Schär Mix B Bread salen 20 tortitas de manzana sin gluten. Se doran en la sartén y quedan muy tiernas. Sírvelas con miel.',
    },
  },
  routeSlug: 'apple-fritters',
} satisfies Recipe;
