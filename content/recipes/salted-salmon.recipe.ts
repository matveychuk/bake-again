import { recipeSlugs } from '../../lib/i18n/recipe-slugs.ts';
import type { LocalizedText, Recipe } from './recipe.types.ts';

const uk = (text: string): LocalizedText => ({ uk: text, en: text, es: text });
const title = uk('Малосольний лосось для млинцевих ролів');
const sources = [
  {
    id: 'author',
    file: 'content/recipes/salted-salmon.recipe.ts',
    locator: 'Авторське уточнення 12.12.2026. Сьомга, пропорції на 500 г, обробка шматочків і подача з олією.',
  },
  {
    id: 'aesan',
    file: 'https://aesan.gob.es/en/actualidad/campanyas-seguridad-alimentaria/anisakis',
    locator: 'Попереднє заморожування риби для слабкого засолу та споживання без термообробки.',
  },
  {
    id: 'fda',
    file: 'https://www.fda.gov/food/buy-store-serve-safe-food/selecting-and-serving-fresh-and-frozen-seafood-safely',
    locator: 'Холодильне зберігання, розморожування та обмеження часу при кімнатній температурі.',
  },
  {
    id: 'gravlax',
    file: 'https://www.ww.swedishfood.com/images/Starter/Gravadlax/gravadlax-2a-sheet-version.pdf',
    locator: 'Gravad lax med hovmästarsås. Обидві доби засолювання лосось проводить у холодильнику.',
  },
];
const provenance = {
  state: 'tested',
  sourceIds: ['author'],
} satisfies Recipe['baseProvenance'];

export const saltedSalmonRecipe = {
  schemaVersion: 3,
  id: 'salted-salmon',
  routeSlug: 'salted-salmon',
  versionId: 'salted-salmon-v1',
  slug: recipeSlugs['salted-salmon'],
  publicationStatus: 'published',
  translationState: { uk: 'reviewed', en: 'sourceDraft', es: 'sourceDraft' },
  translationReview: {
    date: '2026-12-12', reviewer: 'implementation', scope: 'Українська версія. Саша підтвердила спосіб засолювання, складність і активний час.',
  },
  presentation: 'concise',
  title,
  summary: uk('Шматочки сьомги обвалюють у солі з цукром і витримують у холодильнику. Для млинцевих ролів готову рибу нарізають тонкими скибочками.'),
  seo: {
    uk: {
      title: 'Малосольний лосось у домашніх умовах',
      description: 'Як засолити 500 г філе лосося сіллю й цукром. На підготовку потрібно 10 хвилин. Через дві доби в холодильнику рибу можна нарізати для млинцевих ролів.',
    },
  },
  searchMetadata: {
    datePublished: '2026-12-12',
    dateModified: '2026-12-12',
    dateModifiedVersionId: 'salted-salmon-v1',
    cookTimeMinutes: null, recipeCuisine: { uk: null, en: null, es: null },
    keywords: { uk: ['малосольний лосось', 'як засолити сьомгу'], en: [], es: [] },
  },
  categoryIds: [],
  situationIds: [],
  difficulty: 'easy',
  baseProvenance: provenance,
  timing: {
    activeMinutes: 10, totalElapsedMinutes: null, phases: [],
    planningNote: { text: uk('Заплануйте дві доби на засолювання в холодильнику.') },
  },
  yield: {
    default: {
      id: 'one-batch', label: uk('1 порція з 500 г філе'), count: { kind: 'exact', value: 1 },
      unit: 'batch', availability: 'default', provenance,
    },
    alternatives: [],
  },
  geometry: { state: 'notApplicable', default: null, alternatives: [] },
  configuration: {
    base: { geometryId: 'salted-salmon-base', yieldId: 'one-batch', batchScale: 1 },
    geometryAdjustment: null,
    quantityAdjustment: { batchScale: null, useWhatIHave: null },
    ingredientScaling: { default: { kind: 'linear' } },
  },
  equipment: [{ id: 'container', name: uk('харчовий контейнер із кришкою') }],
  flourConfiguration: null,
  beforeStart: [{
    id: 'select-salmon',
    text: uk('Виберіть філе лосося, для якого постачальник підтверджує придатність до вживання сирим і обробку проти паразитів. Заморожене філе розморозьте в холодильнику.'),
  }],
  ingredientSections: [{
    id: 'fish-and-cure', title: uk('Для засолювання'),
    lines: [
      { id: 'salmon', options: [{ ingredientId: 'salmon', name: uk('Філе лосося (сьомги)') }],
        quantity: { base: { kind: 'exact', value: 500, unit: 'g' }, shopping: { mode: 'base' } } },
      { id: 'salt', options: [{ ingredientId: 'salt', name: uk('Сіль') }],
        quantity: { base: { kind: 'exact', value: 1.5, unit: 'tbsp', display: 'fraction' }, shopping: { mode: 'base' } } },
      { id: 'sugar', options: [{ ingredientId: 'sugar', name: uk('Цукор') }],
        quantity: { base: { kind: 'exact', value: 1, unit: 'tbsp' }, shopping: { mode: 'base' } } },
      { id: 'oil', options: [{ ingredientId: 'oil', name: uk('Олія для змащування') }],
        quantity: { base: null, shopping: { mode: 'nameOnly' } } },
    ],
  }],
  steps: [
    { id: 'coat-fish', title: uk('Обваляйте лосось у солі з цукром'),
      instruction: uk('Змішайте сіль і цукор. Наріжте холодне філе шматочками, обваляйте їх у суміші з усіх боків і складіть у чистий контейнер.'),
      ingredientLineIds: ['salmon', 'salt', 'sugar'], equipmentIds: ['container'] },
    { id: 'chill-fish', title: uk('Витримайте дві доби в холодильнику'),
      instruction: uk('Накрийте контейнер і відразу поставте в холодильник за температури до 4 °C. Залиште там на дві доби.'),
      ingredientLineIds: [], equipmentIds: ['container'] },
    { id: 'finish-fish', title: uk('Злийте розсіл і змастіть рибу олією'),
      instruction: uk('Злийте розсіл. Швидко сполосніть шматочки холодною водою й промокніть паперовим рушником. Тримайте в чистому закритому контейнері в холодильнику. Перед подачею злегка змастіть олією й наріжте.'),
      ingredientLineIds: ['oil'] },
  ],
  storage: uk('Тримайте в холодильнику за температури до 4 °C.'),
  makeAhead: null, variations: [], heroMediaId: null, media: [],
  relatedRecipeHeading: uk('Що приготувати з малосольного лосося'),
  relatedRecipeIds: ['crepes-sushi'], sources,
  contentGaps: [],
  discovery: {
    cardTitle: title, category: uk('Закуска'), flourSummary: null, collectionIds: ['everyday'],
    catalogue: false, imageKind: 'author-photo', sourceTitle: title.uk, launchPriority: 'Published',
    heroCandidate: 'No', source: sources[0].locator, archiveSections: [],
    needsBeforePublishing: '',
  },
} satisfies Recipe;
