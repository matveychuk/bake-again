import type { Recipe } from './recipe.types.ts';

export const bananaFrittersRecipe = {
  schemaVersion: 3,
  id: 'banana-fritters',
  versionId: 'banana-fritters-source-v1',
  publicationStatus: 'published',
  translationState: {
    uk: 'reviewed',
    en: 'reviewed',
    es: 'reviewed',
  },
  slug: {
    en: 'banana-fritters',
    es: 'banana-fritters',
    uk: 'banana-fritters',
  },
  title: {
    en: 'Gluten-free banana pancakes',
    es: 'Tortitas de plátano sin gluten',
    uk: 'Безглютенові бананові панкейки',
  },
  summary: {
    en: 'I mash very ripe bananas with a fork, leaving little pieces of fruit in the batter. These pancakes with Greek yoghurt turn out soft and fluffy. I like them best warm with honey.',
    es: 'Machaco los plátanos bien maduros con un tenedor y dejo algunos trocitos en la masa. Con yogur griego, las tortitas quedan tiernas y esponjosas. Me gustan especialmente recién hechas, con un poco de miel.',
    uk: 'Дуже стиглі банани я розминаю виделкою так, щоб залишилися дрібні шматочки. З грецьким йогуртом панкейки виходять ніжні й пухкі. Особливо смакують теплими з медом.',
  },
  categoryIds: [],
  situationIds: [],
  difficulty: 'easy',
  baseProvenance: {
    state: 'tested',
    sourceIds: ['banana-fritters-recorded-source'],
  },
  timing: {
    activeMinutes: 30,
    totalElapsedMinutes: 30,
    planningNote: null,
    phases: [
      {
        id: 'prep',
        label: {
          en: 'Preparation',
          es: 'Preparación',
          uk: 'Підготовка',
        },
        duration: {
          kind: 'exact',
          value: 18,
          unit: 'minute',
        },
      },
      {
        id: 'cook',
        label: {
          en: 'Cooking',
          es: 'Cocción en sartén',
          uk: 'Смаження',
        },
        duration: {
          kind: 'exact',
          value: 12,
          unit: 'minute',
        },
      },
    ],
  },
  yield: {
    default: {
      id: 'twenty-eight-pancakes',
      label: {
        en: '28 pancakes',
        es: '28 tortitas',
        uk: '28 панкейків',
      },
      count: {
        kind: 'exact',
        value: 28,
      },
      unit: 'serving',
      provenance: {
        state: 'tested',
        sourceIds: ['banana-fritters-recorded-source'],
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
      geometryId: 'banana-fritters-base',
      yieldId: 'twenty-eight-pancakes',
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
            ingredientLineId: 'bananas',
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
      id: 'whisk',
      name: {
        en: 'whisk',
        es: 'varillas',
        uk: 'вінчик',
      },
    },
    {
      id: 'fork',
      name: {
        en: 'fork',
        es: 'tenedor',
        uk: 'виделка',
      },
    },
    {
      id: 'bowl',
      name: { en: 'mixing bowl', es: 'bol', uk: 'миска' },
    },
    {
      id: 'tablespoon',
      name: { en: 'tablespoon', es: 'cuchara sopera', uk: 'столова ложка' },
    },
    {
      id: 'frying-pan',
      name: { en: 'frying pan', es: 'sartén', uk: 'пательня' },
    },
    {
      id: 'spatula',
      name: { en: 'spatula', es: 'espátula', uk: 'лопатка' },
    },
  ],
  flourConfiguration: {
    commercialMixLineId: 'flour',
    additionalStarchLineIds: [],
    provenance: {
      state: 'tested',
      sourceIds: ['banana-fritters-recorded-source'],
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
        en: 'Banana pancake batter',
        es: 'Masa de las tortitas de plátano',
        uk: 'Тісто для бананових панкейків',
      },
      lines: [
        {
          id: 'bananas',
          options: [
            {
              ingredientId: 'bananas',
              name: {
                en: 'Very ripe bananas',
                es: 'Plátanos muy maduros',
                uk: 'Дуже стиглі банани',
              },
            },
          ],
          quantity: {
            base: {
              kind: 'exact',
              value: 500,
              unit: 'g',
            },
            equivalent: {
              kind: 'range',
              min: 4,
              max: 5,
              unit: 'piece',
            },
            shopping: {
              mode: 'base',
            },
          },
          qualifier: {
            en: 'Weigh after peeling.',
            es: 'Pesa los plátanos sin piel.',
            uk: 'Зважуйте без шкірки.',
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
              value: 200,
              unit: 'g',
            },
            equivalent: {
              kind: 'exact',
              value: 10,
              unit: 'tbsp',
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
          optional: true,
          qualifier: {
            en: 'Omit if the bananas are very ripe and sweet.',
            es: 'Omítelo si los plátanos están muy maduros y dulces.',
            uk: 'Не додавайте, якщо банани дуже стиглі й солодкі.',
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
            base: {
              kind: 'exact',
              value: 1.5,
              unit: 'g',
            },
            equivalent: {
              kind: 'exact',
              value: 0.25,
              unit: 'tsp',
            },
            shopping: {
              mode: 'base',
            },
          },
        },
        {
          id: 'greek-yogurt',
          options: [
            {
              ingredientId: 'greek-yogurt',
              name: {
                en: 'Greek yoghurt',
                es: 'Yogur griego',
                uk: 'Грецький йогурт',
              },
            },
          ],
          quantity: {
            base: {
              kind: 'exact',
              value: 250,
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
                en: 'Large eggs',
                es: 'Huevos grandes',
                uk: 'Великі яйця',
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
          id: 'butter',
          options: [
            {
              ingredientId: 'butter',
              name: {
                en: 'Unsalted butter, melted',
                es: 'Mantequilla sin sal, derretida',
                uk: 'Несолоне вершкове масло, розтоплене',
              },
            },
          ],
          quantity: {
            base: {
              kind: 'exact',
              value: 30,
              unit: 'g',
            },
            equivalent: {
              kind: 'exact',
              value: 2,
              unit: 'tbsp',
            },
            shopping: {
              mode: 'base',
            },
          },
          optional: true,
        },
        {
          id: 'vanilla',
          options: [
            {
              ingredientId: 'vanilla',
              name: {
                en: 'Vanilla extract',
                es: 'Extracto de vainilla',
                uk: 'Ванільний екстракт',
              },
            },
          ],
          quantity: {
            base: {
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
          id: 'oil',
          options: [
            {
              ingredientId: 'oil',
              name: {
                en: 'Olive oil for the pan',
                es: 'Aceite de oliva para la sartén',
                uk: 'Оливкова олія для пательні',
              },
            },
          ],
          quantity: {
            base: {
              kind: 'exact',
              value: 2,
              unit: 'tbsp',
            },
            shopping: {
              mode: 'base',
            },
          },
        },
      ],
    },
  ],
  steps: [
    {
      id: 'mix-wet',
      title: {
        en: 'Mash the bananas',
        es: 'Machaca los plátanos',
        uk: 'Розімніть банани',
      },
      instruction: {
        en: 'Weigh the peeled bananas, then mash them in a bowl with a fork. Leave a few small, soft pieces. Add the eggs, Greek yoghurt and vanilla extract, followed by the melted butter, if using. Whisk until the white streaks of yoghurt disappear.',
        es: 'Pesa los plátanos sin piel y machácalos en un bol con un tenedor. Deja algunos trocitos. Añade los huevos, el yogur griego y el extracto de vainilla. Si usas mantequilla, incorpórala derretida. Mezcla con unas varillas hasta que dejen de verse las vetas blancas del yogur.',
        uk: 'Зважте банани без шкірки й розімніть їх у мисці виделкою. Залиште дрібні м’які шматочки. Додайте яйця, грецький йогурт і ванільний екстракт. За бажанням влийте розтоплене масло. Перемішайте вінчиком, доки не зникнуть білі смужки йогурту.',
      },
      ingredientLineIds: [
        'bananas',
        'eggs',
        'greek-yogurt',
        'butter',
        'vanilla',
      ],
      guidance: [],
      cook: {
        ingredients: [
          {
            ingredientId: 'bananas',
          },
          {
            ingredientId: 'eggs',
          },
          {
            ingredientId: 'greek-yogurt',
          },
          {
            ingredientId: 'butter',
          },
          {
            ingredientId: 'vanilla',
          },
        ],
      },
      mediaIds: [
        'banana-pancakes-mashed-bananas-v1',
        'banana-pancakes-wet-mixture-v1',
      ],
      equipmentIds: ['bowl', 'fork', 'whisk'],
    },
    {
      id: 'mix-batter',
      title: {
        en: 'Mix the batter',
        es: 'Prepara la masa',
        uk: 'Замішайте тісто',
      },
      instruction: {
        en: 'Add the Schär Mix B Bread flour mix, baking powder and salt. If you’re using sugar, add it now. Stir with a spoon or whisk just until no dry flour remains.',
        es: 'Añade la mezcla Schär Mix B Bread, la levadura química y la sal. Si vas a poner azúcar, añádelo ahora. Remueve con una cuchara o unas varillas hasta que no quede harina seca.',
        uk: 'Додайте суміш Schär Mix B Bread, розпушувач і сіль. Якщо додаєте цукор, всипте його зараз. Перемішайте ложкою або вінчиком, доки в тісті не залишиться сухого борошна.',
      },
      ingredientLineIds: ['flour', 'baking-powder', 'salt', 'sugar'],
      guidance: [
        {
          id: 'mix-batter-checkpoint',
          kind: 'checkpoint',
          text: {
            en: 'The batter should be thick enough to scoop with a spoon. Little lumps of banana are fine.',
            es: 'La masa queda espesa y es fácil cogerla a cucharadas. Pueden quedar trocitos de plátano.',
            uk: 'Тісто густе, легко набирається ложкою. Дрібні шматочки банана можна залишити.',
          },
        },
      ],
      cook: {
        ingredients: [
          {
            ingredientId: 'flour',
          },
          {
            ingredientId: 'baking-powder',
          },
          {
            ingredientId: 'salt',
          },
          {
            ingredientId: 'sugar',
          },
        ],
      },
      mediaIds: ['banana-pancakes-lumpy-batter-v1'],
      equipmentIds: ['bowl', 'tablespoon', 'whisk'],
    },
    {
      id: 'portion',
      title: {
        en: 'Spoon the batter into the pan',
        es: 'Echa la masa a cucharadas',
        uk: 'Викладіть тісто на пательню',
      },
      instruction: {
        en: 'Heat a frying pan over medium heat and lightly oil it. Spoon in a tablespoon of batter for each pancake, leaving enough room to turn them.',
        es: 'Calienta una sartén a fuego medio y úntala con un poco de aceite. Echa una cucharada de masa por tortita y deja espacio entre ellas para darles la vuelta.',
        uk: 'Розігрійте пательню на середньому вогні й злегка змастіть олією. Викладайте по столовій ложці тіста на кожен панкейк. Залишайте між ними місце, щоб було зручно перевертати.',
      },
      ingredientLineIds: ['oil'],
      guidance: [],
      mediaIds: ['banana-pancakes-portioned-batter'],
      equipmentIds: ['frying-pan', 'tablespoon'],
      cook: {
        ingredients: [
          {
            ingredientId: 'oil',
          },
        ],
      },
    },
    {
      id: 'cook',
      title: {
        en: 'Flip and brown the other side',
        es: 'Dales la vuelta y dora el otro lado',
        uk: 'Переверніть і підрум’яньте з другого боку',
      },
      instruction: {
        en: 'When the edges lose their shine and the bubbles on top start to pop, flip the pancakes with a spatula. Cook until golden underneath. Lightly oil the pan between batches as needed. Serve warm with honey.',
        es: 'Cuando los bordes pierdan el brillo y las burbujas de la superficie empiecen a romperse, dales la vuelta con una espátula. Dora el otro lado. Engrasa la sartén entre tandas si hace falta. Sírvelas aún calientes, con miel.',
        uk: 'Коли краї втратять блиск, а бульбашки зверху почнуть лопатися, переверніть панкейки лопаткою. Смажте, доки другий бік підрум’яниться. Між порціями за потреби змащуйте пательню олією. Подавайте панкейки теплими з медом.',
      },
      ingredientLineIds: ['oil'],
      guidance: [
        {
          id: 'cook-tip',
          kind: 'practicalTip',
          text: {
            en: 'If the underside is browning while the bubbles on top are still intact, turn down the heat.',
            es: 'Si la base ya se está dorando y las burbujas de arriba aún no se han roto, baja el fuego.',
            uk: 'Якщо низ уже рум’яниться, а бульбашки зверху ще цілі, зменште вогонь.',
          },
        },
      ],
      cook: {
        ingredients: [
          {
            ingredientId: 'oil',
            quantity: 'omit',
            note: {
              en: 'Use the remaining oil as needed.',
              es: 'Añade el aceite restante según haga falta.',
              uk: 'Додавайте решту олії за потреби.',
            },
          },
        ],
      },
      mediaIds: [
        'banana-pancakes-flip-cue-author-v1',
        'banana-pancakes-finished-pan-author-v1',
      ],
      equipmentIds: ['frying-pan', 'spatula'],
    },
  ],
  storage: null,
  makeAhead: null,
  variations: [],
  heroMediaId: 'banana-fritters-hero',
  media: [
    {
      id: 'banana-fritters-hero',
      type: 'image',
      path: '/images/recipes/banana-pancakes-plate-2460.webp',
      fit: 'contain',
      usage: ['hero'],
      alt: {
        en: 'A plate of golden banana pancakes on a wooden table with sprigs of pink flowers',
        es: 'Un plato de tortitas de plátano doradas sobre una mesa de madera con ramitas de flores rosas',
        uk: 'Тарілка рум’яних бананових панкейків на дерев’яному столі з гілочками рожевих квітів',
      },
    },
    {
      id: 'banana-pancakes-mashed-bananas-v1',
      type: 'image',
      path: '/media/recipes/banana-fritters/selected/mashed-bananas-2453.webp',
      usage: ['step'],
      fit: 'cover',
      alt: {
        en: 'Very ripe bananas mashed with a fork while small soft pieces remain',
        es: 'Plátanos muy maduros machacados con un tenedor, con algunos trocitos blandos',
        uk: 'Дуже стиглі банани, розім’яті виделкою з невеликими м’якими шматочками',
      },
    },
    {
      id: 'banana-pancakes-wet-mixture-v1',
      type: 'image',
      path: '/media/recipes/banana-fritters/selected/yogurt-on-banana-2453.webp',
      usage: ['step'],
      fit: 'cover',
      alt: {
        en: 'A spoonful of Greek yoghurt on the mashed bananas and eggs before mixing',
        es: 'Yogur griego sobre el plátano machacado y el huevo, antes de mezclar',
        uk: 'Грецький йогурт поверх розім’ятих бананів і яєць перед перемішуванням',
      },
    },
    {
      id: 'banana-pancakes-lumpy-batter-v1',
      type: 'image',
      path: '/media/recipes/banana-fritters/selected/mixed-batter-2455.webp',
      usage: ['step'],
      fit: 'cover',
      alt: {
        en: 'Thick banana batter with small lumps being stirred in a white bowl',
        es: 'Masa espesa de plátano con pequeños grumos al removerla en un bol blanco',
        uk: 'Густе бананове тісто з дрібними грудочками під час перемішування в білій мисці',
      },
      caption: {
        en: 'The flour is mixed in, but you can still see small pieces of banana.',
        es: 'La harina ya está incorporada y aún se distinguen los trocitos de plátano.',
        uk: 'Борошно вже розмішане, а в тісті ще видно дрібні шматочки банана.',
      },
    },
    {
      id: 'banana-pancakes-portioned-batter',
      type: 'image',
      path: '/media/recipes/banana-fritters/selected/portioned-batter-2456.webp',
      usage: ['step'],
      fit: 'cover',
      alt: {
        en: 'Seven spoonfuls of banana batter spaced apart in a lightly oiled pan',
        es: 'Siete porciones de masa de plátano separadas en una sartén ligeramente engrasada',
        uk: 'Сім порцій бананового тіста з проміжками між ними на злегка змащеній пательні',
      },
    },
    {
      id: 'banana-pancakes-flip-cue-author-v1',
      type: 'image',
      path: '/media/recipes/banana-fritters/selected/bubbles-before-flipping.webp',
      usage: ['step'],
      fit: 'cover',
      alt: {
        en: 'Small holes left by popped bubbles on the surface of the banana pancakes',
        es: 'Pequeños agujeros que dejan las burbujas al romperse en la superficie de las tortitas',
        uk: 'Дрібні дірочки на поверхні бананових панкейків там, де лопнули бульбашки',
      },
      caption: {
        en: 'Look for the little holes near the edges where the bubbles have popped.',
        es: 'Fíjate en los agujeritos que han dejado las burbujas junto al borde.',
        uk: 'Придивіться до країв панкейків. Там, де лопнули бульбашки, вже видно маленькі дірочки.',
      },
    },
    {
      id: 'banana-pancakes-finished-pan-author-v1',
      type: 'image',
      path: '/media/recipes/banana-fritters/selected/browned-pancakes-2456.webp',
      usage: ['step'],
      fit: 'cover',
      alt: {
        en: 'Banana pancakes with their golden-brown sides facing up after flipping',
        es: 'Tortitas de plátano en la sartén con la cara dorada hacia arriba después de darles la vuelta',
        uk: 'Бананові панкейки на пательні після перевертання, рум’яною скоринкою догори',
      },
    },
  ],
  relatedRecipeIds: [],
  sources: [
    {
      id: 'banana-fritters-recorded-source',
      file: 'https://natashaskitchen.com/banana-pancakes/',
      locator:
        'Banana Pancakes · author-tested 500 g banana and Greek-yogurt adaptation with Schär Mix B Bread',
    },
    {
      id: 'banana-pancakes-author-photos',
      file: 'media/recipes/banana-pancakes/originals',
      locator:
        'Steps from IMG_2453, IMG_2455 and IMG_2456, plus the earlier author close-up of bubbles. Hero composite uses the plate from IMG_2460_still and the setting from apple-pancakes/originals/IMG_2888.heic.',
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
    cookTimeMinutes: 12,
    recipeCuisine: {
      uk: null,
      en: null,
      es: null,
    },
    keywords: {
      uk: ['Безглютенові бананові панкейки'],
      en: ['Gluten-free banana pancakes'],
      es: ['Tortitas de plátano sin gluten'],
    },
  },
  discovery: {
    cardTitle: {
      en: 'Banana pancakes',
      es: 'Tortitas de plátano',
      uk: 'Бананові панкейки',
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
    imageKind: 'edited-author-photo',
    sourceTitle: 'Бананові панкейки',
    launchPriority: 'Medium',
    heroCandidate: 'No',
    source:
      'Natasha’s Kitchen Banana Pancakes, adapted and tested by the author with Schär Mix B Bread',
    archiveSections: [],
    needsBeforePublishing: '',
  },
  translationReview: {
    date: '2026-11-28',
    reviewer: 'implementation',
    scope:
      'Editorial review of UK, EN and ES introductions, ingredients, method, photo cues and search copy against the tested banana and Greek yoghurt recipe.',
  },
  seo: {
    uk: {
      title: 'Бананові панкейки без глютену з грецьким йогуртом',
      description:
        'З 500 г очищених бананів, грецького йогурту та суміші Schär Mix B Bread виходить 28 пухких панкейків. Фото підкажуть, яким має бути тісто й коли перевертати.',
    },
    en: {
      title: 'Gluten-free banana pancakes with Greek yoghurt',
      description:
        'Make 28 fluffy pancakes with 500 g of peeled bananas, Greek yoghurt and Schär Mix B Bread. Step photos show how thick the batter should be and when to flip.',
    },
    es: {
      title: 'Tortitas de plátano sin gluten con yogur griego',
      description:
        'Con 500 g de plátano pelado, yogur griego y Schär Mix B Bread salen 28 tortitas esponjosas. Las fotos muestran cómo queda la masa y cuándo darles la vuelta.',
    },
  },
  routeSlug: 'banana-fritters',
} satisfies Recipe;
