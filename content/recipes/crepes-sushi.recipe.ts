import { crepesRecipe } from './crepes.recipe.ts';
import { recipeSlugs } from '../../lib/i18n/recipe-slugs.ts';
import type { Recipe } from './recipe.types.ts';

const cardTitle = {
  uk: 'Млинцеві суші з лососем і манго',
  en: 'Sushi-style crepe rolls with salmon and mango',
  es: 'Rollitos de crepes con salmón y mango',
};
const source = {
  id: 'crepes-sushi-author',
  file: 'media/recipes/crepes-sushi/originals/',
  locator:
    'Авторські фото IMG_3352–3354, IMG_3362–3368 та відео IMG_3355. Саша підтвердила 12.12.2026 вихід із 15 млинців, пів склянки сухого рису на партію, лосося та годину активного часу.',
};
const provenance = {
  state: 'tested',
  sourceIds: [source.id],
} satisfies Recipe['baseProvenance'];

export const crepeRollsRecipe = {
  schemaVersion: 3,
  id: 'crepes-sushi',
  routeSlug: 'crepes-sushi',
  versionId: 'crepes-sushi-v2',
  slug: recipeSlugs['crepes-sushi'],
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
      'Українська редактура й локалізація англійською та іспанською за фото, відео й авторськими уточненнями від 12.12.2026.',
  },
  presentation: 'concise',
  title: {
    uk: 'Безглютенові млинцеві роли з лососем, авокадо й манго',
    en: 'Gluten-free sushi-style crepe rolls with salmon and mango',
    es: 'Rollitos de crepes sin gluten con salmón, aguacate y mango',
  },
  summary: {
    uk: 'Коли в мене є тонкі млинці, я роблю з них суші. На смужку крем-сиру кладу рис, малосольний лосось, авокадо й солодке манго. Згортаю млинець і нарізаю на 6–8 шматочків, які зручно вмочати в соєвий соус.',
    en: 'I turn thin crepes into sushi-style bites with cream cheese, rice, lightly cured salmon, avocado and sweet mango. Each crepe makes 6–8 pieces, just the right size to dip in gluten-free soy sauce.',
    es: 'Con unos crepes finos preparo un aperitivo al estilo del sushi. Los relleno de queso crema, arroz, salmón curado, aguacate y mango. De cada crepe salen de 6 a 8 bocados para mojar en salsa de soja sin gluten.',
  },
  seo: {
    uk: {
      title: 'Суші з млинців без глютену — роли з лососем і манго',
      description:
        'Як зробити роли з млинців із крем-сиром, рисом і малосольним лососем. Фото показують, куди викласти начинку та як нарізати кожен рол на 6–8 шматочків.',
    },
    en: {
      title: 'Sushi-style crepe rolls with salmon and mango (gluten-free)',
      description:
        'Make 15 gluten-free crepe rolls with cured salmon, rice, cream cheese, avocado and mango. Step photos show how to roll and cut each one into 6–8 bites.',
    },
    es: {
      title: 'Rollitos de crepes sin gluten con salmón y mango',
      description:
        'Prepara rollitos de crepes salados con arroz, salmón curado, aguacate y mango. Sigue las fotos para enrollar y cortar cada crepe en 6–8 bocados.',
    },
  },
  searchMetadata: {
    datePublished: '2026-12-12',
    dateModified: '2026-12-12',
    dateModifiedVersionId: 'crepes-sushi-v2',
    cookTimeMinutes: null,
    recipeCuisine: { uk: null, en: null, es: null },
    keywords: {
      uk: ['суші з млинців', 'роли з млинців', 'млинці з рибою і авокадо'],
      en: ['savory crepe rolls', 'crepe sushi roll', 'salmon crepe rolls'],
      es: [
        'rollitos de crepes salados',
        'crepes salados rellenos',
        'crepas saladas',
      ],
    },
  },
  categoryIds: [],
  situationIds: [],
  difficulty: 'easy',
  baseProvenance: provenance,
  evidenceExplanation: {
    uk: 'Я готувала ці роли з авокадо й манго.',
    en: 'I made these rolls with avocado and mango.',
    es: 'Preparé estos rollitos con aguacate y mango.',
  },
  timing: { activeMinutes: 60, totalElapsedMinutes: null, phases: [] },
  yield: {
    default: {
      id: 'crepe-rolls',
      label: {
        uk: '15 ролів по 6–8 шматочків',
        en: '15 rolls, 6–8 pieces each',
        es: '15 rollitos de 6–8 bocados cada uno',
      },
      count: { kind: 'exact', value: 15 },
      unit: 'crepe',
      availability: 'default',
      provenance,
    },
    alternatives: [],
  },
  geometry: { state: 'notApplicable', default: null, alternatives: [] },
  configuration: {
    base: {
      geometryId: 'crepes-sushi-base',
      yieldId: 'crepe-rolls',
      batchScale: 1,
    },
    geometryAdjustment: null,
    quantityAdjustment: {
      batchScale: { allowed: [1, 2] },
      useWhatIHave: {
        scalingAnchors: [
          {
            ingredientLineId: 'prepared-crepe',
            allowedUnit: 'piece',
            minimum: 1,
          },
        ],
      },
    },
    ingredientScaling: { default: { kind: 'linear' } },
  },
  equipment: [
    { id: 'pot', name: { uk: 'каструля', en: 'saucepan', es: 'cazo' } },
    {
      id: 'board',
      name: { uk: 'дошка', en: 'cutting board', es: 'tabla de cortar' },
    },
    { id: 'knife', name: { uk: 'ніж', en: 'knife', es: 'cuchillo' } },
  ],
  flourConfiguration: null,
  beforeStart: [
    {
      id: 'make-crepes',
      text: {
        uk: 'Заздалегідь спечіть тонкі млинці за базовим рецептом і дайте їм охолонути.',
        en: 'Make the thin crepes from the basic recipe ahead and let them cool before filling.',
        es: 'Prepara los crepes finos de la receta básica con antelación y deja que se enfríen antes de rellenarlos.',
      },
      recipeLink: {
        recipeId: crepesRecipe.id,
        label: {
          uk: 'тонкі млинці за базовим рецептом',
          en: 'thin crepes from the basic recipe',
          es: 'crepes finos de la receta básica',
        },
      },
    },
  ],
  ingredientSections: [
    {
      id: 'base',
      title: { uk: 'Основа', en: 'For the rolls', es: 'Para los rollitos' },
      lines: [
        {
          id: 'prepared-crepe',
          options: [
            {
              ingredientId: 'prepared-crepe',
              name: {
                uk: 'Готові тонкі млинці',
                en: 'Prepared thin gluten-free crepes',
                es: 'Crepes finos sin gluten ya hechos',
              },
              recipeId: crepesRecipe.id,
            },
          ],
          quantity: {
            base: { kind: 'exact', value: 15, unit: 'piece' },
            shopping: { mode: 'base' },
          },
          qualifier: {
            uk: 'За базовим рецептом безглютенових млинців.',
            en: 'From the basic gluten-free crepe recipe.',
            es: 'De la receta básica de crepes sin gluten.',
          },
        },
      ],
    },
    {
      id: 'filling',
      title: { uk: 'Начинка', en: 'Filling', es: 'Relleno' },
      lines: [
        {
          id: 'cream-cheese',
          options: [
            {
              ingredientId: 'cream-cheese',
              name: {
                uk: 'Крем-сир «Філадельфія»',
                en: 'Philadelphia cream cheese',
                es: 'Queso crema Philadelphia',
              },
            },
          ],
          quantity: {
            base: { kind: 'exact', value: 15, unit: 'tsp' },
            shopping: { mode: 'base' },
          },
          qualifier: {
            uk: 'По повній чайній ложці на млинець.',
            en: 'One generous teaspoon per crepe.',
            es: 'Una cucharadita colmada por crepe.',
          },
        },
        {
          id: 'rice',
          options: [
            {
              ingredientId: 'rice',
              name: {
                uk: 'Рис (сухий)',
                en: 'Uncooked rice',
                es: 'Arroz crudo',
              },
            },
          ],
          quantity: {
            base: {
              kind: 'exact',
              value: 0.5,
              unit: 'cup',
              display: 'fraction',
            },
            shopping: { mode: 'base' },
          },
          qualifier: {
            uk: 'Після варіння — по 2 ст. л. на млинець.',
            en: 'Once cooked, use 2 tablespoons per crepe.',
            es: 'Una vez cocido, usa 2 cucharadas por crepe.',
          },
        },
        {
          id: 'salted-fish',
          options: [
            {
              ingredientId: 'salted-fish',
              name: {
                uk: 'Малосольний лосось (сьомга)',
                en: 'Lightly cured salmon',
                es: 'Salmón curado en sal',
              },
              recipeId: 'salted-salmon',
            },
          ],
          quantity: { base: null, shopping: { mode: 'nameOnly' } },
        },
        {
          id: 'avocado',
          options: [
            {
              ingredientId: 'avocado',
              name: { uk: 'Авокадо', en: 'Avocado', es: 'Aguacate' },
            },
          ],
          quantity: { base: null, shopping: { mode: 'nameOnly' } },
        },
        {
          id: 'mango',
          options: [
            {
              ingredientId: 'mango',
              name: { uk: 'Манго', en: 'Mango', es: 'Mango' },
            },
          ],
          quantity: { base: null, shopping: { mode: 'nameOnly' } },
        },
        {
          id: 'cucumber',
          options: [
            {
              ingredientId: 'cucumber',
              name: { uk: 'Огірок', en: 'Cucumber', es: 'Pepino' },
            },
          ],
          quantity: { base: null, shopping: { mode: 'nameOnly' } },
          optional: true,
          qualifier: {
            uk: 'Запропонований варіант начинки.',
            en: 'Suggested filling variation.',
            es: 'Variante sugerida para el relleno.',
          },
          provenance: { state: 'suggested', sourceIds: [source.id] },
        },
      ],
    },
    {
      id: 'serve',
      title: { uk: 'Для подачі', en: 'For dipping', es: 'Para acompañar' },
      lines: [
        {
          id: 'soy-sauce',
          options: [
            {
              ingredientId: 'gluten-free-soy-sauce',
              name: {
                uk: 'Соєвий соус із позначкою «без глютену»',
                en: 'Soy sauce labelled gluten-free',
                es: 'Salsa de soja con la indicación «sin gluten»',
              },
            },
          ],
          quantity: { base: null, shopping: { mode: 'nameOnly' } },
        },
      ],
    },
  ],
  steps: [
    {
      id: 'cook-rice',
      title: {
        uk: 'Зваріть і остудіть рис',
        en: 'Cook and cool the rice',
        es: 'Cuece el arroz y deja que se enfríe',
      },
      instruction: {
        uk: 'Зваріть рис за вказівками на пакованні. Коли зерна стануть м’якими, але ще триматимуть форму, зніміть каструлю з вогню. Розкладіть рис тонким шаром на тарілці, щоб він швидше охолов.',
        en: 'Cook the rice according to the package directions. Take it off the heat when the grains are tender and still hold their shape. Spread the rice in a thin layer on a plate to cool.',
        es: 'Cuece el arroz siguiendo las instrucciones del envase. Retíralo del fuego cuando los granos estén tiernos y enteros. Extiéndelo en una capa fina sobre un plato para que se enfríe.',
      },
      equipmentIds: ['pot'],
      ingredientLineIds: ['rice'],
    },
    {
      id: 'slice-filling',
      title: {
        uk: 'Наріжте начинку, поки рис остигає',
        en: 'Slice the filling while the rice cools',
        es: 'Corta el relleno mientras se enfría el arroz',
      },
      instruction: {
        uk: 'Наріжте малосольний лосось, очищене манго й м’якоть авокадо тонкими скибочками. Якщо хочете додати огірок, наріжте його довгими тонкими смужками.',
        en: 'Thinly slice the cured salmon, peeled mango and avocado flesh. If you’re adding cucumber, cut it into long, thin strips.',
        es: 'Corta el salmón curado, el mango pelado y la pulpa del aguacate en láminas finas. Si vas a añadir pepino, córtalo en tiras largas y finas.',
      },
      equipmentIds: ['board', 'knife'],
      ingredientLineIds: ['salted-fish', 'mango', 'avocado', 'cucumber'],
    },
    {
      id: 'spread-cheese-and-rice',
      title: {
        uk: 'Намастіть крем-сир смужкою й додайте рис',
        en: 'Spread a strip of cream cheese and top with rice',
        es: 'Unta una franja de queso crema y cúbrela con arroz',
      },
      instruction: {
        uk: 'Розкладіть млинець на дошці. Ближче до одного краю намастіть смужкою повну чайну ложку крем-сиру. Поверх сиру розподіліть дві столові ложки охололого рису. Решту млинця залиште вільною для згортання.',
        en: 'Lay a crepe flat on the board. Spread a generous teaspoon of cream cheese in a strip near one edge, then spoon two tablespoons of cooled rice along it. Leave the rest of the crepe clear for rolling.',
        es: 'Extiende un crepe sobre la tabla. Unta una cucharadita colmada de queso crema en una franja cerca de un borde. Reparte por encima dos cucharadas de arroz ya frío y deja libre el resto del crepe para enrollarlo.',
      },
      equipmentIds: ['board'],
      ingredientLineIds: ['prepared-crepe', 'cream-cheese'],
    },
    {
      id: 'add-filling',
      title: {
        uk: 'Викладіть лосось, авокадо й манго в один ряд',
        en: 'Line up the salmon, avocado and mango',
        es: 'Coloca el salmón, el aguacate y el mango en fila',
      },
      instruction: {
        uk: 'Покладіть на рис скибочки лосося, потім авокадо й манго. Тримайте всю начинку в межах смужки рису, як на фото. За бажанням покладіть уздовж неї смужку огірка.',
        en: 'Lay the salmon along the rice, then add the avocado and mango. Keep the filling in one narrow row, as in the photo. Add a strip of cucumber alongside it if you like.',
        es: 'Coloca el salmón sobre el arroz y añade el aguacate y el mango. Deja todo el relleno en una sola franja, como en la foto. Si te apetece, pon también una tira de pepino a lo largo.',
      },
      ingredientLineIds: ['salted-fish', 'avocado', 'cucumber', 'mango'],
      mediaIds: ['filling-strip'],
    },
    {
      id: 'roll-and-slice',
      title: {
        uk: 'Згорніть від краю з начинкою й наріжте впоперек',
        en: 'Roll from the filled edge and slice crosswise',
        es: 'Enrolla desde el borde con el relleno y corta en rodajas',
      },
      instruction: {
        uk: 'Підніміть ближній край млинця, накрийте ним начинку й згорніть млинець у рулет. Притримуючи рол однією рукою, наріжте впоперек на 6–8 шматочків. Так само згорніть і наріжте решту млинців.',
        en: 'Lift the edge nearest the filling, fold it over the row and roll up the crepe. Steady the roll with one hand and cut it crosswise into 6–8 pieces. Repeat with the remaining crepes.',
        es: 'Levanta el borde más cercano al relleno, dóblalo sobre la franja y enrolla el crepe. Sujeta el rollito con una mano y córtalo en 6–8 rodajas. Haz lo mismo con los demás crepes.',
      },
      equipmentIds: ['board', 'knife'],
      ingredientLineIds: [],
      mediaIds: ['slice-roll'],
    },
    {
      id: 'dip',
      title: {
        uk: 'Подайте зрізом догори із соєвим соусом',
        en: 'Serve cut side up with soy sauce',
        es: 'Sirve con el corte hacia arriba y la salsa aparte',
      },
      instruction: {
        uk: 'Розставте шматочки на тарілці зрізом догори, щоб було видно начинку. Налийте безглютеновий соєвий соус у невелику мисочку — так кожен зможе вмочати свій шматочок.',
        en: 'Arrange the pieces cut side up so you can see the filling. Pour gluten-free soy sauce into a small bowl and serve alongside for dipping.',
        es: 'Coloca las rodajas en un plato con el corte hacia arriba para que se vea el relleno. Sirve la salsa de soja sin gluten en un cuenco pequeño para mojar los rollitos.',
      },
      ingredientLineIds: ['soy-sauce'],
      mediaIds: ['rolls-on-plate'],
    },
  ],
  storage: null,
  makeAhead: null,
  variations: [],
  heroMediaId: 'rolls-closeup',
  media: [
    {
      id: 'rolls-closeup',
      type: 'image',
      usage: ['hero', 'card'],
      fit: 'cover',
      path: '/media/recipes/crepes-sushi/rolls-closeup-3364.webp',
      alt: {
        uk: 'На зрізі млинцевих ролів видно рис, лосося, зелене авокадо й жовте манго.',
        en: 'Close-up of sliced crepe rolls with rice, salmon, green avocado and yellow mango visible inside.',
        es: 'Rollitos de crepes en primer plano. En el corte se ven el arroz, el salmón, el aguacate verde y el mango amarillo.',
      },
    },
    {
      id: 'rolls-on-plate',
      type: 'image',
      usage: ['step'],
      fit: 'cover',
      path: '/media/recipes/crepes-sushi/serving-plate-3367.webp',
      alt: {
        uk: 'Тарілка млинцевих ролів, викладених зрізом догори, з лососем, рисом та манго всередині.',
        en: 'Overhead view of a plate of crepe rolls set cut side up, showing salmon, rice and mango.',
        es: 'Plato de rollitos visto desde arriba, con el corte hacia arriba y el salmón, el arroz y el mango a la vista.',
      },
    },
    {
      id: 'filling-strip',
      type: 'image',
      usage: ['step'],
      fit: 'cover',
      path: '/media/recipes/crepes-sushi/filling-horizontal-3353.webp',
      alt: {
        uk: 'Начинка лежить вузьким рядком біля краю млинця. Решта млинця вільна для згортання.',
        en: 'Filling in a narrow row near one edge of a crepe, leaving the rest clear for rolling.',
        es: 'El relleno forma una franja estrecha junto a un borde del crepe. El resto queda libre para enrollar.',
      },
    },
    {
      id: 'slice-roll',
      type: 'image',
      usage: ['step'],
      fit: 'cover',
      path: '/media/recipes/crepes-sushi/slicing-horizontal-3355.webp',
      alt: {
        uk: 'Одна рука притримує рол на дошці, а друга нарізає його ножем упоперек.',
        en: 'One hand steadies the crepe roll on the board as a knife cuts across it.',
        es: 'Una mano sujeta el rollito en la tabla mientras un cuchillo lo corta en rodajas.',
      },
    },
  ],
  relatedRecipeHeading: {
    uk: 'Ще рецепти для тонких млинців',
    en: 'More crepe recipes',
    es: 'Más recetas de crepes',
  },
  relatedRecipeIds: ['crepes-nalysnyky', crepesRecipe.id],
  sources: [source],
  contentGaps: [],
  discovery: {
    cardTitle,
    category: { uk: 'Закуска', en: 'Appetizer', es: 'Aperitivo' },
    flourSummary: crepesRecipe.discovery.flourSummary,
    collectionIds: ['everyday'],
    catalogue: true,
    imageKind: 'author-photo',
    sourceTitle: 'Млинцеві роли з рибою та манго',
    launchPriority: 'Published',
    heroCandidate: 'Yes',
    source: source.locator,
    archiveSections: [],
    needsBeforePublishing: '',
  },
} satisfies Recipe;
