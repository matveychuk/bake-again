import { flourBlendArticle } from '../articles/flour-blend.ts';
import type {
  IngredientLine,
  LocalizedText,
  Provenance,
  Quantity,
  Recipe,
  Unit,
} from './recipe.types.ts';
import { spoonWeightTable } from './spoon-weights.ts';

function localized(uk: string, en: string, es: string): LocalizedText {
  return { uk, en, es };
}

function ingredient(
  id: string,
  name: LocalizedText,
  value: number,
  unit: Unit,
  equivalentGrams?: number,
  display?: Extract<Quantity, { kind: 'exact' }>['display'],
): IngredientLine {
  return {
    id,
    options: [{ ingredientId: id, name }],
    quantity: {
      base: { kind: 'exact', value, unit, ...(display && { display }) },
      ...(equivalentGrams === undefined
        ? {}
        : {
            equivalent: {
              kind: 'exact' as const,
              value: equivalentGrams,
              unit: 'g' as const,
            },
          }),
      shopping: { mode: 'base' },
    },
  };
}

const sourceId = 'author-recipe-2026-12-08';
const tested: Provenance = { state: 'tested', sourceIds: [sourceId] };
const fullBatch: Provenance = {
  state: 'calculated',
  sourceIds: [sourceId],
  note: 'Кількості подвоєно з авторського запису на пів порції. Вихід 50 штук зазначила Саша.',
};
const title = localized(
  'Різдвяне імбирне печиво без глютену',
  'Gluten-free Christmas gingerbread cookies',
  'Galletas navideñas de jengibre sin gluten',
);
const flour = localized(
  'Schär Mix B або домашня суміш',
  'Schär Mix B or homemade flour blend',
  'Schär Mix B o mezcla casera de harinas',
);

