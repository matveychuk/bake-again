import type { Recipe } from './recipe.types.ts';

export const bananaBreadRecipe = {
  schemaVersion: 3,
  id: 'banana-bread',
  versionId: 'banana-bread-source-v1',
  publicationStatus: 'published',
  translationState: {
    uk: 'reviewed',
    en: 'reviewed',
    es: 'reviewed',
  },
  slug: {
    en: 'banana-bread',
    es: 'banana-bread',
    uk: 'banana-bread',
  },
  title: {
    en: 'Gluten-free banana bread',
    es: 'Pan de plátano sin gluten',
    uk: 'Безглютеновий банановий хліб',
  },
  summary: {
    en: 'I use three very ripe, dark-speckled bananas for this loaf. Walnuts and raisins go into the batter, made with Schär Mix B Bread.',
    es: 'Para este bizcocho uso tres plátanos muy maduros, con manchas oscuras en la piel. Preparo la masa con la mezcla Schär Mix B Bread y le añado nueces y pasas.',
    uk: 'Для цього кексу беру три дуже стиглі банани з темними плямами на шкірці. До тіста на суміші Schär Mix B Bread додаю волоські горіхи й родзинки.',
  },
  categoryIds: [],
  situationIds: [],
  difficulty: 'easy',
  baseProvenance: {
    state: 'tested',
    sourceIds: ['banana-bread-recorded-source'],
  },
  timing: {
    activeMinutes: 30,
    totalElapsedMinutes: 90,
    planningNote: null,
    phases: [
      {
        id: 'baking',
        label: {
          en: 'Baking',
          es: 'Horneado',
          uk: 'Випікання',
        },
        duration: {
          kind: 'exact',
          value: 40,
          unit: 'minute',
        },
        relatedStepId: 'bake-loaf',
      },
      {
        id: 'cool-in-tin',
        label: {
          en: 'Cooling in the tin',
          es: 'Enfriado en el molde',
          uk: 'Охолодження у формі',
        },
        duration: {
          kind: 'exact',
          value: 10,
          unit: 'minute',
        },
        relatedStepId: 'cool-loaf',
      },
    ],
  },
  yield: {
    default: {
      id: 'one-loaf',
      label: {
        en: '1 loaf',
        es: '1 pan',
        uk: '1 хлібина',
      },
      count: {
        kind: 'exact',
        value: 1,
      },
      unit: 'cake',
      provenance: {
        state: 'tested',
        sourceIds: ['banana-bread-recorded-source'],
      },
      availability: 'default',
    },
    alternatives: [],
  },
  geometry: {
    state: 'known',
    default: {
      id: 'rectangular-loaf-tin',
      label: {
        en: 'Rectangular loaf tin',
        es: 'Molde rectangular alargado',
        uk: 'Прямокутна форма для кексу',
      },
      kind: 'bakingPan',
      application: 'bake-in',
      shape: 'rectangular',
      diameterCm: null,
      widthCm: null,
      lengthCm: null,
      layerCount: null,
      material: null,
      provenance: {
        state: 'tested',
        sourceIds: ['banana-bread-recorded-source'],
      },
      availability: 'default',
    },
    alternatives: [],
  },
  configuration: {
    base: {
      geometryId: 'rectangular-loaf-tin',
      yieldId: 'one-loaf',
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
      id: 'fork',
      name: {
        en: 'fork',
        es: 'tenedor',
        uk: 'виделка',
      },
    },
    {
      id: 'parchment',
      name: {
        en: 'baking parchment',
        es: 'papel de horno',
        uk: 'пергамент',
      },
    },
    {
      id: 'rack',
      name: {
        en: 'cooling rack',
        es: 'rejilla',
        uk: 'решітка для охолодження',
      },
    },
  ],
  flourConfiguration: {
    commercialMixLineId: 'flour',
    additionalStarchLineIds: [],
    provenance: {
      state: 'tested',
      sourceIds: ['banana-bread-recorded-source'],
    },
    testedAlternativeMixes: [],
    knownUnsupportedMixes: [],
    basis: 'commercialMix',
  },
  beforeStart: [],
  ingredientSections: [
    {
      id: 'loaf',
      title: {
        en: 'Banana bread',
        es: 'Pan de plátano',
        uk: 'Банановий хліб',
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
              value: 3,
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
                en: 'Softened butter',
                es: 'Mantequilla blanda',
                uk: 'М’яке вершкове масло',
              },
            },
          ],
          quantity: {
            base: {
              kind: 'exact',
              value: 113,
              unit: 'g',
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
              value: 150,
              unit: 'g',
            },
            equivalent: {
              kind: 'exact',
              value: 7.5,
              unit: 'tbsp',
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
          id: 'flour',
          options: [
            {
              ingredientId: 'flour',
              name: {
                en: 'Schär Mix B Bread flour blend',
                es: 'Mezcla de harina Schär Mix B Bread',
                uk: 'Борошняна суміш Schär Mix B Bread',
              },
            },
          ],
          quantity: {
            base: {
              kind: 'exact',
              value: 180,
              unit: 'g',
            },
            equivalent: {
              kind: 'exact',
              value: 9,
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
            base: {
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
          id: 'walnuts',
          options: [
            {
              ingredientId: 'walnuts',
              name: {
                en: 'Walnuts',
                es: 'Nueces',
                uk: 'Волоські горіхи',
              },
            },
          ],
          quantity: {
            base: {
              kind: 'exact',
              value: 100,
              unit: 'g',
            },
            shopping: {
              mode: 'base',
            },
          },
        },
        {
          id: 'raisins',
          options: [
            {
              ingredientId: 'raisins',
              name: {
                en: 'Raisins',
                es: 'Pasas',
                uk: 'Родзинки',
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
      ],
    },
  ],
  steps: [
    {
      id: 'cream-butter-and-sugar',
      title: {
        en: 'Cream the butter and sugar',
        es: 'Bate la mantequilla con el azúcar',
        uk: 'Збийте масло з цукром',
      },
      instruction: {
        en: 'Preheat the oven to 200°C. Grease a loaf tin or line it with parchment. Beat the softened butter and sugar until pale and fluffy.',
        es: 'Precalienta el horno a 200°C. Engrasa un molde alargado o fórralo con papel de horno. Bate la mantequilla blanda con el azúcar hasta obtener una mezcla clara y esponjosa.',
        uk: 'Розігрійте духовку до 200 °C. Прямокутну форму для кексу змастіть маслом або застеліть пергаментом. Збивайте м’яке масло з цукром, доки маса не посвітлішає і не стане пишною.',
      },
      ingredientLineIds: ['butter', 'sugar'],
      technique: {
        id: 'soften-butter',
      },
      guidance: [],
      cook: {
        ingredients: [
          {
            ingredientId: 'butter',
          },
          {
            ingredientId: 'sugar',
          },
        ],
      },
      equipmentIds: ['parchment'],
      temperature: {
        value: 200,
        unit: 'C',
        ovenMode: null,
      },
    },
    {
      id: 'add-bananas-and-eggs',
      title: {
        en: 'Add the bananas and eggs',
        es: 'Añade los plátanos y los huevos',
        uk: 'Розімніть банани й додайте до масла',
      },
      instruction: {
        en: 'Mash the bananas with a fork, leaving small pieces. Add to the butter mixture with the eggs and vanilla and mix.',
        es: 'Machaca los plátanos con un tenedor, dejando trozos pequeños. Añádelos a la mezcla de mantequilla con los huevos y la vainilla y mezcla.',
        uk: 'Зніміть шкірку й розімніть банани виделкою. Дрібні шматочки можна залишити. Додайте банани, яйця й ваніль до збитого масла та перемішайте.',
      },
      ingredientLineIds: ['bananas', 'eggs', 'vanilla'],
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
            ingredientId: 'vanilla',
          },
        ],
      },
      mediaIds: ['ripe-bananas', 'mashed-bananas'],
      equipmentIds: ['fork'],
    },
    {
      id: 'combine-dry-ingredients',
      title: {
        en: 'Fold in the flour, walnuts and raisins',
        es: 'Incorpora la harina, las nueces y las pasas',
        uk: 'Вмішайте борошно, горіхи й родзинки',
      },
      instruction: {
        en: 'Mix the flour, baking powder and salt separately. Fold into the banana mixture just until no dry patches remain. Add the walnuts and raisins. Transfer to the tin, filling it no more than three quarters full, and level the top.',
        es: 'Mezcla aparte la harina, la levadura química y la sal. Incorpóralas con una espátula a la mezcla de plátano solo hasta que no queden zonas secas. Añade las nueces y las pasas. Llena el molde como máximo hasta tres cuartos de su capacidad y alisa la superficie.',
        uk: 'Змішайте борошняну суміш із розпушувачем і сіллю. Лопаткою вмішайте її в бананову масу. Щойно зникне сухе борошно, додайте горіхи й родзинки. Викладіть тісто у форму не більш ніж на три чверті її висоти й розрівняйте верх.',
      },
      ingredientLineIds: [
        'flour',
        'baking-powder',
        'salt',
        'walnuts',
        'raisins',
      ],
      guidance: [
        {
          id: 'combine-dry-ingredients-tip',
          kind: 'practicalTip',
          text: {
            en: 'For more flavour, toast the walnuts in a dry pan and let them cool before adding.',
            es: 'Para dar más aroma, tuesta las nueces en una sartén seca y deja que se enfríen antes de añadirlas.',
            uk: 'Для виразнішого аромату горіхи можна підсушити на сухій пательні. Дайте їм охолонути, перш ніж додавати в тісто.',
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
            ingredientId: 'walnuts',
          },
          {
            ingredientId: 'raisins',
          },
        ],
      },
      mediaIds: ['batter-in-tin'],
    },
    {
      id: 'bake-loaf',
      title: {
        en: 'Bake the loaf',
        es: 'Hornea el pan',
        uk: 'Спечіть хліб',
      },
      instruction: {
        en: 'Bake at 200°C for 40 minutes. Test the centre with a skewer: moist crumbs are fine, but there should be no wet batter.',
        es: 'Hornea a 200°C durante 40 minutos. Comprueba el centro con una brocheta: puede salir con migas húmedas, pero no con masa cruda.',
        uk: 'Випікайте 40 хвилин за температури 200 °C. Устроміть шпажку в середину хлібини. Кілька вологих крихт на ній — це нормально. Якщо є сліди сирого тіста, хліб ще не готовий.',
      },
      ingredientLineIds: [],
      guidance: [],
      cook: {
        ingredients: [],
      },
      mediaIds: ['baked-loaf'],
      temperature: {
        value: 200,
        unit: 'C',
        ovenMode: null,
      },
      durationPhaseId: 'baking',
    },
    {
      id: 'cool-loaf',
      title: {
        en: 'Cool before slicing',
        es: 'Deja enfriar antes de cortar',
        uk: 'Остудіть перед нарізанням',
      },
      instruction: {
        en: 'Leave in the tin for 10 minutes, then remove and cool completely on a rack so the crumb does not compress when sliced.',
        es: 'Deja reposar en el molde durante 10 minutos, desmolda y enfría por completo sobre una rejilla para que la miga no se aplaste al cortar.',
        uk: 'Залиште хліб у формі на 10 хвилин. Потім перекладіть на решітку й дайте повністю охолонути, щоб м’якуш не зім’явся під ножем.',
      },
      ingredientLineIds: [],
      guidance: [],
      cook: {
        ingredients: [],
      },
      mediaIds: ['cooled-sliced-loaf'],
      equipmentIds: ['rack'],
      durationPhaseId: 'cool-in-tin',
    },
  ],
  storage: null,
  makeAhead: null,
  variations: [],
  heroMediaId: 'banana-bread-hero',
  media: [
    {
      id: 'banana-bread-hero',
      type: 'image',
      path: '/images/recipes/banana-bread-slices-3144.webp',
      usage: ['hero', 'card'],
      alt: {
        en: 'Two slices of banana bread on a plate with banana rounds',
        es: 'Dos rebanadas de pan de plátano en un plato con rodajas de plátano',
        uk: 'Дві скибки бананового хліба на тарілці поруч із кружальцями банана',
      },
    },
    {
      id: 'ripe-bananas',
      type: 'image',
      path: '/media/recipes/banana-bread/author/ripe-bananas-3110.webp',
      fit: 'cover',
      usage: ['step'],
      alt: {
        en: 'Ripe bananas with large dark patches on the yellow skins',
        es: 'Plátanos maduros con manchas oscuras en la piel amarilla',
        uk: 'Стиглі банани з великими темними плямами на жовтій шкірці',
      },
    },
    {
      id: 'mashed-bananas',
      type: 'image',
      path: '/media/recipes/banana-bread/author/mashed-bananas-3112.webp',
      fit: 'cover',
      usage: ['step'],
      alt: {
        en: 'Mashed bananas with small soft pieces',
        es: 'Plátanos machacados con pequeños trozos blandos',
        uk: 'Розім’яті банани з невеликими м’якими шматочками',
      },
    },
    {
      id: 'batter-in-tin',
      type: 'image',
      path: '/media/recipes/banana-bread/author/batter-in-tin-3119.webp',
      fit: 'cover',
      usage: ['step'],
      alt: {
        en: 'Banana batter spread evenly in a rectangular tin lined with baking parchment',
        es: 'Masa de plátano repartida en un molde rectangular forrado con papel de horno',
        uk: 'Бананове тісто, розрівняне у прямокутній формі з пергаментом',
      },
    },
    {
      id: 'baked-loaf',
      type: 'image',
      path: '/media/recipes/banana-bread/author/baked-loaf-3127.webp',
      fit: 'cover',
      usage: ['step'],
      alt: {
        en: 'Banana loaf in the oven with a browned crust and a crack along the top',
        es: 'Pan de plátano en el horno, con la corteza dorada y una grieta a lo largo',
        uk: 'Банановий хліб у духовці з рум’яною скоринкою і поздовжньою тріщиною',
      },
    },
    {
      id: 'cooled-sliced-loaf',
      type: 'image',
      path: '/media/recipes/banana-bread/author/sliced-loaf-3143.webp',
      fit: 'cover',
      usage: ['step'],
      alt: {
        en: 'Banana loaf cut open on a wooden board, with a slice in front',
        es: 'Pan de plátano cortado sobre una tabla de madera, con una rebanada delante',
        uk: 'Розрізана хлібина на дерев’яній дошці, перед нею відрізана скибка',
      },
    },
  ],
  relatedRecipeIds: [],
  sources: [
    {
      id: 'banana-bread-recorded-source',
      file: 'docs/reference/recipe-inventory.xlsx',
      locator:
        'Recipe Archive · Банановий хліб; author-reviewed timing and method',
    },
    {
      id: 'banana-bread-author-photos',
      file: 'media/recipes/banana-bread/originals/',
      locator: 'Hero and card: IMG_3144. Process photos: IMG_3110, IMG_3112, IMG_3119, IMG_3127 and IMG_3143.',
    },
  ],
  contentGaps: [],
  presentation: 'concise',
  evidenceExplanation: {
    en: 'This version has been baked successfully.',
    es: 'Esta versión se ha horneado con éxito.',
    uk: 'Цю версію успішно випікали.',
  },
  searchMetadata: {
    datePublished: null,
    dateModified: '2026-12-10',
    cookTimeMinutes: 40,
    recipeCuisine: {
      uk: null,
      en: null,
      es: null,
    },
    keywords: {
      uk: ['Безглютеновий банановий хліб'],
      en: ['Gluten-free banana bread'],
      es: ['Pan de plátano sin gluten'],
    },
  },
  discovery: {
    cardTitle: {
      en: 'Banana bread',
      es: 'Pan de plátano',
      uk: 'Банановий хліб',
    },
    category: {
      en: 'Everyday cake',
      es: 'Bizcocho cotidiano',
      uk: 'Кекс на щодень',
    },
    flourSummary: {
      en: 'Schär Mix B Bread',
      es: 'Schär Mix B Bread',
      uk: 'Schär Mix B Bread',
    },
    collectionIds: ['everyday'],
    catalogue: true,
    imageKind: 'edited-author-photo',
    sourceTitle: 'Банановий хліб',
    launchPriority: 'Medium',
    heroCandidate: 'Possible',
    source: 'Handwritten notebook page, IMG_1272.jpeg',
    archiveSections: [
      {
        title: 'Ingredients · original notes',
        content:
          '3 дуже спілих банана\n1/2 чашки масла кімнатної температури\n3/4 чашки цукру\n2 великих яйця\n1,5 чашки борошна\n1 ч. л. розпушувача\n1/2 ч. л. солі\n1/2 ч. л. ванілі\n1 чашка горіхів\n1 чашка ізюму',
      },
    ],
    needsBeforePublishing: '',
  },
  translationReview: {
    date: '2026-12-10',
    reviewer: 'implementation',
    scope:
      'Reviewed existing UK/EN/ES copy, photo descriptions and search presentation against the recorded recipe and author photographs.',
  },
  seo: {
    uk: {
      title: 'Банановий хліб без глютену з горіхами й родзинками',
      description:
        'Спечіть банановий хліб із трьох стиглих бананів, 180 г суміші Schär Mix B Bread, волоських горіхів і родзинок. Випікання займає 40 хвилин за температури 200 °C.',
    },
    en: {
      title: 'Gluten-free banana bread with walnuts and raisins',
      description:
        'Bake one loaf with three very ripe bananas, 180 g of Schär Mix B Bread, walnuts and raisins. It takes 40 minutes in the oven at 200°C.',
    },
    es: {
      title: 'Pan de plátano sin gluten con nueces y pasas',
      description:
        'Prepara un bizcocho con tres plátanos muy maduros, 180 g de mezcla Schär Mix B Bread, nueces y pasas. Se hornea en 40 minutos a 200 °C.',
    },
  },
  routeSlug: 'banana-bread',
} satisfies Recipe;
