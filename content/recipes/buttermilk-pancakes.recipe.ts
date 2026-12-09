import type {
  IngredientQuantity,
  LocalizedText,
  Provenance,
  Recipe,
  Unit,
} from './recipe.types.ts';
import {
  pancakeCampaign,
  pancakeHeroMediaId,
} from '../articles/pancake-invitation.ts';
import { quantityFromGrams, quantityFromSpoons } from './spoon-weights.ts';

const sourceId = 'the-loopy-whisk-buttermilk-pancakes';
const sourceUrl =
  'https://theloopywhisk.com/2022/08/26/gluten-free-buttermilk-pancakes/';
const testSourceId = 'milk-pancakes-bake-again-test';
const tested: Provenance = {
  state: 'tested',
  sourceIds: [testSourceId],
};

function localized(uk: string, en: string, es: string): LocalizedText {
  return { uk, en, es };
}

function measured(value: number, unit: Unit): IngredientQuantity {
  return { base: { kind: 'exact', value, unit }, shopping: { mode: 'base' } };
}

const title = localized(
  'Безглютенові панкейки на молоці',
  'Fluffy gluten-free pancakes',
  'Tortitas americanas sin gluten',
);
const flourName = {
  uk: 'Schär Mix B Bread',
  en: 'Schär Mix B Bread',
  es: 'Schär Mix B Bread',
};

