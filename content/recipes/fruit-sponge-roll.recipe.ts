import { chocolateGanacheRecipe as ganache } from './chocolate-ganache.recipe.ts';
import type { Recipe } from './recipe.types.ts';

export const fruitSpongeRollRecipe = {
  schemaVersion: 3,
  id: 'fruit-sponge-roll',
  versionId: 'fruit-sponge-roll-v2',
  publicationStatus: 'published',
  translationState: {
    uk: 'reviewed',
    en: 'reviewed',
    es: 'reviewed',
  },
  slug: {
    en: 'fruit-sponge-roll',
    es: 'fruit-sponge-roll',
    uk: 'fruit-sponge-roll',
  },
  title: {
    en: 'Gluten-free raspberry Swiss roll',
    es: 'Brazo de gitano de frambuesas sin gluten',
    uk: 'Безглютеновий бісквітний рулет з малиною',
  },
  summary: {
    en: 'I spread the sponge with a thin layer of berry jam, then add mascarpone cream and fresh raspberries. Once rolled, I cover it with dark chocolate ganache and serve it chilled.',
    es: 'Unto el bizcocho con una capa fina de mermelada y lo relleno de nata con mascarpone y frambuesas frescas. Una vez enrollado, lo cubro con ganache de chocolate negro y lo sirvo frío.',
    uk: 'Я тоненько змащую бісквіт ягідним варенням, а поверх кладу крем із маскарпоне й свіжу малину. Готовий рулет поливаю ганашем із чорного шоколаду й подаю охолодженим.',
  },
  categoryIds: [],
  situationIds: [],
  difficulty: 'easy',
  baseProvenance: {
    state: 'tested',
    sourceIds: [
      'fruit-sponge-roll-recorded-source',
      'raspberry-roll-author-bake',
      ...ganache.baseProvenance.sourceIds,
    ],
  },
  timing: {
    activeMinutes: 30,
    totalElapsedMinutes: null,
    planningNote: {
      phaseId: 'baking',
      text: {
        en: 'Allow {duration} for baking, time for the sponge to cool completely and about 2 hours in the fridge before serving.',
        es: 'Cuenta con {duration} de horno, el tiempo que tarde el bizcocho en enfriarse y unas 2 horas de nevera antes de servir.',
        uk: 'Закладіть {duration} на випікання й час, щоб бісквіт повністю охолов. Готовий рулет має постояти в холодильнику ще близько 2 годин.',
      },
    },
    phases: [
      ...ganache.timing.phases,
      {
        id: 'whipping',
        label: {
          en: 'Whipping',
          es: 'Batido',
          uk: 'Збивання',
        },
        duration: {
          kind: 'exact',
          value: 10,
          unit: 'minute',
        },
        relatedStepId: 'whip-eggs',
      },
      {
        id: 'baking',
        label: {
          en: 'Baking',
          es: 'Horneado',
          uk: 'Випікання',
        },
        duration: {
          kind: 'range',
          min: 15,
          max: 20,
          unit: 'minute',
        },
        relatedStepId: 'bake-roll',
      },
      {
        id: 'chill-filled-roll',
        relatedStepId: 'serve-chilled',
        duration: {
          kind: 'exact',
          value: 2,
          unit: 'hour',
        },
        label: {
          en: 'Chill before serving',
          es: 'Enfriar antes de servir',
          uk: 'Охолодження перед подачею',
        },
      },
    ],
  },
  yield: {
    default: {
      id: 'one-roll',
      label: {
        en: '1 roll',
        es: '1 brazo de gitano',
        uk: '1 рулет',
      },
      count: {
        kind: 'exact',
        value: 1,
      },
      unit: 'batch',
      provenance: {
        state: 'tested',
        sourceIds: ['fruit-sponge-roll-recorded-source'],
      },
      availability: 'default',
    },
    alternatives: [],
  },
  geometry: {
    state: 'known',
    default: {
      id: 'fruit-sponge-roll-base',
      label: {
        en: 'Rimmed baking tray, about 39 × 36 cm inside',
        es: 'Bandeja de horno con borde, de unos 39 × 36 cm por dentro',
        uk: 'Деко з бортиками, приблизно 39 × 36 см усередині',
      },
      shape: 'rectangular',
      kind: 'tray',
      application: 'portion-on',
      diameterCm: null,
      lengthCm: 39,
      widthCm: 36,
      layerCount: null,
      material: null,
      availability: 'default',
      provenance: {
        state: 'tested',
        sourceIds: ['fruit-sponge-roll-recorded-source', 'raspberry-roll-author-bake'],
      },
    },
    alternatives: [],
  },
  configuration: {
    base: {
      geometryId: 'fruit-sponge-roll-base',
      yieldId: 'one-roll',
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
      id: 'mixer',
      name: { en: 'mixer with whisk attachment', es: 'batidora de varillas', uk: 'міксер із вінчиком' },
    },
    {
      id: 'spatula',
      name: { en: 'spatula', es: 'espátula', uk: 'лопатка' },
    },
    {
      id: 'parchment',
      name: {
        en: 'baking parchment',
        es: 'papel de horno',
        uk: 'пергамент',
      },
    },
  ],
  flourConfiguration: {
    commercialMixLineId: 'flour',
    additionalStarchLineIds: [],
    provenance: {
      state: 'tested',
      sourceIds: ['fruit-sponge-roll-recorded-source'],
    },
    testedAlternativeMixes: [],
    knownUnsupportedMixes: [],
    basis: 'commercialMix',
  },
  beforeStart: [
    {
      id: 'before-0',
      text: {
        en: 'Roll the sponge while it is still warm. Wrap it in the baking parchment and let it cool completely before filling.',
        es: 'Enrolla el bizcocho aún caliente. Envuélvelo en el papel de horno y deja que se enfríe del todo antes de rellenarlo.',
        uk: 'Згортайте бісквіт, поки він теплий. Загорніть його в пергамент і дайте повністю охолонути, перш ніж додавати начинку.',
      },
    },
    {
      id: 'before-1',
      text: {
        en: 'Have thick raspberry or blueberry jam and fresh raspberries ready. For the mascarpone filling, I whip the cold cream first. Once it thickens, I add the sugar and whip to soft peaks, then mix in the cold mascarpone on low speed.',
        es: 'Ten a mano mermelada espesa de frambuesa o de arándanos y frambuesas frescas. Para el relleno de mascarpone, empiezo batiendo la nata fría sola. Cuando espesa, añado el azúcar y bato hasta que se forman picos suaves. Por último, incorporo el mascarpone frío a velocidad baja.',
        uk: 'Підготуйте густе малинове або чорничне варення та свіжу малину. Для крему я спочатку збиваю самі холодні вершки. Коли загуснуть, додаю цукор і збиваю до м’яких піків. Наприкінці вмішую холодний маскарпоне на низькій швидкості.',
      },
    },
  ],
  ingredientSections: [
    {
      id: 'sponge',
      title: {
        en: 'Sponge',
        es: 'Bizcocho',
        uk: 'Бісквіт',
      },
      lines: [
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
              value: 5,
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
          id: 'sugar-sponge',
          options: [
            {
              ingredientId: 'sugar-sponge',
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
              value: 100,
              unit: 'g',
            },
            equivalent: {
              kind: 'exact',
              value: 5,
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
          id: 'oil',
          options: [
            {
              ingredientId: 'oil',
              name: {
                en: 'Neutral-flavoured oil',
                es: 'Aceite de sabor suave',
                uk: 'Олія нейтрального смаку',
              },
            },
          ],
          quantity: {
            base: {
              kind: 'exact',
              value: 35,
              unit: 'ml',
            },
            shopping: {
              mode: 'base',
            },
          },
        },
        {
          id: 'water',
          options: [
            {
              ingredientId: 'water',
              name: {
                en: 'Water',
                es: 'Agua',
                uk: 'Вода',
              },
            },
          ],
          quantity: {
            base: {
              kind: 'exact',
              value: 35,
              unit: 'ml',
            },
            shopping: {
              mode: 'base',
              defaultSelected: false,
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
                es: 'Mezcla de harinas Schär Mix B Bread',
                uk: 'Безглютенова суміш Schär Mix B Bread',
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
          id: 'parchment-fat',
          options: [{ ingredientId: 'parchment-fat', name: { uk: 'Олія або вершкове масло для пергаменту', en: 'Oil or butter for greasing the parchment', es: 'Aceite o mantequilla para engrasar el papel' } }],
          quantity: { base: null, shopping: { mode: 'nameOnly' } },
        },
      ],
    },
    {
      id: 'filling',
      includeSelectedCream: true,
      title: {
        en: 'Cream and filling',
        es: 'Crema y relleno',
        uk: 'Крем і начинка',
      },
      lines: [
        {
          id: 'jam',
          options: [
            {
              ingredientId: 'jam',
              name: {
                en: 'Thick berry jam',
                es: 'Mermelada espesa de frutos rojos',
                uk: 'Густе ягідне варення',
              },
            },
          ],
          quantity: {
            base: null,
            shopping: {
              mode: 'nameOnly',
            },
          },
          qualifier: {
            en: 'Blueberry or raspberry jam works well.',
            es: 'Queda bien con mermelada de arándanos o frambuesa.',
            uk: 'Добре підходить чорничне або малинове.',
          },
        },
        {
          id: 'fresh-fruit',
          options: [
            {
              ingredientId: 'fresh-fruit',
              name: {
                en: 'Fresh raspberries',
                es: 'Frambuesas frescas',
                uk: 'Свіжа малина',
              },
            },
          ],
          quantity: {
            base: null,
            shopping: {
              mode: 'nameOnly',
            },
          },
          qualifier: {
            en: 'For the filling and decoration. Wash the berries and pat them dry.',
            es: 'Para el relleno y para decorar. Lava las frambuesas y sécalas con cuidado.',
            uk: 'Для начинки й оздоблення. Вимийте й обсушіть ягоди.',
          },
        },
      ],
    },
    ...ganache.ingredientSections,
  ],
  steps: [
    {
      id: 'whip-eggs',
      title: {
        en: 'Whip the eggs with the sugar',
        es: 'Bate los huevos con el azúcar',
        uk: 'Збийте яйця з цукром',
      },
      instruction: {
        en: 'Whip the eggs with the sugar and salt for about 10 minutes.',
        es: 'Bate los huevos con el azúcar y la sal durante unos 10 minutos.',
        uk: 'Збивайте яйця з цукром і сіллю приблизно 10 хвилин.',
      },
      mediaIds: ['eggs-and-sugar', 'whipped-eggs'],
      equipmentIds: ['mixer'],
      ingredientLineIds: ['eggs', 'sugar-sponge', 'salt'],
      guidance: [
        {
          id: 'whip-eggs-checkpoint',
          kind: 'checkpoint',
          text: {
            en: 'The eggs should at least triple in volume. Lift the whisk. The pale, thick mixture falls in a broad ribbon that leaves a trail on the surface for a few seconds.',
            es: 'La mezcla debe alcanzar al menos el triple de su volumen inicial. Al levantar las varillas, la mezcla, clara y espesa, cae en forma de cinta ancha y deja una marca visible durante unos segundos.',
            uk: 'Маса посвітлішає, загусне й збільшиться в об’ємі щонайменше втричі. Коли піднімете вінчик, вона спадатиме широкою стрічкою. Слід від неї ще кілька секунд буде видно на поверхні.',
          },
        },
      ],
      displayMeta: {
        en: 'About 10 min',
        es: 'Unos 10 min',
        uk: 'Приблизно 10 хв',
      },
      cook: {
        ingredients: [
          {
            ingredientId: 'eggs',
          },
          {
            ingredientId: 'sugar-sponge',
          },
          {
            ingredientId: 'salt',
          },
        ],
      },
      durationPhaseId: 'whipping',
    },
    {
      id: 'fold-batter',
      title: {
        en: 'Fold in the oil, water and flour',
        es: 'Incorpora el aceite, el agua y la harina',
        uk: 'Вмішайте олію, воду й борошно',
      },
      instruction: {
        en: 'Gently fold in the oil, then the water. Add the flour blend a little at a time, folding with a spatula until the batter is smooth.',
        es: 'Incorpora primero el aceite y luego el agua con movimientos envolventes. Añade la mezcla de harinas poco a poco y sigue mezclando con una espátula hasta que la masa quede homogénea.',
        uk: 'Обережно вмішайте спочатку олію, потім воду. Потроху додавайте борошняну суміш і перемішуйте лопаткою, доки тісто не стане однорідним.',
      },
      mediaIds: ['mixing-batter', 'finished-batter'],
      equipmentIds: ['spatula'],
      ingredientLineIds: ['oil', 'water', 'flour'],
      guidance: [],
      cook: {
        ingredients: [
          {
            ingredientId: 'oil',
          },
          {
            ingredientId: 'water',
          },
          {
            ingredientId: 'flour',
          },
        ],
      },
    },
    {
      id: 'bake-roll',
      title: {
        en: 'Bake the sponge',
        es: 'Hornea el bizcocho',
        uk: 'Спечіть бісквіт',
      },
      instruction: {
        en: 'Preheat the oven to 180–200°C. I use the rimmed tray that slides into the oven’s side rails. Mine measures about 39 × 36 cm inside. Line the tray with parchment, then lightly oil or butter the paper so the sponge will release easily. Spread the batter in a thin, even layer and bake for 15–20 minutes.',
        es: 'Precalienta el horno a 180–200 °C. Uso la bandeja con borde que encaja en las guías laterales del horno. La mía mide unos 39 × 36 cm por dentro. Fórrala con papel de horno y engrasa el papel con un poco de aceite o mantequilla para que el bizcocho se despegue bien. Extiende la masa en una capa fina y uniforme y hornea de 15 a 20 minutos.',
        uk: 'Розігрійте духовку до 180–200 °C. Я печу на деку з бортиками, яке стає на бічні напрямні духовки. Моє має приблизно 39 × 36 см усередині. Застеліть деко пергаментом. Збризніть папір олією або змастіть вершковим маслом, щоб бісквіт легко відділився. Розподіліть тісто тонким рівним шаром і випікайте 15–20 хвилин.',
      },
      mediaIds: ['lined-tray', 'batter-on-tray', 'baked-sponge'],
      ingredientLineIds: ['parchment-fat'],
      guidance: [
        {
          id: 'bake-roll-checkpoint',
          kind: 'checkpoint',
          text: {
            en: 'The sponge is lightly golden, springs back when touched and remains flexible enough to roll.',
            es: 'El bizcocho está ligeramente dorado, recupera la forma al tocarlo y sigue flexible para enrollarlo.',
            uk: 'Готовий бісквіт злегка золотистий. Він пружинить від легкого дотику й залишається гнучким.',
          },
        },
      ],
      displayMeta: {
        en: '180–200°C · 15–20 min',
        es: '180–200°C · 15–20 min',
        uk: '180–200°C · 15–20 хв',
      },
      equipmentIds: ['parchment'],
      durationPhaseId: 'baking',
      temperature: {
        range: {
          min: 180,
          max: 200,
        },
        unit: 'C',
        ovenMode: null,
      },
    },
    {
      id: 'roll-and-cool',
      title: {
        en: 'Roll the warm sponge',
        es: 'Enrolla el bizcocho aún caliente',
        uk: 'Згорніть теплий бісквіт',
      },
      instruction: {
        en: 'As soon as the sponge comes out of the oven, roll it up loosely, gently peeling away the parchment as you go. Wrap the roll in the same paper and leave it to cool completely.',
        es: 'Nada más sacar el bizcocho del horno, enróllalo sin apretar y ve despegando el papel con cuidado a medida que avanzas. Envuelve el rollo en ese mismo papel y deja que se enfríe del todo.',
        uk: 'Щойно дістанете бісквіт із духовки, почніть нещільно згортати його в рулет, обережно відділяючи пергамент. Загорніть рулет у той самий папір і дайте повністю охолонути.',
      },
      mediaIds: ['release-sponge', 'roll-warm-sponge', 'wrap-to-cool'],
      ingredientLineIds: [],
      guidance: [],
      equipmentIds: ['parchment'],
    },
    {
      id: 'spread-jam',
      title: {
        en: 'Unroll and spread the jam',
        es: 'Desenrolla el bizcocho y úntalo con mermelada',
        uk: 'Розгорніть і намастіть варенням',
      },
      instruction: {
        en: 'Once the sponge is completely cool, gently unroll it and spread it with a thin layer of thick berry jam.',
        es: 'Cuando el bizcocho esté completamente frío, desenróllalo con cuidado y úntalo con una capa fina de mermelada espesa.',
        uk: 'Обережно розгорніть охолоджений бісквіт і намастіть тонким шаром густого ягідного варення.',
      },
      ingredientLineIds: ['jam'],
      guidance: [
        {
          id: 'spread-jam-tip',
          kind: 'practicalTip',
          text: {
            en: 'Let the curled edge keep its shape. Pressing it flat can crack the sponge.',
            es: 'Deja el extremo curvado tal como está. Si lo fuerzas para aplanarlo, el bizcocho puede agrietarse.',
            uk: 'Залиште загнутий край як є. Якщо його розпрямляти, бісквіт може тріснути.',
          },
        },
      ],
      cook: {
        requiresCream: true,
        ingredients: [
          {
            ingredientId: 'jam',
          },
        ],
      },
      mediaIds: ['unrolled-sponge', 'fruit-roll-raspberry-jam'],
      equipmentIds: ['parchment'],
    },
    {
      id: 'spread-cream',
      title: {
        en: 'Spread the cream',
        es: 'Extiende la crema',
        uk: 'Нанесіть крем',
      },
      instruction: {
        en: 'Spread the cream over the jam, leaving a strip about 2 cm wide clear of cream along the edge opposite the curl. Arrange the raspberries over the cream.',
        es: 'Extiende la crema sobre la mermelada. En el extremo opuesto al borde curvado, deja una franja de unos 2 cm sin crema. Reparte las frambuesas por encima.',
        uk: 'Розподіліть крем поверх варення. З протилежного від загину краю залиште смужку приблизно 2 см без крему. Розкладіть малину по крему.',
      },
      ingredientLineIds: ['fresh-fruit'],
      guidance: [
        {
          id: 'spread-cream-tip',
          kind: 'practicalTip',
          text: {
            en: 'The clear border gives the cream room to spread as you roll, so it does not squeeze out at the seam.',
            es: 'El borde libre deja espacio para que la crema se desplace al enrollar sin salir por la unión.',
            uk: 'Вільний край залишає місце для крему, щоб він не витискався через шов під час згортання.',
          },
        },
      ],
      cook: {
        requiresCream: true,
        ingredients: [
          {
            ingredientId: 'fresh-fruit',
          },
        ],
      },
      mediaIds: ['fruit-roll-cream-layer', 'fruit-roll-raspberries'],
    },
    {
      id: 'fill',
      title: {
        en: 'Reroll the sponge',
        es: 'Vuelve a enrollar el bizcocho',
        uk: 'Згорніть рулет із начинкою',
      },
      instruction: {
        en: 'Roll the sponge back up, starting at the curled edge. Set it down with the seam low on one side, close to the base.',
        es: 'Vuelve a enrollar el bizcocho empezando por el borde curvado. Colócalo de modo que la unión quede en un lateral, cerca de la base.',
        uk: 'Згорніть бісквіт від загнутого краю. Покладіть рулет так, щоб шов був збоку, ближче до нижнього краю.',
      },
      ingredientLineIds: [],
      guidance: [],
      cook: { requiresCream: true },
      mediaIds: ['fruit-roll-filled'],
      equipmentIds: ['parchment'],
    },
    ...ganache.steps.map((step) => ({
      ...step,
      cook: { requiresCream: true },
    })),
    {
      id: 'coat-with-ganache',
      title: {
        uk: 'Покрийте рулет ганашем',
        en: 'Coat the roll with ganache',
        es: 'Cubre el rollo con ganache',
      },
      instruction: {
        uk: 'Полийте рулет ганашем і розподіліть його ложкою. За бажанням прикрасьте свіжою малиною.',
        en: 'Pour the ganache over the roll and spread it with a spoon. Decorate with fresh raspberries if you like.',
        es: 'Vierte la ganache sobre el brazo de gitano y repártela con una cuchara. Si quieres, decora con frambuesas frescas.',
      },
      ingredientLineIds: ['fresh-fruit'],
      guidance: [],
      cook: { requiresCream: true },
      mediaIds: ['fruit-roll-glaze'],
    },
    {
      id: 'serve-chilled',
      title: {
        uk: 'Подавайте охолодженим',
        en: 'Serve chilled',
        es: 'Sirve frío',
      },
      instruction: {
        uk: 'Поставте рулет у холодильник приблизно на 2 години, щоб крем і начинка схопилися. Наріжте охолоджений рулет скибками й подавайте.',
        en: 'Refrigerate the roll for about 2 hours so the cream and filling can set. Slice and serve chilled.',
        es: 'Deja el brazo de gitano unas 2 horas en la nevera para que se asienten la crema y el relleno. Córtalo en rodajas y sírvelo frío.',
      },
      ingredientLineIds: [],
      guidance: [],
      cook: { requiresCream: true },
      durationPhaseId: 'chill-filled-roll',
      mediaIds: ['fruit-roll-slice'],
    },
  ],
  storage: null,
  makeAhead: null,
  creamOptions: {
    recipeIds: ['mascarpone-whipped-cream', 'vanilla-buttercream'],
    recommendedRecipeId: 'mascarpone-whipped-cream',
  },
  variations: [],
  heroMediaId: 'fruit-sponge-roll-hero',
  media: [
    ...ganache.media,
    {
      id: 'fruit-sponge-roll-hero',
      type: 'image',
      usage: ['hero'],
      fit: 'contain',
      path: '/images/recipes/fruit-sponge-roll-ganache-2942.webp',
      alt: {
        uk: 'Бісквітний рулет під шоколадним ганашем зі свіжою малиною зверху та спіраллю крему на зрізі',
        en: 'Sponge roll covered in chocolate ganache, with fresh raspberries on top and a cream spiral at the cut end',
        es: 'Brazo de gitano cubierto de ganache, con frambuesas encima y una espiral de crema a la vista en el corte',
      },
    },
    {
      id: 'eggs-and-sugar',
      type: 'image',
      usage: ['step'],
      fit: 'cover',
      path: '/media/recipes/fruit-sponge-roll/author-2026-11-27/eggs-and-sugar-2907.webp',
      alt: {
        uk: 'Яйця й цукор у чаші міксера перед збиванням',
        en: 'Eggs and sugar in the mixer bowl before whipping',
        es: 'Huevos y azúcar en el bol antes de batir',
      },
    },
    {
      id: 'whipped-eggs',
      type: 'image',
      usage: ['step'],
      fit: 'cover',
      path: '/media/recipes/fruit-sponge-roll/author-2026-11-27/whipped-eggs-2908.webp',
      alt: {
        uk: 'Світла густа яєчна маса на піднятій лопатці над чашею',
        en: 'Thick pale egg foam on a spatula lifted above the bowl',
        es: 'Espuma de huevo espesa y clara en una espátula levantada sobre el bol',
      },
    },
    {
      id: 'finished-batter',
      type: 'image',
      usage: ['step'],
      fit: 'cover',
      path: '/media/recipes/fruit-sponge-roll/author-2026-11-27/finished-batter-2913.webp',
      alt: {
        uk: 'Вимішане бісквітне тісто в чаші, однорідне, з дрібними бульбашками на поверхні',
        en: 'Mixed sponge batter in the bowl, smooth with small bubbles on the surface',
        es: 'Masa de bizcocho ya mezclada en el bol, homogénea y con pequeñas burbujas en la superficie',
      },
    },
    {
      id: 'mixing-batter',
      type: 'image',
      usage: ['step'],
      fit: 'cover',
      path: '/media/recipes/fruit-sponge-roll/author-2026-11-27/mixing-batter-2911.webp',
      alt: {
        uk: 'Борошно на поверхні тіста й лопатка для обережного вимішування',
        en: 'Flour on the batter with a spatula for gentle mixing',
        es: 'Harina sobre la masa y una espátula para incorporarla con suavidad',
      },
    },
    {
      id: 'lined-tray',
      type: 'image',
      usage: ['step'],
      fit: 'cover',
      path: '/media/recipes/fruit-sponge-roll/author-2026-11-27/lined-tray-2913.webp',
      alt: {
        uk: 'Деко з бортиками, застелене пергаментом',
        en: 'Rimmed baking tray lined with parchment',
        es: 'Bandeja con borde forrada con papel de horno',
      },
    },
    {
      id: 'batter-on-tray',
      type: 'image',
      usage: ['step'],
      fit: 'cover',
      path: '/media/recipes/fruit-sponge-roll/author-2026-11-27/batter-on-tray-2914.webp',
      alt: {
        uk: 'Бісквітне тісто рівномірним шаром на деку',
        en: 'An even layer of sponge batter on the baking tray',
        es: 'Masa de bizcocho extendida en una capa uniforme en la bandeja',
      },
    },
    {
      id: 'baked-sponge',
      type: 'image',
      usage: ['step'],
      fit: 'cover',
      path: '/media/recipes/fruit-sponge-roll/author-2026-11-27/baked-sponge-2915.webp',
      alt: {
        uk: 'Рівномірно золотистий бісквіт на деку після випікання',
        en: 'An evenly golden sheet of sponge on the baking tray',
        es: 'Plancha de bizcocho dorada por igual en la bandeja de horno',
      },
    },
    {
      id: 'release-sponge',
      type: 'image',
      usage: ['step'],
      fit: 'cover',
      path: '/media/recipes/fruit-sponge-roll/author-2026-11-27/release-sponge-2918.webp',
      alt: {
        uk: 'Пергамент відходить від бісквіта під час згортання',
        en: 'Parchment peeling away as the sponge is rolled',
        es: 'El papel se desprende del bizcocho al enrollarlo',
      },
    },
    {
      id: 'roll-warm-sponge',
      type: 'image',
      usage: ['step'],
      fit: 'cover',
      path: '/media/recipes/fruit-sponge-roll/author-2026-11-27/roll-warm-sponge-2920.webp',
      alt: {
        uk: 'Теплий бісквіт згортається, пергамент залишається під ним',
        en: 'Warm sponge curling into a roll with the parchment underneath',
        es: 'El bizcocho caliente se enrolla con el papel por debajo',
      },
    },
    {
      id: 'wrap-to-cool',
      type: 'image',
      usage: ['step'],
      fit: 'cover',
      path: '/media/recipes/fruit-sponge-roll/author-2026-11-27/wrap-to-cool-2916.webp',
      alt: {
        uk: 'Рулет у пергаменті на деку для охолодження',
        en: 'The rolled sponge wrapped in parchment on the tray to cool',
        es: 'Bizcocho enrollado y envuelto en papel sobre la bandeja para enfriarse',
      },
    },
    {
      id: 'unrolled-sponge', type: 'image', usage: ['step'], fit: 'cover',
      path: '/media/recipes/fruit-sponge-roll/author-2026-11-27/unrolled-sponge-2934.webp',
      alt: { uk: 'Розгорнутий бісквіт із загнутим краєм перед нанесенням варення', en: 'Unrolled sponge with one curled edge before spreading jam', es: 'Bizcocho desenrollado con un borde curvado antes de untar la mermelada' },
    },
    {
      id: 'fruit-roll-raspberry-jam',
      type: 'image',
      path: '/media/recipes/fruit-sponge-roll/author-2026-11-27/raspberry-jam-2929.webp',
      usage: ['step'],
      fit: 'cover',
      alt: {
        en: 'A thin layer of red berry jam spread over the sponge',
        es: 'Plancha de bizcocho untada con una capa fina de mermelada roja',
        uk: 'Тонкий шар ягідного варення на розгорнутому бісквіті',
      },
    },
    {
      id: 'fruit-roll-cream-layer',
      type: 'image',
      path: '/media/recipes/fruit-sponge-roll/author-2026-11-27/cream-layer-2930.webp',
      usage: ['step'],
      fit: 'cover',
      alt: {
        en: 'Cream spread over the jam, with a strip of jam visible at the edge',
        es: 'Crema extendida sobre la mermelada, con una franja de mermelada visible en el borde',
        uk: 'Крем поверх варення, вздовж краю бісквіта видно смужку варення',
      },
    },
    {
      id: 'fruit-roll-raspberries',
      type: 'image',
      path: '/media/recipes/fruit-sponge-roll/author-2026-11-27/raspberries-on-cream-2931.webp',
      usage: ['step'],
      fit: 'cover',
      alt: {
        en: 'Fresh raspberries spaced across the cream before rolling',
        es: 'Frambuesas repartidas sobre la crema antes de enrollar el bizcocho',
        uk: 'Свіжа малина на шарі крему перед згортанням',
      },
    },
    {
      id: 'fruit-roll-filled',
      type: 'image',
      path: '/media/recipes/fruit-sponge-roll/author-2026-11-27/filled-roll-2935.webp',
      usage: ['step'],
      fit: 'cover',
      alt: {
        en: 'End of the filled sponge roll with cream and raspberries visible between the layers',
        es: 'Extremo del bizcocho enrollado con crema y frambuesas entre las capas',
        uk: 'Згорнутий бісквіт до глазурування, між витками видно крем і малину',
      },
    },
    {
      id: 'fruit-roll-glaze',
      type: 'image',
      path: '/media/recipes/fruit-sponge-roll/author-2026-11-27/spreading-glaze-2939.webp',
      usage: ['step'],
      fit: 'cover',
      alt: {
        en: 'Glossy chocolate ganache running down the sides of the filled roll',
        es: 'La ganache de chocolate brillante cae por los lados del bizcocho relleno',
        uk: 'Блискучий шоколадний ганаш стікає по боках рулету з начинкою',
      },
    },
    {
      id: 'fruit-roll-slice',
      type: 'image',
      path: '/media/recipes/fruit-sponge-roll/author-2026-11-27/chilled-slice-2947.webp',
      usage: ['step'],
      fit: 'cover',
      alt: {
        en: 'A chilled slice of sponge roll on a plate with cream and raspberries visible in the spiral',
        es: 'Rodaja fría de brazo de gitano en un plato, con crema y frambuesas a la vista',
        uk: 'Скибка охолодженого рулету на тарілці, на зрізі видно крем і малину',
      },
    },
  ],
  relatedRecipeIds: [ganache.id],
  sources: [
    ...ganache.sources,
    {
      id: 'raspberry-roll-author-bake',
      file: 'media/recipes/rulet_z_malunoyu/originals',
      locator:
        'Author bake, 2026-11-27 · raspberry filling and chocolate glaze · IMG_2922–2949. Sasha measured the photographed oven tray at about 39 × 36 cm inside.',
    },
    {
      id: 'fruit-sponge-roll-recorded-source',
      file: 'docs/reference/recipe-inventory.xlsx',
      locator: 'Recipe Archive · Бісквітний рулет з фруктами',
    },
  ],
  contentGaps: [],
  presentation: 'concise',
  evidenceExplanation: {
    en: 'This sponge-roll base was baked successfully.',
    es: 'Esta base de brazo de gitano se horneó con éxito.',
    uk: 'Цю основу бісквітного рулету успішно випікали.',
  },
  searchMetadata: {
    datePublished: null,
    dateModified: '2026-11-28',
    dateModifiedVersionId: 'fruit-sponge-roll-v2',
    cookTimeMinutes: null,
    recipeCuisine: {
      uk: null,
      en: null,
      es: null,
    },
    keywords: {
      uk: ['бісквітний рулет з малиною', 'малиновий рулет без глютену'],
      en: ['raspberry Swiss roll', 'gluten-free raspberry cake roll'],
      es: ['brazo de gitano de frambuesas', 'bizcocho enrollado sin gluten'],
    },
  },
  discovery: {
    cardTitle: {
      en: 'Raspberry Swiss roll',
      es: 'Brazo de gitano de frambuesas',
      uk: 'Малиновий рулет',
    },
    category: {
      en: 'Rolled sponge / dessert',
      es: 'Bizcocho enrollado / postre',
      uk: 'Бісквітний рулет / десерт',
    },
    flourSummary: {
      en: 'Schär Mix B Bread',
      es: 'Schär Mix B Bread',
      uk: 'Schär Mix B Bread',
    },
    collectionIds: ['celebration'],
    catalogue: true,
    imageKind: 'author-photo',
    sourceTitle: 'Бісквітний рулет з фруктами',
    launchPriority: 'Medium–High',
    heroCandidate: 'Yes',
    source:
      'Full recipe and author-supplied example photo archived in the workbook',
    archiveSections: [
      {
        title: 'Ingredients · original notes',
        content:
          'Бісквіт:\n5 яєць\n100 г цукру\nТрохи солі\n35 мл олії\n35 мл води\n120 г борошна\n\nКрем:\n250 мл вершків\n80 г цукру\n250 г маскарпоне\n\nНачинка і декор:\nЧорничне варення\nПолуниця\nМ’ята\nМигдальні горішки',
      },
      {
        title: 'Method · original notes',
        content:
          'Яйця, цукор і сіль збити до густої світлої піни — приблизно 10 хв. Додати олію, воду і поступово борошно, обережно перемішуючи.\n\nВилити на пергамент. Випікати 15–20 хв при 180–200°C. Згорнути й охолодити. Намастити чорничним варенням і кремом. Для крему збити вершки з цукром, додати маскарпоне. Прикрасити полуницею, м’ятою та мигдалем.',
      },
    ],
    needsBeforePublishing: '',
  },
  translationReview: {
    date: '2026-11-28',
    reviewer: 'implementation',
    scope:
      'Localized names, ingredients and sponge technique checked against the current Ukrainian recipe and the photographed raspberry roll.',
  },
  seo: {
    uk: {
      title: 'Малиновий рулет без глютену з кремом із маскарпоне',
      description:
        'Бісквіт на Schär Mix B зі свіжою малиною, кремом із маскарпоне й шоколадним ганашем. На покрокових фото видно, як згорнути теплий бісквіт і розподілити начинку.',
    },
    en: {
      title: 'Gluten-free raspberry Swiss roll with mascarpone cream',
      description:
        'Roll a gluten-free sponge around berry jam, mascarpone cream and fresh raspberries, then finish with dark chocolate ganache. Step-by-step photos show how.',
    },
    es: {
      title: 'Brazo de gitano de frambuesas sin gluten con mascarpone',
      description:
        'Bizcocho sin gluten relleno de mermelada, nata con mascarpone y frambuesas frescas, cubierto con ganache de chocolate negro. Fotos paso a paso para enrollarlo.',
    },
  },
  routeSlug: 'fruit-sponge-roll',
} satisfies Recipe;
