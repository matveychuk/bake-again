import { crepesRecipe as crepes } from './crepes.recipe.ts';
import { chocolateGlazeRecipe as glaze } from './chocolate-glaze.recipe.ts';
import type { Recipe } from './recipe.types.ts';
import { quantityFromSpoons } from './spoon-weights.ts';
import { recipeSlugs } from '../../lib/i18n/recipe-slugs.ts';

const title = {
  uk: 'Безглютенові налисники з сиром і родзинками',
  en: 'Gluten-free Ukrainian crepes with sweet cheese and raisins',
  es: 'Crepes rellenos de queso fresco y pasas sin gluten',
};
const source = {
  id: 'nalysnyky-author-2026-12-11',
  file: 'media/recipes/crepes-nalysnyky/originals/',
  locator:
    'IMG_3389–3399. 11 грудня 2026 року Саша уточнила кількість сиру для рецепта, активний час і вихід. Використала всю глазур, обсмажила 15 цілих налисників і розрізала їх на 30 половинок.',
};
const provenance = {
  state: 'tested',
  sourceIds: [source.id],
} satisfies Recipe['baseProvenance'];

// Keep the shared method, photos and step help. Give the steps context within this dish.
const stepCopy: Record<
  string,
  Partial<Pick<Recipe['steps'][number], 'title' | 'instruction'>>
> = {
  'start-batter': {
    title: {
      uk: 'Збийте густу основу без грудочок',
      en: 'Start with a thick batter',
      es: 'Empieza con una masa espesa y sin grumos',
    },
  },
  'add-milk': {
    title: {
      uk: 'Влийте решту молока й дайте тісту відпочити',
      en: 'Thin the batter with milk and let it rest',
      es: 'Añade el resto de la leche y deja reposar la masa',
    },
  },
  'check-consistency': {
    title: {
      uk: 'Перевірте, як тісто стікає з ложки',
      en: 'Check the batter with a spoon',
      es: 'Comprueba cómo cae la masa de la cuchara',
    },
  },
  'add-oil': {
    instruction: {
      uk: 'Влийте олію в тісто й перемішайте. Коли на поверхні зникне олійна плівка, можна смажити млинці.',
      en: 'Stir the oil into the batter. Once there’s no separate layer of oil on top, the batter is ready for the pan.',
      es: 'Añade el aceite y remueve. Cuando deje de verse la capa de aceite en la superficie, la masa estará lista para la sartén.',
    },
  },
  'pour-batter': {
    title: {
      uk: 'Налийте тісто тонким шаром',
      en: 'Swirl the batter into a thin crepe',
      es: 'Gira la sartén para formar un crepe fino',
    },
  },
  'check-edge': {
    title: {
      uk: 'Дочекайтеся, поки краї легко відходитимуть',
      en: 'Watch the surface and edges',
      es: 'Espera a que la superficie pierda el brillo',
    },
    instruction: {
      uk: 'Зачекайте, поки поверхня млинця стане матовою й на ній з’являться дрібні дірочки. Коли краї ледь підрум’яняться й легко відходитимуть від пательні, млинець можна перевертати.',
      en: 'Wait for the shiny surface to turn matte and tiny holes to appear. The crepe is ready to flip when its edges are pale gold and lift easily from the pan.',
      es: 'Deja que la superficie pierda el brillo y aparezcan pequeños agujeros. Cuando los bordes estén ligeramente dorados y se despeguen con facilidad, ya puedes darle la vuelta.',
    },
  },
  'flip-crepe': {
    title: {
      uk: 'Переверніть млинець і досмажте другий бік',
      en: 'Flip and lightly brown the second side',
      es: 'Dale la vuelta y dora la otra cara',
    },
    instruction: {
      uk: 'Підчепіть край лопаткою й переверніть млинець. Ще приблизно 10 секунд — і другий бік ледь підрум’яниться. Перекладіть млинець на тарілку й так само посмажте решту.',
      en: 'Slide a spatula under the edge and flip the crepe. Cook for about 10 seconds, just until the underside is pale gold. Transfer to a plate and repeat with the remaining batter.',
      es: 'Desliza la espátula bajo el borde y dale la vuelta al crepe. Cocina la otra cara unos 10 segundos, hasta que apenas se dore. Pasa el crepe a un plato y repite con el resto de la masa.',
    },
  },
  'combine-ingredients': {
    title: {
      uk: 'Змішайте інгредієнти для шоколадної глазурі',
      en: 'Mix the ingredients for the chocolate glaze',
      es: 'Mezcla los ingredientes del glaseado de chocolate',
    },
  },
  'warm-until-smooth': {
    title: {
      uk: 'Прогрійте глазур на малому вогні',
      en: 'Stir the glaze over low heat',
      es: 'Calienta el glaseado a fuego lento',
    },
    instruction: {
      uk: 'Постійно помішуйте, поки масло розтане й глазур стане гладкою. Зніміть з вогню до кипіння, щоб масло не відокремилося.',
      en: 'Stir constantly until the butter melts and the glaze is smooth. Take it off the heat before it boils so the butter stays blended in.',
      es: 'Remueve sin parar hasta que se funda la mantequilla y el glaseado quede liso. Retira el cazo del fuego antes de que hierva para que no se separe la mantequilla.',
    },
  },
};