export const christmasGingerCookiesRecipe = {
  schemaVersion: 3,
  id: 'christmas-ginger-cookies',
  versionId: 'christmas-ginger-cookies-v4',
  routeSlug: 'christmas-ginger-cookies',
  slug: localized(
    'rizdviane-imbyrne-pechyvo-bez-hliutenu',
    'christmas-ginger-cookies',
    'galletas-navidenas-de-jengibre-sin-gluten',
  ),
  publicationStatus: 'published',
  translationState: { uk: 'reviewed', en: 'reviewed', es: 'reviewed' },
  title,
  seo: {
    uk: {
      title: title.uk,
      description:
        'Різдвяне імбирне печиво без глютену з медом і корицею. Покроковий рецепт із фото на 50 фігурок. Як розкачати тісто для м’якого або хрусткого печива.',
    },
    en: {
      title: title.en,
      description:
        'Bake 50 gluten-free Christmas gingerbread cookies with honey and cinnamon. Step-by-step photos show how thick to roll the dough for soft or crisp cookies.',
    },
    es: {
      title: title.es,
      description:
        'Prepara 50 galletas navideñas de jengibre sin gluten con miel y canela. Receta con fotos paso a paso y el grosor de masa para que queden tiernas o crujientes.',
    },
  },
  searchMetadata: {
    datePublished: null,
    dateModified: '2026-12-09',
    dateModifiedVersionId: 'christmas-ginger-cookies-v4',
    cookTimeMinutes: null,
    recipeCuisine: { uk: null, en: null, es: null },
    keywords: {
      uk: ['різдвяне печиво', 'імбирне печиво без глютену'],
      en: ['Christmas gingerbread cookies', 'gluten-free gingerbread cookies'],
      es: ['galletas navideñas de jengibre', 'galletas de jengibre sin gluten'],
    },
  },
  summary: localized(
    'Це печиво пахне імбиром, корицею й мускатним горіхом. Любите м’яке? Розкачайте тісто завтовшки 1 см. Для хрусткого вистачить 5–6 мм. Охолоджене тісто зручно розкачувати, а вирізані фігурки легко відділяються від пласта.',
    'These cookies smell of ginger, cinnamon and nutmeg. Like them soft? Roll the dough 1 cm thick. For crisp cookies, roll it to 5–6 mm. The chilled dough rolls out easily and the shapes lift out cleanly.',
    'Estas galletas huelen a jengibre, canela y nuez moscada. ¿Te gustan tiernas? Estira la masa hasta dejarla de 1 cm de grosor. Para que queden crujientes, bastan 5–6 mm. La masa fría se estira con facilidad y las figuras se separan sin esfuerzo.',
  ),
  categoryIds: [],
  situationIds: [],
  difficulty: 'easy',
  baseProvenance: fullBatch,
  evidenceExplanation: localized(
    'Кількості перераховано на одне ціле яйце. Я пекла це печиво і на Schär Mix B, і на домашній суміші. Різниці в готовому печиві не помітила.',
    'I’ve scaled the quantities to use one whole egg. I’ve baked these cookies with both Schär Mix B and my homemade flour blend. I couldn’t tell the finished cookies apart.',
    'He ajustado las cantidades para usar un huevo entero. He hecho estas galletas tanto con Schär Mix B como con mi mezcla casera de harinas. Una vez horneadas, no he notado diferencia.',
  ),
  translationReview: {
    date: '2026-12-09',
    reviewer: 'implementation',
    scope:
      'Саша погодила український текст та уточнила випікання, воду й повторне розкачування. Англійську та іспанську версії звірено з українською.',
  },
  discovery: {
    cardTitle: localized(
      'Різдвяне імбирне печиво',
      'Christmas gingerbread cookies',
      'Galletas navideñas de jengibre',
    ),
    category: localized('Печиво', 'Cookies', 'Galletas'),
    flourSummary: flour,
    collectionIds: ['celebration', 'christmas'],
    catalogue: true,
    imageKind: 'edited-author-photo',
    sourceTitle: 'Різдвяне імбирне печиво',
    launchPriority: '',
    heroCandidate: 'Yes',
    source: 'Авторський рецепт Саші з уточненнями від 8 і 9 грудня 2026 року.',
    archiveSections: [],
    needsBeforePublishing: '',
  },
  timing: {
    activeMinutes: 40,
    totalElapsedMinutes: null,
    planningNote: {
      text: localized(
        'Заплануйте {duration} на охолодження тіста.',
        'Allow {duration} for the dough to chill.',
        'Cuenta con {duration} de reposo en la nevera.',
      ),
      phaseId: 'chill',
    },
    phases: [
      {
        id: 'chill',
        label: localized(
          'Охолодження тіста',
          'Chill the dough',
          'Reposo de la masa en la nevera',
        ),
        duration: { kind: 'exact', value: 1, unit: 'hour' },
        relatedStepId: 'chill',
      },
      {
        id: 'bake',
        label: localized(
          'Випікання печива',
          'Bake the cookies',
          'Horneado de las galletas',
        ),
        duration: { kind: 'range', min: 8, max: 10, unit: 'minute' },
        relatedStepId: 'bake',
      },
      {
        id: 'cool-on-tray',
        label: localized(
          'Охолодження на деку',
          'Cool on the tray',
          'Enfriado en la bandeja',
        ),
        duration: { kind: 'exact', value: 10, unit: 'minute' },
        relatedStepId: 'cool-on-tray',
      },
    ],
  },
  yield: {
    default: {
      id: 'cookies-50',
      label: localized('50 штук', '50 cookies', '50 galletas'),
      count: { kind: 'exact', value: 50 },
      unit: 'cookie',
      provenance: { state: 'authorGuidance', sourceIds: [sourceId] },
      availability: 'default',
    },
    alternatives: [],
  },
  geometry: {
    state: 'known',
    default: {
      id: 'tray',
      label: localized('Деко', 'Baking tray', 'Bandeja de horno'),
      kind: 'tray',
      application: 'portion-on',
      shape: 'rectangular',
      diameterCm: null,
      layerCount: null,
      material: null,
      provenance: { state: 'authorGuidance', sourceIds: [sourceId] },
      availability: 'default',
    },
    alternatives: [],
  },
  configuration: {
    base: { yieldId: 'cookies-50', geometryId: 'tray', batchScale: 1 },
    geometryAdjustment: null,
    quantityAdjustment: { batchScale: null, useWhatIHave: null },
    ingredientScaling: { default: { kind: 'fixed' } },
  },
  equipment: [
    {
      id: 'scale',
      name: localized('Кухонні ваги', 'Kitchen scales', 'Báscula de cocina'),
    },
    {
      id: 'spoons',
      name: localized('Мірні ложки', 'Measuring spoons', 'Cucharas medidoras'),
    },
    { id: 'bowls', name: localized('Дві миски', 'Two bowls', 'Dos boles') },
    { id: 'spatula', name: localized('Лопатка', 'Spatula', 'Espátula') },
    {
      id: 'tray',
      name: localized(
        'Деко й пергамент',
        'Baking tray and baking parchment',
        'Bandeja de horno y papel de horno',
      ),
    },
    { id: 'rolling-pin', name: localized('Качалка', 'Rolling pin', 'Rodillo') },
    {
      id: 'cutters',
      name: localized(
        'Формочки для печива',
        'Cookie cutters',
        'Cortadores de galletas',
      ),
    },
    { id: 'plate', name: localized('Тарілка', 'Plate', 'Plato') },
  ],
  flourConfiguration: {
    basis: 'commercialMix',
    commercialMixLineId: 'flour',
    additionalStarchLineIds: [],
    xanthanLineId: 'xanthan-gum',
    provenance: tested,
    testedAlternativeMixes: [
      {
        commercialMixId: 'homemade-flour-blend',
        name: localized(
          'домашня суміш',
          'homemade flour blend',
          'mezcla casera de harinas',
        ),
        provenance: tested,
        availability: 'selectable',
      },
    ],
    knownUnsupportedMixes: [],
  },
  beforeStart: [],
  ingredientSections: [
    {
      id: 'dough',
      title: localized('Тісто', 'Dough', 'Masa'),
      lines: [
        ingredient(
          'butter',
          localized(
            'М’яке вершкове масло',
            'Softened butter',
            'Mantequilla ablandada',
          ),
          120,
          'g',
        ),
        ingredient(
          'granulated-sugar',
          localized('Білий цукор', 'White sugar', 'Azúcar blanco'),
          100,
          'g',
        ),
        ingredient(
          'brown-sugar',
          localized('Коричневий цукор', 'Brown sugar', 'Azúcar moreno'),
          100,
          'g',
        ),
        ingredient('eggs', localized('Яйце', 'Egg', 'Huevo'), 1, 'piece'),
        ingredient(
          'honey',
          localized('Світлий мед', 'Light-coloured honey', 'Miel clara'),
          80,
          'g',
        ),
        ingredient(
          'vanilla-extract',
          localized(
            'Ванільний екстракт',
            'Vanilla extract',
            'Extracto de vainilla',
          ),
          2,
          'tsp',
          8,
        ),
        {
          ...ingredient(
            'flour',
            localized('Schär Mix B', 'Schär Mix B', 'Schär Mix B'),
            340,
            'g',
          ),
          choose: 1,
          options: [
            {
              ingredientId: 'schar-mix-b',
              name: localized('Schär Mix B', 'Schär Mix B', 'Schär Mix B'),
            },
            {
              ingredientId: 'homemade-flour-blend',
              name: localized(
                'домашня суміш',
                'homemade flour blend',
                'mezcla casera de harinas',
              ),
              article: { locale: 'uk', path: flourBlendArticle.path },
            },
          ],
        },
        {
          ...ingredient(
            'xanthan-gum',
            localized('Ксантанова камедь', 'Xanthan gum', 'Goma xantana'),
            0.5,
            'tsp',
            0.5 * spoonWeightTable['xanthan-gum'].measures.tsp.grams,
            'fraction',
          ),
          condition: localized(
            'Лише для домашньої суміші. До Schär Mix B окремо ксантан не додавайте.',
            'For the homemade blend only. If using Schär Mix B, leave out the xanthan gum.',
            'Solo para la mezcla casera. Si usas Schär Mix B, no añadas goma xantana.',
          ),
          provenance: tested,
        },
        ingredient(
          'baking-soda',
          localized('Харчова сода', 'Baking soda', 'Bicarbonato sódico'),
          1,
          'tsp',
          spoonWeightTable['baking-soda'].measures.tsp.grams,
        ),
        ingredient(
          'ground-ginger',
          localized('Мелений імбир', 'Ground ginger', 'Jengibre molido'),
          2,
          'tsp',
          3.6,
        ),
        ingredient(
          'ground-cinnamon',
          localized('Мелена кориця', 'Ground cinnamon', 'Canela molida'),
          1,
          'tsp',
          2.6,
        ),
        ingredient(
          'ground-nutmeg',
          localized(
            'Мелений мускатний горіх',
            'Ground nutmeg',
            'Nuez moscada molida',
          ),
          0.25,
          'tsp',
          0.6,
          'fraction',
        ),
        ingredient(
          'salt',
          localized('Сіль', 'Salt', 'Sal'),
          1,
          'pinch',
          2,
          'unitOnly',
        ),
        {
          id: 'water',
          options: [
            { ingredientId: 'water', name: localized('Вода', 'Water', 'Agua') },
          ],
          quantity: {
            base: { kind: 'range', min: 1, max: 2, unit: 'tbsp' },
            shopping: { mode: 'base', defaultSelected: false },
          },
          condition: localized(
            'Лише якщо тісто сухе й не збирається докупи.',
            'Only if the dough is dry and won’t hold together.',
            'Solo si la masa está seca y se desmorona.',
          ),
        },
      ],
    },
    {
      id: 'decoration',
      title: localized('Для прикрашання', 'To decorate', 'Para decorar'),
      lines: [
        {
          id: 'icing',
          optional: true,
          options: [
            {
              ingredientId: 'icing',
              name: localized(
                'Глазур для печива',
                'Cookie icing',
                'Glasa para galletas',
              ),
            },
          ],
          quantity: { base: null, shopping: { mode: 'nameOnly' } },
        },
      ],
    },
  ],
  steps: [
    {
      id: 'cream-butter',
      title: localized(
        'Змішайте масло з цукром',
        'Mix the butter and sugars',
        'Mezcla la mantequilla con los dos azúcares',
      ),
      instruction: localized(
        'Перемішайте м’яке вершкове масло з білим і коричневим цукром.',
        'Mix the softened butter with the white and brown sugars.',
        'Mezcla la mantequilla ablandada con el azúcar blanco y el moreno.',
      ),
      mediaIds: ['butter-and-sugars-3157'],
      ingredientLineIds: ['butter', 'granulated-sugar', 'brown-sugar'],
      equipmentIds: ['bowls', 'spatula'],
    },
    {
      id: 'add-wet',
      title: localized(
        'Додайте яйце, мед і ваніль',
        'Add the egg, honey and vanilla',
        'Añade el huevo, la miel y la vainilla',
      ),
      instruction: localized(
        'Додайте до масла яйце, мед і ванільний екстракт. Перемішайте лопаткою до однорідності, збираючи суміш зі стінок і дна миски.',
        'Add the egg, honey and vanilla extract to the butter mixture. Stir with a spatula until smooth, scraping the sides and bottom of the bowl.',
        'Incorpora el huevo, la miel y el extracto de vainilla a la mantequilla. Mezcla con una espátula hasta que quede homogéneo, recogiendo lo que se adhiera a las paredes y al fondo del bol.',
      ),
      mediaIds: ['egg-and-honey-3159'],
      ingredientLineIds: ['eggs', 'honey', 'vanilla-extract'],
      equipmentIds: ['spatula'],
    },
    {
      id: 'mix-dough',
      title: localized(
        'Замісіть тісто',
        'Bring the dough together',
        'Forma la masa',
      ),
      instruction: localized(
        'В окремій мисці змішайте борошняну суміш, соду, сіль і прянощі. Якщо взяли домашню суміш, додайте сюди ж ксантанову камедь. Поступово всипайте сухі інгредієнти до масла з яйцем і медом. Перемішуйте, доки зникнуть сухі ділянки. Зберіть тісто руками в кулю й трохи вимісіть. Воно дуже м’яке, але добре тримає форму, як пластилін.',
        'In a separate bowl, mix the flour blend, baking soda, salt and spices. If using the homemade blend, stir in the xanthan gum now. Gradually stir the dry ingredients into the butter mixture until no dry patches remain. Gather the dough into a ball with your hands and knead briefly. It should feel very soft but hold its shape like modelling clay.',
        'En otro bol, mezcla las harinas con el bicarbonato, la sal y las especias. Si usas la mezcla casera, incorpora ahora la goma xantana. Añade poco a poco los ingredientes secos a la mezcla de mantequilla, removiendo hasta que no queden zonas secas. Junta la masa con las manos, forma una bola y amásala un poco. Queda muy blanda y mantiene la forma, como la plastilina.',
      ),
      mediaIds: ['dry-ingredients-3158'],
      ingredientLineIds: [
        'flour',
        'xanthan-gum',
        'baking-soda',
        'salt',
        'ground-ginger',
        'ground-cinnamon',
        'ground-nutmeg',
        'water',
      ],
      guidance: [
        {
          id: 'dry-dough',
          kind: 'practicalTip',
          text: localized(
            'Якщо тісто сухе й розсипається в руках, можливо, яйце було маленьке. Додайте столову ложку води й вимісіть тісто руками. Якщо воно ще сухе, додайте другу ложку. Щойно тісто стане м’яким і слухняним, води досить.',
            'If the dough crumbles in your hands, the egg may have been small. Work in a tablespoon of water. If the dough is still dry, add a second tablespoon. Stop as soon as the dough is soft and pliable.',
            'Si la masa se desmorona entre los dedos, puede que el huevo fuera pequeño. Añade una cucharada de agua y amasa. Si sigue seca, añade una segunda cucharada. Deja de añadir agua en cuanto la masa esté blanda y manejable.',
          ),
          provenance: { state: 'authorGuidance', sourceIds: [sourceId] },
        },
      ],
      equipmentIds: ['bowls', 'spatula'],
    },
    {
      id: 'chill',
      title: localized('Охолодіть тісто', 'Chill the dough', 'Enfría la masa'),
      instruction: localized(
        'Злегка сплюсніть кулю тіста, загорніть і покладіть у холодильник на 1 годину. Застеліть деко пергаментом. Перед розкачуванням розігрійте духовку до 200 °C у режимі «верх–низ».',
        'Flatten the ball of dough slightly, wrap it and refrigerate for 1 hour. Line a baking tray with baking parchment. Before rolling out the dough, preheat the oven to 200 °C with top and bottom heat.',
        'Aplana un poco la bola de masa, envuélvela y déjala en la nevera 1 hora. Forra una bandeja con papel de horno. Antes de estirar la masa, precalienta el horno a 200 °C con calor arriba y abajo.',
      ),
      mediaIds: ['dough-before-chilling-3159'],
      ingredientLineIds: [],
      durationPhaseId: 'chill',
      equipmentIds: ['tray'],
    },
    {
      id: 'cut-cookies',
      title: localized(
        'Розкачайте тісто й виріжте фігурки',
        'Roll out the dough and cut out the shapes',
        'Estira la masa y corta las figuras',
      ),
      instruction: localized(
        'Злегка припиліть пергамент і качалку тією самою борошняною сумішшю. Відрізайте від тіста по невеликому шматочку. Для м’якого печива розкачуйте його завтовшки 1 см, для хрусткого — 5–6 мм. Виріжте фігурки й викладіть на деко, залишаючи між ними близько 2,5 см. Зберіть обрізки в кульку, сплюсніть долонями й розкачайте знову. Цього разу борошна не підсипайте, щоб печиво не вийшло щільним. Якщо краї тягнуться за формочкою, знову охолодіть пласт.',
        'Lightly dust the parchment and rolling pin with the same flour blend. Cut off a small piece of dough at a time. Roll it 1 cm thick for soft cookies or 5–6 mm thick for crisp ones. Cut out the shapes and place them on the tray about 2.5 cm apart. Gather the scraps into a ball, flatten it with your hands and roll it out again without adding flour. Extra flour can make the cookies dense. If the edges stretch when you lift the cutter, chill the rolled-out dough again.',
        'Espolvorea el papel y el rodillo con un poco de la misma mezcla de harinas. Corta un trozo pequeño de masa cada vez. Estíralo hasta dejarlo de 1 cm de grosor para unas galletas tiernas o de 5–6 mm para unas crujientes. Corta las figuras y colócalas en la bandeja dejando unos 2,5 cm entre ellas. Reúne los recortes en una bola, aplástala con las manos y vuelve a estirarla sin añadir harina, para que las galletas no queden apelmazadas. Si los bordes se estiran al levantar el cortador, vuelve a enfriar la masa ya estirada.',
      ),
      mediaIds: ['cutting-bell-3314', 'cutouts-on-tray-3319'],
      ingredientLineIds: [],
      equipmentIds: ['tray', 'rolling-pin', 'cutters'],
    },
    {
      id: 'bake',
      title: localized(
        'Випікайте печиво',
        'Bake the cookies',
        'Hornea las galletas',
      ),
      instruction: localized(
        'Випікайте фігурки за 200 °C протягом 8–10 хвилин.',
        'Bake at 200 °C for 8–10 minutes.',
        'Hornea a 200 °C durante 8–10 minutos.',
      ),
      temperature: { value: 200, unit: 'C', ovenMode: 'conventional' },
      durationPhaseId: 'bake',
      mediaIds: ['baking-cutouts-3320', 'cookies-in-oven-3229'],
      ingredientLineIds: [],
      equipmentIds: ['tray'],
    },
    {
      id: 'cool-on-tray',
      title: localized(
        'Дайте печиву охолонути на деку',
        'Let the cookies cool on the tray',
        'Deja enfriar las galletas en la bandeja',
      ),
      instruction: localized(
        'Вийміть деко з духовки й залиште на ньому печиво на 10 хвилин. Потім обережно перекладіть фігурки на тарілку.',
        'Take the tray out of the oven and leave the cookies on it for 10 minutes. Then carefully transfer them to a plate.',
        'Saca la bandeja del horno y deja las galletas en ella durante 10 minutos. Después, pásalas con cuidado a un plato.',
      ),
      durationPhaseId: 'cool-on-tray',
      mediaIds: ['baked-cookies-on-tray-3323'],
      ingredientLineIds: [],
      equipmentIds: ['tray', 'plate'],
    },
    {
      id: 'decorate',
      title: localized(
        'За бажанням прикрасьте печиво',
        'Decorate if you like',
        'Decora las galletas si te apetece',
      ),
      instruction: localized(
        'Розмалюйте охололі фігурки глазур’ю. На ялинках можна намалювати гірлянди, а на чоловічках — усмішки й ґудзики.',
        'Once the cookies have cooled, decorate them with icing. Try piping garlands on the trees and smiles and buttons on the gingerbread people.',
        'Cuando las galletas estén frías, decóralas con glasa. Puedes dibujar guirnaldas en los árboles y sonrisas y botones en los muñecos.',
      ),
      ingredientLineIds: ['icing'],
      equipmentIds: ['plate'],
    },
  ],
  storage: null,
  makeAhead: null,
  heroMediaId: 'cookies-plate',
  media: [
    {
      id: 'cookies-plate',
      type: 'image',
      usage: ['hero', 'card'],
      path: '/images/recipes/christmas-ginger-cookies-3236-iced.webp',
      alt: localized(
        'Тарілка імбирного печива. Попереду — ялинка, дзвіночок і чоловічок із кольоровою глазур’ю.',
        'A plate of gingerbread cookies. At the front, a tree, a bell and a gingerbread figure are decorated with coloured icing.',
        'Plato de galletas de jengibre. En primer plano, un árbol, una campana y un muñeco decorados con glasa de colores.',
      ),
    },
    {
      id: 'butter-and-sugars-3157',
      type: 'image',
      usage: ['step'],
      path: '/media/recipes/christmas-ginger-cookies/steps/butter-and-sugars-3157.webp',
      alt: localized(
        'М’яке масло, білий і коричневий цукор у мисці перед змішуванням.',
        'Softened butter, white sugar and brown sugar in a bowl before mixing.',
        'Mantequilla blanda, azúcar blanco y azúcar moreno en un bol antes de mezclarlos.',
      ),
    },
    {
      id: 'egg-and-honey-3159',
      type: 'image',
      usage: ['step'],
      path: '/media/recipes/christmas-ginger-cookies/steps/egg-and-honey-3159.webp',
      alt: localized(
        'Яйце й мед у мисці з маслом та цукром.',
        'Egg and honey in the bowl with the butter and sugars.',
        'Huevo y miel en el bol con la mantequilla y los dos azúcares.',
      ),
    },
    {
      id: 'dry-ingredients-3158',
      type: 'image',
      usage: ['step'],
      path: '/media/recipes/christmas-ginger-cookies/steps/dry-ingredients-3158.webp',
      alt: localized(
        'Сухі інгредієнти та мелені прянощі в мисці перед замішуванням.',
        'Dry ingredients and ground spices in a bowl before mixing.',
        'Ingredientes secos y especias molidas en un bol antes de mezclarlos.',
      ),
    },
    {
      id: 'dough-before-chilling-3159',
      type: 'image',
      usage: ['step'],
      path: '/media/recipes/christmas-ginger-cookies/steps/dough-before-chilling-3159.webp',
      alt: localized(
        'Імбирне тісто, зібране в кулю перед охолодженням.',
        'Gingerbread dough gathered into a ball before chilling.',
        'Masa de galletas de jengibre en forma de bola antes de enfriarla.',
      ),
    },
    {
      id: 'cookies-in-oven-3229',
      type: 'image',
      usage: ['step'],
      path: '/media/recipes/christmas-ginger-cookies/steps/cookies-in-oven-3229.webp',
      alt: localized(
        'Імбирне печиво піднялося в духовці, поверхня фігурок округлилася.',
        'The cookies have risen in the oven and their tops are rounded.',
        'Las galletas han subido en el horno y la superficie se ha abombado.',
      ),
    },
    {
      id: 'cutting-bell-3314',
      type: 'image',
      usage: ['step'],
      path: '/media/recipes/christmas-ginger-cookies/steps/cutting-bell-3314.webp',
      alt: localized(
        'Рука вирізає ялинку металевою формочкою з розкачаного імбирного тіста.',
        'A hand presses a metal tree cutter into the rolled-out gingerbread dough.',
        'Una mano corta un abeto en la masa de jengibre estirada con un cortador metálico.',
      ),
    },
    {
      id: 'cutouts-on-tray-3319',
      type: 'image',
      usage: ['step'],
      path: '/media/recipes/christmas-ginger-cookies/steps/cutouts-on-tray-3319.webp',
      alt: localized(
        'Сирі ялинки, чоловічки, дзвіночки й сердечка розкладені на деку перед випіканням.',
        'Unbaked trees, gingerbread people, bells and hearts laid out on the baking tray.',
        'Árboles, muñecos, campanas y corazones de masa cruda en la bandeja, listos para hornear.',
      ),
    },
    {
      id: 'baking-cutouts-3320',
      type: 'image',
      usage: ['step'],
      path: '/media/recipes/christmas-ginger-cookies/steps/baking-cutouts-3320.webp',
      alt: localized(
        'Пласкі імбирні фігурки на деку в духовці на початку випікання.',
        'Flat gingerbread shapes on the tray at the start of baking.',
        'Figuras de jengibre todavía planas en la bandeja al comienzo del horneado.',
      ),
    },
    {
      id: 'baked-cookies-on-tray-3323',
      type: 'image',
      usage: ['step'],
      path: '/media/recipes/christmas-ginger-cookies/steps/baked-cookies-on-tray-3323.webp',
      alt: localized(
        'Спечені імбирні фігурки з рум’яними краями охолоджуються на деку.',
        'Baked gingerbread shapes with golden edges cooling on the tray.',
        'Galletas de jengibre con los bordes dorados enfriándose en la bandeja.',
      ),
    },
  ],
  variations: [],
  relatedRecipeIds: [],
  sources: [
    {
      id: sourceId,
      file: 'content/recipes/christmas-ginger-cookies.recipe.ts',
      locator:
        '08.12.2026 Саша підтвердила початковий запис на пів порції та 30 хвилин активної роботи для нього. 09.12.2026 вона уточнила повну порцію з одним яйцем, вихід 50 штук, товщину розкачування, заміс руками й додавання води за потреби. Саша підтвердила 40 хвилин активної роботи, випікання за 200 °C протягом 8–10 хвилин, 1–2 столові ложки води за потреби та повторне розкачування обрізків без додаткового борошна. Пекла на Schär Mix B і на домашній суміші та не помітила різниці в готовому печиві. Авторське фото IMG_3236 від 06.12.2026. Глазур на трьох передніх фігурках додано цифровим редагуванням, погодженим Сашею.',
    },
  ],
  contentGaps: [
    {
      id: 'baking',
      area: 'method',
      field: 'steps',
      question:
        'За якою ознакою визначити готовність печива наприкінці випікання?',
      publicationBlocking: false,
      sourceIds: [sourceId],
    },
  ],
} satisfies Recipe;