export const buttermilkPancakesRecipe = {
  schemaVersion: 3,
  id: 'buttermilk-pancakes',
  versionId: 'milk-pancakes-tested-v1',
  routeSlug: 'buttermilk-pancakes',
  publicationStatus: 'published',
  translationState: { uk: 'reviewed', en: 'reviewed', es: 'reviewed' },
  // Preserve the original aliases for bookmarks and saved recipes.
  slug: {
    en: 'buttermilk-pancakes',
    es: 'buttermilk-pancakes',
    uk: 'bezghliutenovi-pankeiky-na-masliantsi',
  },
  title,
  summary: localized(
    'Кленовий сироп стікає з верхнього панкейка по рум’яних краях усієї стопки. Розріжте її виделкою — під тонкою скоринкою пухка серединка, що пахне ваніллю. Я готую ці панкейки на звичайному молоці із сумішшю Schär Mix B Bread. З однієї порції виходить 15 штук. Подавайте ще теплими, з сиропом або ложкою улюбленого варення.',
    'Maple syrup runs down the golden edges of the stack. Cut into it with a fork and you’ll find a soft, fluffy centre scented with vanilla. I make these pancakes with regular milk and Schär Mix B Bread. The batter makes 15 pancakes, best served warm with syrup or a spoonful of your favourite jam.',
    'El sirope de arce cae por los bordes dorados de la pila. Por dentro son esponjosas y huelen a vainilla. Las preparo con leche y Schär Mix B Bread. Salen 15 tortitas para servir calentitas con sirope o una cucharada de tu mermelada favorita.',
  ),
  categoryIds: [],
  situationIds: [],
  difficulty: 'easy',
  baseProvenance: tested,
  evidenceExplanation: localized(
    'За основу я взяла рецепт Катаріни Чермель із The Loopy Whisk. Свою версію перевірила на молоці із Schär Mix B Bread на сковороді діаметром 28 см.',
    'I adapted this recipe from Katarina Cermelj of The Loopy Whisk and tested my version with milk and Schär Mix B Bread in a 28 cm frying pan.',
    'Me inspiré en la receta de Katarina Cermelj, de The Loopy Whisk. Probé mi versión con leche y Schär Mix B Bread en una sartén de 28 cm.',
  ),
  translationReview: {
    date: '2026-12-10',
    reviewer: 'implementation',
    scope:
      'Метод, кількості, фото та пошукові описи звірено трьома мовами з версією Саші на молоці від 21.11.2026.',
  },
  seo: {
    uk: {
      title: 'Пухкі панкейки без глютену на молоці',
      description:
        '15 пухких панкейків із ваніллю на молоці та Schär Mix B Bread за 50 хвилин. На фото видно, яким має бути тісто й коли перевертати панкейки.',
    },
    en: {
      title: 'Fluffy gluten-free pancakes with milk',
      description:
        'Make 15 golden vanilla pancakes in 50 minutes with regular milk and Schär Mix B Bread. Step photos show the batter texture and when to flip each pancake.',
    },
    es: {
      title: 'Tortitas americanas sin gluten con leche',
      description:
        'Prepara 15 tortitas esponjosas de vainilla en 50 minutos con leche y Schär Mix B Bread. Las fotos muestran la textura de la masa y cuándo darles la vuelta.',
    },
  },
  searchMetadata: {
    datePublished: '2026-12-10',
    dateModified: '2026-12-10',
    dateModifiedVersionId: 'milk-pancakes-tested-v1',
    cookTimeMinutes: null,
    recipeCuisine: { uk: null, en: null, es: null },
    keywords: {
      uk: ['панкейки на молоці', 'безглютеновий сніданок'],
      en: ['gluten-free pancakes', 'vanilla pancakes'],
      es: ['tortitas sin gluten', 'tortitas de vainilla'],
    },
  },
  discovery: {
    cardTitle: localized(
      'Панкейки на молоці',
      'Fluffy pancakes with milk',
      'Tortitas americanas',
    ),
    category: localized('Сніданок', 'Breakfast', 'Desayuno'),
    flourSummary: flourName,
    collectionIds: ['breakfast', 'everyday'],
    catalogue: true,
    imageKind: 'edited-author-photo',
    sourceTitle:
      'The Fluffiest Gluten Free Buttermilk Pancakes · The Loopy Whisk',
    launchPriority: 'Medium',
    heroCandidate: 'No',
    source:
      'Приготування Bake Again від 21.11.2026 за мотивами рецепта The Loopy Whisk.',
    archiveSections: [],
    needsBeforePublishing: '',
  },
  timing: {
    provenance: tested,
    activeMinutes: 40,
    totalElapsedMinutes: 50,
    planningNote: {
      text: localized(
        'Із них {duration} тісто відпочиває.',
        'This includes {duration} for the batter to rest.',
        'Este tiempo incluye {duration} de reposo de la masa.',
      ),
      phaseId: 'batter-rest',
    },
    phases: [
      {
        id: 'batter-rest',
        label: localized(
          'Відпочинок тіста',
          'Rest the batter',
          'Reposo de la masa',
        ),
        duration: { kind: 'range', min: 10, max: 15, unit: 'minute' },
        relatedStepId: 'rest-batter',
      },
      {
        id: 'first-side',
        label: localized('Перший бік', 'First side', 'Primer lado'),
        duration: { kind: 'range', min: 2.5, max: 3, unit: 'minute' },
        relatedStepId: 'cook-first-side',
      },
      {
        id: 'second-side',
        label: localized('Другий бік', 'Second side', 'Segundo lado'),
        duration: { kind: 'range', min: 2.5, max: 3, unit: 'minute' },
        relatedStepId: 'cook-second-side',
      },
    ],
  },
  yield: {
    default: {
      id: 'pancakes-yield',
      label: localized('15 панкейків', '15 pancakes', '15 tortitas'),
      count: { kind: 'exact', value: 15 },
      unit: 'serving',
      details: localized(
        'На сковороді діаметром 28 см поміщаються чотири панкейки.',
        'Four pancakes fit in a 28 cm frying pan.',
        'En una sartén de 28 cm caben cuatro tortitas.',
      ),
      provenance: tested,
      availability: 'default',
    },
    alternatives: [],
  },
  geometry: {
    state: 'known',
    default: {
      id: 'round-pan-28-cm',
      label: localized(
        'Сковорода, 28 см',
        '28 cm frying pan',
        'Sartén de 28 cm',
      ),
      kind: 'other',
      application: 'other',
      shape: 'round',
      diameterCm: 28,
      layerCount: null,
      material: null,
      provenance: tested,
      availability: 'default',
    },
    alternatives: [],
  },
  configuration: {
    base: {
      geometryId: 'round-pan-28-cm',
      yieldId: 'pancakes-yield',
      batchScale: 1,
    },
    geometryAdjustment: null,
    quantityAdjustment: { batchScale: null, useWhatIHave: null },
    ingredientScaling: { default: { kind: 'fixed' } },
  },
  equipment: [
    {
      id: 'bowls',
      name: localized('Дві миски', 'Two mixing bowls', 'Dos cuencos'),
    },
    { id: 'whisk', name: localized('Вінчик', 'Whisk', 'Varillas') },
    {
      id: 'scale',
      name: localized('Кухонні ваги', 'Kitchen scales', 'Báscula de cocina'),
    },
    {
      id: 'pan',
      name: localized(
        'Сковорода, 28 см',
        '28 cm frying pan',
        'Sartén de 28 cm',
      ),
    },
    { id: 'spatula', name: localized('Лопатка', 'Spatula', 'Espátula') },
    {
      id: 'scoop',
      name: localized('Невеликий ополоник', 'Small ladle', 'Cucharón pequeño'),
    },
  ],
  flourConfiguration: {
    basis: 'commercialMix',
    commercialMixLineId: 'flour',
    additionalStarchLineIds: [],
    xanthanLineId: 'xanthan',
    provenance: tested,
    testedAlternativeMixes: [],
    knownUnsupportedMixes: [],
  },
  beforeStart: [
    {
      id: 'room-temperature',
      text: localized(
        'Заздалегідь дістаньте молоко та яйця з холодильника. Відміряйте масло для тіста й розтопіть його.',
        'Take the milk and eggs out of the fridge ahead of time. Measure and melt the butter for the batter.',
        'Saca la leche y los huevos de la nevera con antelación. Mide la mantequilla para la masa y derrítela.',
      ),
      relatedStepId: 'mix-wet',
    },
  ],
  ingredientSections: [
    {
      id: 'dry',
      title: localized(
        'Сухі інгредієнти',
        'Dry ingredients',
        'Ingredientes secos',
      ),
      lines: [
        {
          id: 'flour',
          options: [
            {
              ingredientId: 'schar-mix-b',
              name: flourName,
            },
          ],
          quantity: quantityFromGrams('schar-mix-b', 240),
        },
        {
          id: 'sugar',
          options: [
            {
              ingredientId: 'granulated-sugar',
              name: localized('Цукор', 'Sugar', 'Azúcar'),
            },
          ],
          quantity: quantityFromGrams('granulated-sugar', 50),
        },
        {
          id: 'baking-powder',
          options: [
            {
              ingredientId: 'baking-powder',
              name: localized(
                'Розпушувач',
                'Baking powder',
                'Levadura química',
              ),
            },
          ],
          quantity: quantityFromSpoons('baking-powder', 1, 'tsp'),
        },
        {
          id: 'baking-soda',
          options: [
            {
              ingredientId: 'baking-soda',
              name: localized(
                'Харчова сода',
                'Baking soda',
                'Bicarbonato sódico',
              ),
            },
          ],
          quantity: quantityFromSpoons('baking-soda', 1, 'tsp'),
        },
        {
          id: 'xanthan',
          options: [
            {
              ingredientId: 'xanthan-gum',
              name: localized(
                'Ксантанова камедь',
                'Xanthan gum',
                'Goma xantana',
              ),
            },
          ],
          quantity: quantityFromSpoons('xanthan-gum', 0.5, 'tsp'),
        },
      ],
    },
    {
      id: 'wet',
      title: localized(
        'Рідкі інгредієнти',
        'Wet ingredients',
        'Ingredientes líquidos',
      ),
      lines: [
        {
          id: 'milk',
          options: [
            {
              ingredientId: 'milk',
              name: localized('Молоко', 'Milk', 'Leche'),
            },
          ],
          quantity: measured(400, 'g'),
          preparation: localized(
            'Кімнатної температури.',
            'At room temperature.',
            'A temperatura ambiente.',
          ),
        },
        {
          id: 'eggs',
          options: [
            { ingredientId: 'eggs', name: localized('Яйця', 'Eggs', 'Huevos') },
          ],
          quantity: measured(3, 'piece'),
        },
        {
          id: 'butter',
          options: [
            {
              ingredientId: 'butter',
              name: localized('Вершкове масло', 'Butter', 'Mantequilla'),
            },
          ],
          quantity: measured(3, 'tbsp'),
          preparation: localized(
            'Розтопіть для тіста.',
            'Melt for the batter.',
            'Derrítela para la masa.',
          ),
          qualifier: localized(
            'Ще трохи для змащування сковороди.',
            'Plus a little extra for the pan.',
            'Y un poco más para engrasar la sartén.',
          ),
        },
        {
          id: 'vanilla',
          options: [
            {
              ingredientId: 'vanilla-bean-paste',
              name: localized(
                'Ванільна паста',
                'Vanilla bean paste',
                'Pasta de vainilla',
              ),
            },
          ],
          quantity: measured(0.5, 'tsp'),
          qualifier: localized(
            'Замість пасти можна взяти 1 ч. л. ванільного екстракту.',
            'Alternatively, use 1 tsp vanilla extract.',
            'También puedes usar 1 cucharadita de extracto de vainilla.',
          ),
        },
      ],
    },
  ],
  steps: [
    {
      id: 'mix-dry',
      mediaIds: ['dry-3075'],
      title: localized(
        'Змішайте сухі інгредієнти',
        'Whisk the dry ingredients',
        'Mezcla los ingredientes secos',
      ),
      instruction: localized(
        'У мисці перемішайте вінчиком суміш Schär Mix B Bread, цукор, розпушувач, соду й ксантанову камедь.',
        'In a bowl, whisk together the Schär Mix B Bread, sugar, baking powder, baking soda and xanthan gum.',
        'Mezcla en un cuenco el preparado Schär Mix B Bread, el azúcar, la levadura química, el bicarbonato y la goma xantana con unas varillas.',
      ),
      ingredientLineIds: [
        'flour',
        'sugar',
        'baking-powder',
        'baking-soda',
        'xanthan',
      ],
      equipmentIds: ['bowls', 'whisk', 'scale'],
    },
    {
      id: 'mix-wet',
      mediaIds: ['wet-3078'],
      title: localized(
        'Збийте молоко з яйцями, маслом і ваніллю',
        'Whisk the milk, eggs, butter and vanilla',
        'Bate la leche con los huevos, la mantequilla y la vainilla',
      ),
      instruction: localized(
        'В іншій мисці з’єднайте молоко кімнатної температури, яйця, розтоплене масло й ваніль. Розмішайте вінчиком до однорідності.',
        'In a second bowl, whisk the room-temperature milk with the eggs, melted butter and vanilla until smooth.',
        'En otro cuenco, bate la leche a temperatura ambiente con los huevos, la mantequilla derretida y la vainilla hasta que la mezcla quede homogénea.',
      ),
      ingredientLineIds: ['milk', 'eggs', 'butter', 'vanilla'],
      equipmentIds: ['bowls', 'whisk'],
    },
    {
      id: 'mix-batter',
      mediaIds: ['thin-batter-3079', 'thick-batter-3079'],
      title: localized('Замісіть тісто', 'Mix the batter', 'Prepara la masa'),
      instruction: localized(
        'Влийте рідку суміш у суху. Розмішуйте вінчиком, доки зникнуть грудочки борошна й вінчик почне залишати сліди в тісті.',
        'Pour the wet ingredients into the dry. Whisk until there are no floury lumps and the whisk leaves tracks in the batter.',
        'Vierte la mezcla líquida sobre los ingredientes secos. Remueve con las varillas hasta que desaparezcan los grumos de harina y las varillas dejen surcos en la masa.',
      ),
      ingredientLineIds: [],
      equipmentIds: ['whisk'],
      guidance: [
        {
          id: 'batter-consistency',
          kind: 'checkpoint',
          text: localized(
            'Наберіть трохи тіста ложкою. Воно повільно спадає й утворює м’який горбочок, який лише трохи розпливається.',
            'Lift a spoonful of batter. It should fall slowly and form a soft mound that spreads just a little.',
            'Levanta una cucharada de masa. Debe caer despacio y formar un montoncito que apenas se extiende.',
          ),
        },
      ],
    },
    {
      id: 'rest-batter',
      title: localized(
        'Дайте тісту відпочити',
        'Rest the batter',
        'Deja reposar la masa',
      ),
      instruction: localized(
        'Залиште тісто в мисці на 10–15 хвилин.',
        'Let the batter rest in the bowl for 10–15 minutes.',
        'Deja reposar la masa en el cuenco de 10 a 15 minutos.',
      ),
      ingredientLineIds: [],
      durationPhaseId: 'batter-rest',
      equipmentIds: ['bowls'],
    },
    {
      id: 'cook-first-side',
      mediaIds: ['bubbles-3087'],
      title: localized(
        'Підсмажте панкейки з першого боку',
        'Cook the first side',
        'Cocina las tortitas por un lado',
      ),
      instruction: localized(
        'Розігрійте сковороду на середньому вогні. Зменште вогонь до помірно слабкого й тонко змастіть сковороду маслом. Невеликим ополоником викладіть чотири порції тіста на сковороду діаметром 28 см, залишаючи між ними місце. Смажте 2½–3 хвилини.',
        'Heat the pan over medium heat, then turn it down to medium-low and lightly butter the surface. Using a small ladle, spoon four portions of batter into the 28 cm pan, leaving space between them. Cook for 2½–3 minutes.',
        'Calienta la sartén a fuego medio. Baja a fuego medio-bajo y engrasa la superficie con un poco de mantequilla. Con un cucharón pequeño, reparte cuatro porciones de masa en la sartén de 28 cm, dejando espacio entre ellas. Cocina de 2½ a 3 minutos.',
      ),
      ingredientLineIds: ['butter'],
      cook: {
        ingredients: [
          {
            ingredientId: 'butter',
            quantity: 'omit',
            note: localized(
              'Трохи для змащування сковороди.',
              'A little for greasing the pan.',
              'Un poco para engrasar la sartén.',
            ),
          },
        ],
      },
      durationPhaseId: 'first-side',
      equipmentIds: ['pan', 'scoop', 'spatula'],
      guidance: [
        {
          id: 'ready-to-flip',
          kind: 'checkpoint',
          text: localized(
            'Коли бульбашки з’являться навіть у центрі, а краї втратять блиск, підніміть край лопаткою. Якщо низ золотистий, час перевертати.',
            'When bubbles reach the centre and the edges lose their shine, lift one edge with the spatula. If the underside is golden, it’s time to flip.',
            'Cuando veas burbujas también en el centro y los bordes pierdan el brillo, levanta un borde con la espátula. Si la base está dorada, ya puedes darle la vuelta.',
          ),
        },
      ],
    },
    {
      id: 'cook-second-side',
      mediaIds: ['flipped-3092'],
      title: localized(
        'Переверніть і підрум’яньте другий бік',
        'Flip and brown the other side',
        'Dales la vuelta y dora el otro lado',
      ),
      instruction: localized(
        'Переверніть панкейки лопаткою і смажте ще 2½–3 хвилини до золотистого кольору. Перекладіть на тарілку або решітку. Перед наступною партією знову тонко змастіть сковороду маслом.',
        'Flip the pancakes with the spatula and cook for another 2½–3 minutes, until golden. Transfer to a plate or wire rack. Lightly butter the pan again before the next batch.',
        'Da la vuelta a las tortitas con la espátula y cocina de 2½ a 3 minutos más, hasta que se doren. Pásalas a un plato o a una rejilla. Vuelve a engrasar la sartén antes de preparar la siguiente tanda.',
      ),
      ingredientLineIds: [],
      durationPhaseId: 'second-side',
      equipmentIds: ['pan', 'spatula'],
      guidance: [
        {
          id: 'adjust-pan-heat',
          kind: 'practicalTip',
          text: localized(
            'Якщо низ швидко темніє, а краї ще блищать, зменште вогонь. Перед перевертанням дочекайтеся бульбашок у центрі.',
            'If the underside is getting dark while the edges are still glossy, lower the heat. Wait for bubbles in the centre before flipping.',
            'Si la base se oscurece mientras los bordes aún brillan, baja el fuego. Espera a que aparezcan burbujas en el centro antes de darles la vuelta.',
          ),
        },
      ],
    },
    {
      id: 'serve',
      title: localized('Подавайте теплими', 'Serve warm', 'Sírvelas calientes'),
      instruction: localized(
        'Складіть панкейки стопкою. За бажанням присипте цукровою пудрою, полийте кленовим сиропом або подайте з ягодами, фруктами чи варенням.',
        'Stack the warm pancakes. Dust with icing sugar, drizzle with maple syrup or serve with berries, fruit or jam.',
        'Apila las tortitas aún calientes. Espolvorea con azúcar glas, riega con sirope de arce o acompaña con frutos rojos, fruta o mermelada.',
      ),
      ingredientLineIds: [],
    },
  ],
  storage: localized(
    'Якщо панкейки залишилися до завтра, складіть охололі в закритий контейнер і поставте в холодильник. Перед подачею прогрійте кілька секунд у мікрохвильовці.',
    'If you’re saving pancakes for tomorrow, let them cool and refrigerate in a closed container. Warm them for a few seconds in the microwave before serving.',
    'Si guardas tortitas para mañana, déjalas enfriar y mételas en la nevera en un recipiente cerrado. Antes de servirlas, caliéntalas unos segundos en el microondas.',
  ),
  makeAhead: null,
  heroMediaId: pancakeHeroMediaId,
  media: [
    {
      id: pancakeHeroMediaId,
      type: 'image',
      path: pancakeCampaign.image,
      usage: ['hero', 'card'],
      alt: localized(
        pancakeCampaign.imageAlt,
        'Icing sugar falls over a stack of pancakes with maple syrup and a bowl of jam alongside.',
        'El azúcar glas cae sobre una pila de tortitas. Al lado hay sirope de arce y un cuenco de mermelada.',
      ),
    },
    {
      id: 'dry-3075',
      type: 'image',
      path: '/media/recipes/pancakes/steps/dry-3075.webp',
      usage: ['step'],
      fit: 'cover',
      alt: localized(
        'Цукор і борошняна суміш у білій мисці перед перемішуванням.',
        'Sugar and flour blend in a white bowl before whisking.',
        'Azúcar y preparado de harina en un cuenco blanco antes de mezclar.',
      ),
    },
    {
      id: 'wet-3078',
      type: 'image',
      path: '/media/recipes/pancakes/steps/wet-3078.webp',
      usage: ['step'],
      fit: 'cover',
      alt: localized(
        'У мисці з молоком видно яєчні жовтки й розтоплене масло.',
        'Egg yolks and melted butter visible in the bowl of milk.',
        'Yemas y mantequilla derretida en el cuenco con leche.',
      ),
    },
    {
      id: 'thin-batter-3079',
      type: 'image',
      path: '/media/recipes/pancakes/steps/thin-batter-3079.webp',
      caption: localized(
        'На початку замішування на тісті ще видно борошно.',
        'Early in mixing, flour is still visible on the surface.',
        'Al empezar a mezclar, todavía se ve harina en la superficie.',
      ),
      usage: ['step'],
      fit: 'cover',
      alt: localized(
        'Вінчик у рідкому тісті на початку замішування. На поверхні ще видно борошно.',
        'A whisk in the loose batter with patches of flour still visible.',
        'Varillas en la masa todavía líquida, con restos de harina en la superficie.',
      ),
    },
    {
      id: 'thick-batter-3079',
      type: 'image',
      path: '/media/recipes/pancakes/steps/thick-batter-3079.webp',
      caption: localized(
        'Готове тісто густе, вінчик залишає сліди.',
        'Once mixed, the batter is thick enough to hold whisk marks.',
        'Al terminar, la masa conserva los surcos de las varillas.',
      ),
      usage: ['step'],
      fit: 'cover',
      alt: localized(
        'Густе тісто чіпляється за вінчик, а на поверхні видно сліди від нього.',
        'Thick batter clings to the whisk and holds the marks it leaves behind.',
        'La masa espesa se adhiere a las varillas y conserva los surcos en la superficie.',
      ),
    },
    {
      id: 'bubbles-3087',
      type: 'image',
      path: '/media/recipes/pancakes/steps/bubbles-3087.webp',
      caption: localized(
        'Бульбашки дійшли до центру. Час перевірити, чи підрум’янився низ.',
        'Bubbles have reached the centre. Check the underside for colour.',
        'Ya hay burbujas en el centro. Comprueba si la base está dorada.',
      ),
      usage: ['step'],
      fit: 'cover',
      alt: localized(
        'Бульбашки по всій поверхні панкейка, аж до центру.',
        'Bubbles dot the surface of the pancake right into the centre.',
        'Burbujas por toda la superficie de la tortita, también en el centro.',
      ),
    },
    {
      id: 'flipped-3092',
      type: 'image',
      path: '/media/recipes/pancakes/steps/flipped-3092.webp',
      usage: ['step'],
      fit: 'cover',
      alt: localized(
        'Рівномірно підрум’янений бік панкейка після перевертання.',
        'Evenly browned side of a pancake just after flipping.',
        'Cara dorada de la tortita justo después de darle la vuelta.',
      ),
    },
  ],
  variations: [],
  relatedRecipeIds: ['crepes', 'apple-fritters'],
  sources: [
    {
      id: testSourceId,
      file: 'content/recipes/buttermilk-pancakes.recipe.ts',
      locator: 'Уточнення Саші після приготування 21.11.2026.',
      note: 'Підтверджено молоко кімнатної температури, три яйця, Schär Mix B, 40 хв активного і 50 хв загального часу, відпочинок тіста 10–15 хв, вихід 15 панкейків і чотири панкейки одночасно на сковороді 28 см. Для кількостей без окремих правок і часу смаження взято рецепт The Loopy Whisk.',
    },
    {
      id: sourceId,
      file: sourceUrl,
      locator:
        'Катаріна Чермель · The Loopy Whisk · 26.08.2022 · картка рецепта й пояснення до тіста та смаження',
    },
  ],
  contentGaps: [],
} satisfies Recipe;