export const nalysnykyRecipe = {
  schemaVersion: 3,
  id: 'crepes-nalysnyky',
  versionId: 'crepes-nalysnyky-v2',
  routeSlug: 'crepes-nalysnyky',
  slug: recipeSlugs['crepes-nalysnyky'],
  publicationStatus: 'published',
  translationState: {
    uk: 'reviewed',
    en: 'reviewed',
    es: 'reviewed',
  },
  translationReview: {
    date: '2026-12-12',
    reviewer: 'implementation',
    scope:
      'Редактура українського тексту й кулінарна локалізація англійською та іспанською за авторським приготуванням.',
  },
  presentation: 'concise',
  title,
  summary: {
    uk: 'У тонкі млинці на молоці я загортаю солодкий сир із родзинками. Обсмажую налисники на вершковому маслі до рум’яної скоринки, розрізаю навпіл і поливаю шоколадною глазур’ю. А зверху можна покласти кілька вишень із варення.',
    en: 'These thin Ukrainian crepes are called nalysnyky. I roll them around sweet farmer’s cheese and raisins, then brown them in butter. I cut each one in half and spoon chocolate glaze over the top, sometimes with a little cherry jam.',
    es: 'En Ucrania, estos crepes rellenos se llaman nalysnyky. Los relleno de queso fresco con pasas y los doro en mantequilla. Los sirvo cortados por la mitad, con glaseado de chocolate y, a veces, un poco de mermelada de cereza.',
  },
  seo: {
    uk: {
      title: 'Налисники з сиром і родзинками без глютену',
      description:
        'Як загорнути тонкі безглютенові млинці з сиром і родзинками й обсмажити їх на сковороді. З 15 налисників виходить 30 половинок під шоколадною глазур’ю.',
    },
    en: {
      title: 'Gluten-free Ukrainian cheese crepes (nalysnyky)',
      description:
        'Make 15 thin gluten-free crepes filled with sweet farmer’s cheese and raisins. Brown the rolls in butter and finish with a homemade cocoa glaze.',
    },
    es: {
      title: 'Crepes sin gluten rellenos de queso fresco y pasas',
      description:
        'Prepara 15 crepes ucranianos sin gluten con un relleno dulce de queso fresco y pasas. Se doran en la sartén con mantequilla y se sirven con glaseado de cacao.',
    },
  },
  searchMetadata: {
    datePublished: '2026-12-12',
    dateModified: '2026-12-12',
    dateModifiedVersionId: 'crepes-nalysnyky-v2',
    cookTimeMinutes: null,
    recipeCuisine: { uk: 'Українська кухня', en: 'Ukrainian', es: 'Ucraniana' },
    keywords: {
      uk: ['налисники з сиром на сковороді', 'млинці з сиром та родзинками'],
      en: ['nalysnyky', 'Ukrainian crepes with cheese', 'sweet cheese crepes'],
      es: ['nalysnyky', 'crepes ucranianos', 'crepes rellenos de queso fresco'],
    },
  },
  categoryIds: [],
  situationIds: [],
  difficulty: 'easy',
  baseProvenance: provenance,
  timing: {
    activeMinutes: 60,
    totalElapsedMinutes: null,
    phases: [
      ...crepes.timing.phases,
      {
        id: 'brown-one-side',
        relatedStepId: 'brown-nalysnyky',
        label: {
          uk: 'Обсмажування з одного боку',
          en: 'Browning time per side',
          es: 'Tiempo de dorado por cada lado',
        },
        duration: { kind: 'range', min: 2, max: 3, unit: 'minute' },
      },
    ],
  },
  yield: {
    default: {
      id: 'fifteen-nalysnyky',
      label: {
        uk: '15 цілих налисників',
        en: '15 filled crepes',
        es: '15 crepes rellenos',
      },
      count: { kind: 'exact', value: 15 },
      unit: 'crepe',
      availability: 'default',
      provenance,
    },
    alternatives: [],
  },
  geometry: crepes.geometry,
  configuration: {
    ...crepes.configuration,
    base: { ...crepes.configuration.base, yieldId: 'fifteen-nalysnyky' },
    quantityAdjustment: {
      batchScale: crepes.configuration.quantityAdjustment.batchScale,
      useWhatIHave: {
        scalingAnchors: [
          { ingredientLineId: 'filling-cheese', allowedUnit: 'g' },
        ],
      },
    },
  },
  equipment: [
    ...crepes.equipment,
    ...glaze.equipment,
    { id: 'pan', name: { uk: 'пательня', en: 'frying pan', es: 'sartén' } },
  ],
  flourConfiguration: crepes.flourConfiguration,
  beforeStart: [],
  ingredientSections: [
    ...crepes.ingredientSections,
    {
      id: 'cheese-filling',
      title: {
        uk: 'Сирна начинка з родзинками',
        en: 'Sweet cheese and raisin filling',
        es: 'Relleno de queso y pasas',
      },
      lines: [
        {
          id: 'filling-cheese',
          options: [
            {
              ingredientId: 'cottage-cheese',
              name: {
                uk: 'Кисломолочний сир',
                en: 'Farmer’s cheese (dry curd cottage cheese)',
                es: 'Queso fresco granulado (tvorog)',
              },
            },
          ],
          quantity: {
            base: { kind: 'exact', value: 600, unit: 'g' },
            shopping: { mode: 'base' },
          },
          qualifier: {
            uk: 'Для начинки беріть звичайний несолодкий сир.',
            en: 'Look for plain, unsweetened curds. The label may also say tvorog.',
            es: 'Elige un queso sin azúcar. En tiendas de Europa del Este también se vende como «requesón tipo tvorog».',
          },
        },
        {
          id: 'filling-sugar',
          options: [
            {
              ingredientId: 'sugar',
              name: { uk: 'Цукор', en: 'Sugar', es: 'Azúcar' },
            },
          ],
          quantity: quantityFromSpoons('granulated-sugar', 4, 'tbsp'),
          qualifier: {
            uk: 'Я набираю ложки з гіркою. Вага в грамах орієнтовна.',
            en: 'I use heaped tablespoons. The weight in grams is approximate.',
            es: 'Uso cucharadas colmadas. El peso en gramos es aproximado.',
          },
        },
        {
          id: 'filling-eggs',
          options: [
            {
              ingredientId: 'eggs',
              name: { uk: 'Яйця', en: 'Eggs', es: 'Huevos' },
            },
          ],
          quantity: {
            base: { kind: 'exact', value: 2, unit: 'piece' },
            shopping: { mode: 'base', increment: 1, rounding: 'up' },
          },
        },
        {
          id: 'raisins',
          options: [
            {
              ingredientId: 'raisins',
              name: { uk: 'Родзинки', en: 'Raisins', es: 'Pasas' },
            },
          ],
          quantity: {
            base: { kind: 'exact', value: 80, unit: 'g' },
            shopping: { mode: 'base' },
          },
        },
      ],
    },
    {
      id: 'frying',
      title: {
        uk: 'Для обсмажування налисників',
        en: 'For browning the filled crepes',
        es: 'Para dorar los crepes rellenos',
      },
      lines: [
        {
          id: 'frying-butter',
          options: [
            {
              ingredientId: 'butter',
              name: { uk: 'Вершкове масло', en: 'Butter', es: 'Mantequilla' },
            },
          ],
          quantity: { base: null, shopping: { mode: 'nameOnly' } },
          qualifier: {
            uk: 'Стільки, щоб змастити пательню.',
            en: 'Just enough to coat the pan.',
            es: 'La justa para engrasar la sartén.',
          },
        },
      ],
    },
    ...glaze.ingredientSections,
    {
      id: 'serving',
      title: { uk: 'До готових налисників', en: 'To serve', es: 'Para servir' },
      lines: [
        {
          id: 'cherry-jam',
          options: [
            {
              ingredientId: 'cherry-jam',
              name: {
                uk: 'Вишневе варення',
                en: 'Cherry jam',
                es: 'Mermelada de cereza',
              },
            },
          ],
          optional: true,
          quantity: { base: null, shopping: { mode: 'nameOnly' } },
        },
      ],
    },
  ],
  steps: [
    ...crepes.steps.map((step) => ({
      ...step,
      ...stepCopy[step.id],
      helpReference: { recipeId: crepes.id, stepId: step.id },
    })),
    {
      id: 'mix-filling',
      title: {
        uk: 'Змішайте сирну начинку',
        en: 'Mix the sweet cheese filling',
        es: 'Prepara el relleno de queso',
      },
      jumpLinkLabel: {
        uk: 'Млинці вже є? До начинки',
        en: 'Already have crepes? Skip to the filling',
        es: '¿Ya tienes los crepes? Ir al relleno',
      },
      instruction: {
        uk: 'Змішайте кисломолочний сир із цукром і яйцями. Всипте родзинки й перемішайте, щоб вони розподілилися по всій начинці.',
        en: 'Mix the farmer’s cheese with the sugar and eggs. Stir in the raisins so each spoonful of filling has a few.',
        es: 'Mezcla el queso con el azúcar y los huevos. Incorpora las pasas y remueve para que queden bien repartidas.',
      },
      ingredientLineIds: [
        'filling-cheese',
        'filling-sugar',
        'filling-eggs',
        'raisins',
      ],
    },
    {
      id: 'roll-nalysnyky',
      title: {
        uk: 'Згорніть млинці трубочками',
        en: 'Roll the crepes around the filling',
        es: 'Rellena y enrolla los crepes',
      },
      instruction: {
        uk: 'Розподіліть начинку порівну між млинцями. На кожному викладіть сир смужкою ближче до краю. Починаючи з цього краю, згорніть млинець трубочкою.',
        en: 'Divide the filling evenly among the crepes. Spoon it in a line near one edge of each crepe, then roll up from that edge.',
        es: 'Reparte el relleno por igual entre los crepes. Colócalo en una franja cerca de un borde de cada crepe y enrolla desde ese mismo borde.',
      },
      ingredientLineIds: [],
    },
    {
      id: 'brown-nalysnyky',
      title: {
        uk: 'Обсмажте налисники на вершковому маслі',
        en: 'Brown the filled crepes in butter',
        es: 'Dora los crepes rellenos en mantequilla',
      },
      instruction: {
        uk: 'Розтопіть трохи вершкового масла на пательні. Обсмажуйте цілі налисники по 2–3 хвилини з кожного боку, доки вони підрум’яняться, а сирна начинка з яйцем схопиться. Перекладіть на тарілку й розріжте кожен налисник навпіл.',
        en: 'Melt a little butter in a frying pan. Cook the rolls whole for 2–3 minutes per side, until golden and the egg in the filling has set. Transfer to a plate, then cut each roll in half.',
        es: 'Derrite un poco de mantequilla en una sartén. Dora los crepes enteros de 2 a 3 minutos por cada lado, hasta que estén dorados y el huevo del relleno haya cuajado. Pásalos a un plato y corta cada uno por la mitad.',
      },
      durationPhaseId: 'brown-one-side',
      ingredientLineIds: ['frying-butter'],
      equipmentIds: ['pan'],
    },
    ...glaze.steps.map((step) => ({
      ...step,
      ...stepCopy[step.id],
      helpReference: { recipeId: glaze.id, stepId: step.id },
    })),
    {
      id: 'serve',
      title: {
        uk: 'Полийте налисники глазур’ю',
        en: 'Spoon the glaze over the crepes',
        es: 'Reparte el glaseado sobre los crepes',
      },
      instruction: {
        uk: 'Викладіть половинки налисників поруч і полийте їх усією шоколадною глазур’ю. За бажанням додайте зверху вишні з варення.',
        en: 'Arrange the crepe halves side by side and spoon all the chocolate glaze over them. Top with a little cherry jam if you like.',
        es: 'Coloca las mitades una junto a otra y reparte por encima todo el glaseado de chocolate. Si te apetece, añade un poco de mermelada de cereza.',
      },
      ingredientLineIds: ['cherry-jam'],
      mediaIds: ['glazed-nalysnyky', 'nalysnyky-with-cherries'],
    },
  ],
  storage: null,
  makeAhead: null,
  variations: [],
  heroMediaId: 'plated-nalysnyky',
  media: [
    ...crepes.media.filter((item) => item.id !== crepes.heroMediaId),
    ...glaze.media.filter((item) => item.id !== glaze.heroMediaId),
    {
      id: 'plated-nalysnyky',
      type: 'image',
      usage: ['hero', 'card'],
      fit: 'cover',
      path: '/media/recipes/crepes-nalysnyky/plated-3397.webp',
      alt: {
        uk: 'Три половинки налисників під шоколадною глазур’ю на білій тарілці. На зрізі видно сирну начинку.',
        en: 'Three glazed crepe halves on a white plate, with the cheese filling visible at the cut ends.',
        es: 'Tres mitades de crepe con glaseado de chocolate en un plato blanco. En el corte se ve el relleno de queso.',
      },
    },
    {
      id: 'glazed-nalysnyky',
      type: 'image',
      usage: ['step'],
      fit: 'cover',
      path: '/media/recipes/crepes-nalysnyky/glazed-3389.webp',
      alt: {
        uk: 'Рум’яні налисники викладені рядами й политі темною шоколадною глазур’ю.',
        en: 'Rows of golden rolled crepes drizzled with dark chocolate glaze.',
        es: 'Crepes dorados y enrollados, dispuestos en filas con glaseado de chocolate por encima.',
      },
    },
    {
      id: 'nalysnyky-with-cherries',
      type: 'image',
      usage: ['step'],
      fit: 'cover',
      path: '/media/recipes/crepes-nalysnyky/cherry-jam-3395.webp',
      alt: {
        uk: 'Вишні з варення поверх шоколадної глазурі на налисниках.',
        en: 'Cherries from the jam scattered over the chocolate-glazed crepes.',
        es: 'Cerezas de la mermelada sobre el glaseado de chocolate de los crepes.',
      },
    },
  ],
  relatedRecipeHeading: {
    uk: 'Ще рецепти до млинців',
    en: 'More recipes for your crepes',
    es: 'Más recetas para tus crepes',
  },
  relatedRecipeIds: ['crepes-sushi', crepes.id, glaze.id],
  sources: [source, ...crepes.sources, ...glaze.sources],
  contentGaps: [],
  discovery: {
    cardTitle: {
      uk: 'Налисники з сиром і родзинками',
      en: 'Ukrainian crepes with sweet cheese and raisins',
      es: 'Crepes rellenos de queso fresco y pasas',
    },
    category: { uk: 'Сніданок', en: 'Breakfast', es: 'Desayuno' },
    flourSummary: crepes.discovery.flourSummary,
    collectionIds: ['breakfast', 'everyday'],
    catalogue: true,
    imageKind: 'author-photo',
    sourceTitle: title.uk,
    launchPriority: 'Published',
    heroCandidate: 'Yes',
    source: source.locator,
    archiveSections: [],
    needsBeforePublishing: '',
  },
} satisfies Recipe;
