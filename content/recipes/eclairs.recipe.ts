import { condensedMilkCreamRecipe } from './condensed-milk-cream.recipe.ts';
import type { Recipe } from './recipe.types.ts';

export const eclairsRecipe = {
  schemaVersion: 3,
  id: 'eclairs',
  versionId: 'eclairs-v2',
  publicationStatus: 'published',
  translationState: {
    uk: 'reviewed',
    en: 'reviewed',
    es: 'reviewed',
  },
  slug: {
    en: 'eclairs',
    es: 'eclairs',
    uk: 'eclairs',
  },
  title: {
    en: 'Gluten-free profiteroles',
    es: 'Profiteroles sin gluten',
    uk: 'Безглютенові профітролі',
  },
  summary: {
    en: 'These gluten-free choux buns have a thin golden crust and a hollow centre. I filled the batch in the photos with condensed milk buttercream.',
    es: 'Estos profiteroles tienen una corteza fina y dorada y quedan huecos por dentro. Los de las fotos los rellené con crema de mantequilla y leche condensada.',
    uk: 'У цих профітролів тонка золотиста скоринка й порожниста серединка. Партію на фото я наповнила масляним кремом зі згущеним молоком.',
  },
  categoryIds: [],
  situationIds: [],
  difficulty: 'medium',
  baseProvenance: {
    state: 'tested',
    sourceIds: ['eclairs-recorded-source', 'eclairs-author-bake'],
  },
  timing: {
    activeMinutes: 30,
    totalElapsedMinutes: 60,
    planningNote: null,
    phases: [
      {
        id: 'hot-bake',
        label: {
          en: 'Initial bake at 200°C',
          es: 'Horneado inicial a 200°C',
          uk: 'Початкове випікання за 200°C',
        },
        duration: {
          kind: 'exact',
          value: 10,
          unit: 'minute',
        },
        relatedStepId: 'bake',
      },
      {
        id: 'lower-bake',
        label: {
          en: 'Bake at 180°C',
          es: 'Horneado a 180°C',
          uk: 'Випікання за 180°C',
        },
        duration: {
          kind: 'exact',
          value: 15,
          unit: 'minute',
        },
        relatedStepId: 'bake',
      },
    ],
  },
  yield: {
    default: {
      id: 'twenty-profiteroles',
      label: {
        en: 'About 20 profiteroles',
        es: 'Unos 20 profiteroles',
        uk: 'Близько 20 профітролів',
      },
      count: {
        kind: 'exact',
        value: 20,
      },
      unit: 'batch',
      provenance: {
        state: 'tested',
        sourceIds: ['eclairs-recorded-source'],
      },
      availability: 'default',
    },
    alternatives: [],
  },
  geometry: {
    state: 'known',
    default: {
      id: 'walnut-size-profiteroles',
      label: {
        en: 'Walnut-size profiteroles',
        es: 'Profiteroles del tamaño de una nuez',
        uk: 'Профітролі розміром із волоський горіх',
      },
      kind: 'tray',
      application: 'portion-on',
      shape: 'other',
      diameterCm: null,
      layerCount: null,
      material: null,
      provenance: {
        state: 'tested',
        sourceIds: ['eclairs-recorded-source'],
      },
      availability: 'default',
    },
    alternatives: [],
  },
  configuration: {
    base: {
      geometryId: 'walnut-size-profiteroles',
      yieldId: 'twenty-profiteroles',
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
      id: 'bowl',
      name: {
        en: 'bowl',
        es: 'bol',
        uk: 'миска',
      },
    },
    {
      id: 'spatula',
      name: {
        en: 'spatula',
        es: 'espátula',
        uk: 'лопатка',
      },
    },
    {
      id: 'saucepan',
      name: {
        en: 'saucepan',
        es: 'cazo',
        uk: 'каструля',
      },
    },
    {
      id: 'piping-bag',
      name: {
        en: 'piping bag',
        es: 'manga pastelera',
        uk: 'кондитерський мішок',
      },
    },
    {
      id: 'teaspoon',
      name: { uk: 'чайна ложка', en: 'teaspoon', es: 'cucharita' },
    },
    {
      id: 'whisk',
      name: {
        en: 'whisk',
        es: 'varillas',
        uk: 'вінчик',
      },
    },
  ],
  flourConfiguration: {
    commercialMixLineId: 'flour',
    additionalStarchLineIds: [],
    provenance: {
      state: 'tested',
      sourceIds: ['eclairs-recorded-source'],
    },
    testedAlternativeMixes: [],
    knownUnsupportedMixes: [],
    basis: 'commercialMix',
  },
  beforeStart: [
    {
      id: 'before-0',
      text: {
        en: 'Line a baking tray with parchment. Preheat the oven to 200°C so the piped dough can go straight in.',
        es: 'Forra una bandeja con papel de horno. Precalienta el horno a 200 °C para poder meter la masa en cuanto la formes.',
        uk: 'Застеліть деко пергаментом. Розігрійте духовку до 200 °C, щоб відсаджене тісто можна було одразу поставити випікатися.',
      },
    },
  ],
  ingredientSections: [
    {
      id: 'choux',
      title: {
        en: 'Choux pastry',
        es: 'Masa choux',
        uk: 'Заварне тісто',
      },
      lines: [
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
              value: 110,
              unit: 'g',
            },
            equivalent: {
              kind: 'exact',
              value: 5.5,
              unit: 'tbsp',
            },
            shopping: {
              mode: 'base',
            },
          },
        },
        {
          id: 'powdered-sugar',
          options: [
            {
              ingredientId: 'powdered-sugar',
              name: {
                en: 'Icing sugar',
                es: 'Azúcar glas',
                uk: 'Цукрова пудра',
              },
            },
          ],
          quantity: {
            base: { kind: 'exact', value: 1, unit: 'tsp' },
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
              value: 130,
              unit: 'ml',
            },
            shopping: {
              mode: 'base',
              defaultSelected: false,
            },
          },
        },
        {
          id: 'butter',
          options: [
            {
              ingredientId: 'butter',
              name: {
                en: 'Butter',
                es: 'Mantequilla',
                uk: 'Вершкове масло',
              },
            },
          ],
          quantity: {
            base: {
              kind: 'exact',
              value: 70,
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
                en: 'Small eggs',
                es: 'Huevos pequeños',
                uk: 'Маленькі яйця',
              },
            },
          ],
          quantity: {
            base: {
              kind: 'exact',
              value: 4,
              unit: 'piece',
            },
            shopping: {
              mode: 'base',
              increment: 1,
              rounding: 'up',
            },
          },
        },
      ],
    },
    condensedMilkCreamRecipe.ingredientSections[0],
  ],
  steps: [
    {
      id: 'mix-dry',
      title: {
        en: 'Mix the dry ingredients',
        es: 'Mezcla los ingredientes secos',
        uk: 'Змішайте сухі інгредієнти',
      },
      instruction: {
        en: 'Mix the Schär Mix B Bread flour, icing sugar and salt in a small bowl.',
        es: 'Mezcla en un bol pequeño la harina Schär Mix B Bread, el azúcar glas y la sal.',
        uk: 'У невеликій мисці змішайте борошняну суміш Schär Mix B Bread, цукрову пудру й сіль.',
      },
      ingredientLineIds: ['flour', 'powdered-sugar', 'salt'],
      guidance: [],
      cook: {
        ingredients: [
          {
            ingredientId: 'flour',
          },
          {
            ingredientId: 'powdered-sugar',
          },
          {
            ingredientId: 'salt',
          },
        ],
      },
      equipmentIds: ['bowl'],
      mediaIds: ['eclairs-dry-mix-2418'],
    },
    {
      id: 'heat-liquid',
      title: {
        en: 'Melt the butter in the water',
        es: 'Derrite la mantequilla en el agua',
        uk: 'Розтопіть масло у воді',
      },
      instruction: {
        en: 'Put the water and cubed butter in a small saucepan. Heat gently until the last piece of butter melts, then bring to a boil.',
        es: 'Pon el agua y la mantequilla en dados en un cazo. Calienta a fuego suave hasta que se derrita el último trozo y lleva a ebullición.',
        uk: 'Налийте в сотейник воду й додайте масло кубиками. Нагрівайте на слабкому вогні, доки останній шматочок масла не розтане. Потім доведіть до кипіння.',
      },
      ingredientLineIds: ['water', 'butter'],
      guidance: [
        {
          id: 'heat-liquid-tip',
          kind: 'practicalTip',
          text: {
            en: 'Use gentle heat at first so the butter melts before too much water evaporates.',
            es: 'Empieza con fuego suave para que la mantequilla se derrita antes de que se evapore demasiada agua.',
            uk: 'Спочатку нагрівайте повільно, щоб масло встигло розтанути до помітного випаровування води.',
          },
        },
      ],
      cook: {
        ingredients: [
          {
            ingredientId: 'water',
          },
          {
            ingredientId: 'butter',
          },
        ],
      },
      equipmentIds: ['saucepan'],
      mediaIds: ['eclairs-butter-in-water-2420', 'eclairs-melted-butter-2420'],
    },
    {
      id: 'add-flour',
      guidance: [],
      ingredientLineIds: [],
      title: {
        en: 'Add the dry mixture',
        es: 'Añade la mezcla seca',
        uk: 'Всипте суху суміш',
      },
      instruction: {
        en: 'Tip all the dry ingredients into the boiling water and butter. Take the pan off the heat and stir immediately. At first the mixture forms uneven clumps with flour visible between them.',
        es: 'Echa toda la mezcla seca en el agua hirviendo con mantequilla. Retira el cazo del fuego y remueve enseguida. Al principio verás grumos y algo de harina entre ellos.',
        uk: 'Всипте всю суху суміш у киплячу воду з маслом і зніміть сотейник з вогню. Одразу перемішайте. Спершу вийдуть нерівні грудочки, а між ними ще буде видно борошно.',
      },
      mediaIds: ['eclairs-flour-in-pan-2421', 'eclairs-rough-paste-2421'],
      equipmentIds: ['saucepan', 'spatula'],
    },
    {
      id: 'cook-panade',
      title: {
        en: 'Bring the paste together and let the steam escape',
        es: 'Trabaja la masa y deja salir el vapor',
        uk: 'Зберіть тісто докупи й випустіть пару',
      },
      instruction: {
        en: 'Beat with a spatula, scraping in any flour from the sides. Once the paste comes together and the spatula leaves a clear path across the bottom, stir briefly over low heat. Take the pan off the heat and keep stirring for a few minutes to release the steam.',
        es: 'Remueve con energía con una espátula, recogiendo la harina de las paredes. Cuando la masa se una y puedas ver el fondo al pasar la espátula, remueve un momento a fuego suave. Retira el cazo y sigue removiendo unos minutos para que salga el vapor.',
        uk: 'Енергійно вимішуйте лопаткою, захоплюючи борошно зі стінок. Коли тісто збереться докупи й за лопаткою буде видно дно, ненадовго поверніть сотейник на слабкий вогонь. Зніміть і ще кілька хвилин перемішуйте, щоб вийшла гаряча пара.',
      },
      ingredientLineIds: [],
      guidance: [
        {
          id: 'cook-panade-tip',
          kind: 'practicalTip',
          text: {
            en: 'Let the base cool slightly before adding egg so the egg does not set on contact.',
            es: 'Deja que la base se enfríe un poco antes de añadir los huevos para que no se cuajen al contacto.',
            uk: 'Перед додаванням яєць дайте основі трохи охолонути, щоб яйця не згорнулися.',
          },
        },
      ],
      mediaIds: ['eclairs-cooked-panade-2421'],
      equipmentIds: ['spatula', 'saucepan'],
    },
    {
      id: 'beat-eggs',
      guidance: [],
      ingredientLineIds: ['eggs'],
      title: {
        en: 'Whisk the eggs',
        es: 'Bate los huevos',
        uk: 'Розмішайте яйця вінчиком',
      },
      instruction: {
        en: 'While the paste cools, crack the eggs into a separate bowl. Whisk lightly to combine the whites and yolks so you can add them a little at a time.',
        es: 'Mientras se templa la masa, casca los huevos en un bol. Bátelos ligeramente con unas varillas hasta mezclar claras y yemas para poder incorporarlos poco a poco.',
        uk: 'Поки основа остигає, розбийте яйця в окрему миску. Злегка розмішайте вінчиком, щоб білки й жовтки з’єдналися. Так їх зручно додавати потроху.',
      },
      mediaIds: ['eclairs-four-eggs-2422', 'eclairs-beaten-eggs-2422'],
      equipmentIds: ['bowl', 'whisk'],
    },
    {
      id: 'add-eggs',
      title: {
        en: 'Beat in the eggs gradually',
        es: 'Incorpora los huevos poco a poco',
        uk: 'Поступово введіть яйця',
      },
      instruction: {
        en: 'Mix a little beaten egg into the warm paste. Add the next splash once the previous one is absorbed and the mixture is smooth again. Hold back a little egg for the final consistency check.',
        es: 'Incorpora un poco de huevo batido a la masa templada. Añade la siguiente porción cuando se haya integrado la anterior y la masa vuelva a estar lisa. Reserva un poco para el ajuste final.',
        uk: 'Влийте трохи збитих яєць у теплу основу й ретельно перемішайте. Додавайте наступну порцію, коли попередня вже ввібралася і в сотейнику знову однорідне тісто. Залиште трохи яйця для останньої перевірки.',
      },
      ingredientLineIds: [],
      guidance: [],
      mediaIds: ['eclairs-fold-in-egg-2423', 'eclairs-smooth-dough-2424'],
      equipmentIds: ['spatula'],
    },
    {
      id: 'check-dough',
      guidance: [
        {
          id: 'add-eggs-checkpoint',
          kind: 'checkpoint',
          text: {
            en: 'The dough is glossy, holds its shape and falls slowly from the spatula in a heavy ribbon.',
            es: 'La masa está brillante, conserva la forma y cae lentamente de la espátula formando una cinta pesada.',
            uk: 'Тісто блискуче, тримає форму й повільно спадає з лопатки важкою стрічкою.',
          },
        },
        {
          id: 'add-eggs-tip',
          kind: 'practicalTip',
          text: {
            en: 'I used four small eggs for the batch in the photos. If your eggs are larger, you may have some beaten egg left over.',
            es: 'Para la tanda de las fotos usé cuatro huevos pequeños. Si los tuyos son más grandes, puede que te sobre un poco de huevo batido.',
            uk: 'Для партії на фото я взяла 4 маленькі яйця. Якщо ваші яйця більші, частина збитого яйця може залишитися.',
          },
        },
      ],
      ingredientLineIds: [],
      title: {
        en: 'Check how the dough falls',
        es: 'Comprueba cómo cae la masa',
        uk: 'Перевірте, як тісто спадає з вінчика',
      },
      instruction: {
        en: 'Lift the whisk or spatula over the pan. If the dough still clings in a stiff lump, mix in a little of the reserved egg and check again. Once it falls slowly in a broad ribbon, it is ready for the piping bag.',
        es: 'Levanta las varillas o la espátula. Si la masa sigue pegada en un bloque firme, incorpora un poco del huevo reservado y vuelve a comprobarla. Cuando caiga despacio en forma de cinta ancha, ya puedes pasarla a la manga.',
        uk: 'Підніміть вінчик або лопатку над сотейником. Якщо тісто ще тримається щільною грудкою, вмішайте трохи відкладеного яйця й перевірте знову. Щойно тісто почне повільно спадати широкою стрічкою, можна наповнювати мішок.',
      },
      mediaIds: ['eclairs-dough-on-whisk-2425'],
      equipmentIds: ['whisk'],
    },
    {
      id: 'load-bag',
      guidance: [],
      ingredientLineIds: [],
      title: {
        en: 'Fill the piping bag',
        es: 'Llena la manga pastelera',
        uk: 'Наповніть кондитерський мішок',
      },
      instruction: {
        en: 'Fit the bag with a nozzle about 1.5 cm wide. Fold back the top of the bag, spoon in the dough, then unfold the top and ease the dough towards the tip.',
        es: 'Coloca en la manga una boquilla de unos 1,5 cm. Dobla los bordes hacia fuera, llena la manga con la masa y vuelve a subir los bordes. Empuja la masa hacia la boquilla.',
        uk: 'Вставте в мішок насадку діаметром приблизно 1,5 см. Відігніть краї мішка назовні й перекладіть усередину тісто. Підніміть краї та зсуньте тісто до насадки.',
      },
      mediaIds: ['eclairs-fill-piping-bag-2426'],
      equipmentIds: ['piping-bag'],
    },
    {
      id: 'pipe',
      title: {
        en: 'Pipe the shells',
        es: 'Forma las piezas',
        uk: 'Відсадіть заготовки',
      },
      instruction: {
        en: 'Pipe walnut-sized mounds onto the parchment, leaving room between them to rise.',
        es: 'Forma montoncitos del tamaño de una nuez sobre el papel de horno. Deja espacio entre ellos para que crezcan.',
        uk: 'Відсадіть на пергамент кульки тіста завбільшки з волоський горіх. Залиште між ними місце, бо в духовці вони виростуть.',
      },
      ingredientLineIds: [],
      guidance: [
        {
          id: 'pipe-checkpoint',
          kind: 'checkpoint',
          text: {
            en: 'Each mound stays rounded on the parchment.',
            es: 'Cada montoncito mantiene su forma redondeada sobre el papel.',
            uk: 'Кожна порція тримає округлу форму на пергаменті.',
          },
        },
      ],
      mediaIds: ['eclairs-pipe-rounds-2426', 'eclairs-spaced-rounds-2426'],
      equipmentIds: ['piping-bag'],
    },
    {
      id: 'bake',
      title: {
        en: 'Bake until risen and golden',
        es: 'Hornea hasta que estén dorados',
        uk: 'Випечіть до золотистого кольору',
      },
      instruction: {
        en: 'Bake in a preheated oven at 200°C for 10 minutes. Turn the temperature down to 180°C and bake for another 15 minutes, keeping the door closed between stages. Through the glass you can watch the shells rise and cracks open on the surface.',
        es: 'Hornea 10 minutos en el horno precalentado a 200 °C. Baja a 180 °C y hornea 15 minutos más, con la puerta cerrada entre las dos etapas. A través del cristal se ve cómo se hinchan las piezas y se abren grietas en la superficie.',
        uk: 'Поставте деко в розігріту до 200 °C духовку на 10 хвилин. Знизьте температуру до 180 °C й випікайте ще 15 хвилин. Дверцята між етапами тримайте зачиненими. Через скло видно, як заготовки піднімаються й на поверхні розходяться тріщинки.',
      },
      ingredientLineIds: [],
      guidance: [
        {
          id: 'bake-checkpoint',
          kind: 'checkpoint',
          text: {
            en: 'The shells have puffed up and turned golden, with a firm crust and visible cracks.',
            es: 'Los profiteroles han crecido y tienen una corteza dorada y firme, con grietas visibles.',
            uk: 'Профітролі піднялися, скоринка золотиста й міцна, з виразними тріщинками.',
          },
        },
      ],
      displayMeta: {
        en: '200°C · 10 min, then 180°C · 15 min',
        es: '200°C · 10 min; después 180°C · 15 min',
        uk: '200°C · 10 хв, потім 180°C · 15 хв',
      },
      temperatureStages: [
        {
          phaseId: 'hot-bake',
          temperature: {
            value: 200,
            unit: 'C',
            ovenMode: null,
          },
        },
        {
          phaseId: 'lower-bake',
          temperature: {
            value: 180,
            unit: 'C',
            ovenMode: null,
          },
        },
      ],
      mediaIds: ['eclairs-rising-shells-2427', 'eclairs-baked-shells-2429'],
    },
    {
      id: 'dry-shells',
      title: {
        en: 'Vent and dry the shells',
        es: 'Deja salir el vapor y seca',
        uk: 'Випустіть пару й досушіть',
      },
      instruction: {
        en: 'Take the tray out and make a small hole in the base of each shell to let the steam escape. Return the shells to the oven for a few minutes to dry the insides.',
        es: 'Saca la bandeja y haz un orificio en la base de cada pieza para que salga el vapor. Devuélvelas al horno unos minutos para que se sequen por dentro.',
        uk: 'Вийміть деко. У дні кожної оболонки зробіть невеликий отвір, щоб випустити пару. Поверніть профітролі в духовку ще на кілька хвилин, щоб вони підсохли зсередини.',
      },
      ingredientLineIds: [],
      guidance: [],
    },
    {
      id: 'cool-shells',
      guidance: [
        {
          id: 'dry-shells-checkpoint',
          kind: 'checkpoint',
          text: {
            en: 'The cooled shells feel light, dry and hollow and do not collapse.',
            es: 'Las piezas frías se sienten ligeras, secas y huecas y no se hunden.',
            uk: 'Охололі оболонки легкі, сухі й порожнисті та не осідають.',
          },
        },
      ],
      ingredientLineIds: [],
      title: {
        en: 'Cool the shells and check inside',
        es: 'Deja enfriar y comprueba el interior',
        uk: 'Остудіть і перевірте серединку',
      },
      instruction: {
        en: 'Let the profiteroles cool completely. A cooled shell feels light in the hand and holds its shape. The opened shell shows the thin walls around a large pocket for the filling.',
        es: 'Deja enfriar los profiteroles por completo. Al coger uno se nota ligero y conserva la forma. En la pieza abierta se ven las paredes finas que rodean el hueco para el relleno.',
        uk: 'Повністю остудіть профітролі. Візьміть один у руку. Охолола оболонка легка й тримає форму. На фото розкритої оболонки видно тонкі стінки й велику порожнину, куди ляже крем.',
      },
      mediaIds: ['eclairs-cooled-shell-2431', 'eclairs-hollow-shell-2432'],
    },
    condensedMilkCreamRecipe.steps[0],
    {
      id: 'fill',
      title: {
        en: 'Fill the cooled shells',
        es: 'Rellena las piezas frías',
        uk: 'Наповніть охололі оболонки',
      },
      instruction: {
        en: 'Gently open a cooled profiterole at the side, spoon the filling into the cavity and close the shell, as shown. To keep the shells whole, pipe the cream through the hole in the base instead.',
        es: 'Abre un poco cada profiterol frío por un lado, rellena el hueco con una cucharita y vuelve a cerrarlo, como en la foto. Si prefieres dejar las piezas enteras, introduce la crema con una manga por el orificio de la base.',
        uk: 'Злегка розкрийте охололий профітроль збоку, покладіть крем у порожнину чайною ложкою й прикрийте оболонку. Так начинено тістечко на фото. Якщо хочете залишити оболонки цілими, наповніть їх кремом через отвір у дні за допомогою кондитерського мішка.',
      },
      ingredientLineIds: [],
      guidance: [],
      equipmentIds: ['teaspoon', 'piping-bag'],
      mediaIds: ['eclairs-spoon-filling-2432', 'eclairs-filled-shell-2432'],
    },
  ],
  storage: null,
  makeAhead: {
    en: 'Let the shells cool completely before filling.',
    es: 'Deja enfriar del todo las piezas antes de rellenarlas.',
    uk: 'Оболонки мають повністю охолонути перед наповненням.',
  },
  creamOptions: {
    recipeIds: [
      'mascarpone-whipped-cream',
      'vanilla-egg-custard',
      'eggless-vanilla-custard',
      'vanilla-buttercream',
    ],
    recommendedRecipeId: 'condensed-milk-cream',
    includedCreamId: 'condensed-milk-cream',
  },
  variations: [],
  heroMediaId: 'eclairs-hero',
  media: [
    {
      id: 'eclairs-hero',
      type: 'image',
      path: '/media/recipes/eclairs/author-2026-10-31/profiteroles-plate-2437.webp',
      usage: ['hero'],
      alt: {
        en: 'Golden profiteroles on a plate, with pale cream peeking through the shells',
        es: 'Profiteroles dorados en un plato con crema asomando entre las grietas',
        uk: 'Золотисті профітролі на тарілці, між тріщинками видно світлий крем',
      },
    },
    {
      id: 'eclairs-dry-mix-2418',
      type: 'image',
      path: '/media/recipes/eclairs/author-2026-10-31/dry-mix-2418.webp',
      usage: ['step'],
      fit: 'cover',
      alt: {
        en: 'Dry flour mixture in a shallow bowl',
        es: 'Mezcla de ingredientes secos en un bol',
        uk: 'Суха борошняна суміш у світлій мисці',
      },
    },
    {
      id: 'eclairs-butter-in-water-2420',
      type: 'image',
      path: '/media/recipes/eclairs/author-2026-10-31/butter-in-water-2420.webp',
      usage: ['step'],
      fit: 'cover',
      alt: {
        en: 'Cubes of butter in water in a saucepan',
        es: 'Dados de mantequilla en agua en un cazo',
        uk: 'Кубики вершкового масла у воді на дні сотейника',
      },
    },
    {
      id: 'eclairs-melted-butter-2420',
      type: 'image',
      path: '/media/recipes/eclairs/author-2026-10-31/melted-butter-2420.webp',
      usage: ['step'],
      fit: 'cover',
      alt: {
        en: 'Melted butter on the surface of the hot water',
        es: 'Mantequilla derretida en la superficie del agua caliente',
        uk: 'Розтоплене масло на поверхні гарячої води',
      },
    },
    {
      id: 'eclairs-flour-in-pan-2421',
      type: 'image',
      path: '/media/recipes/eclairs/author-2026-10-31/flour-in-pan-2421.webp',
      usage: ['step'],
      fit: 'cover',
      alt: {
        en: 'Flour mixture just added to the butter and water',
        es: 'Mezcla de harina recién añadida al agua con mantequilla',
        uk: 'Суха суміш гіркою поверх води з маслом',
      },
    },
    {
      id: 'eclairs-rough-paste-2421',
      type: 'image',
      path: '/media/recipes/eclairs/author-2026-10-31/rough-paste-2421.webp',
      usage: ['step'],
      fit: 'cover',
      alt: {
        en: 'Rough clumps of dough with flour still visible at the edge',
        es: 'Grumos de masa con harina todavía visible en el borde',
        uk: 'Після першого перемішування тісто ще грудкувате, по краю видно борошно',
      },
    },
    {
      id: 'eclairs-cooked-panade-2421',
      type: 'image',
      path: '/media/recipes/eclairs/author-2026-10-31/cooked-panade-2421.webp',
      usage: ['step'],
      fit: 'cover',
      alt: {
        en: 'A spatula gathers the cooked paste to one side, exposing the metal base',
        es: 'La espátula recoge la masa escaldada y deja al descubierto el fondo del cazo',
        uk: 'Лопатка збирає заварене тісто докупи й відкриває металеве дно',
      },
    },
    {
      id: 'eclairs-four-eggs-2422',
      type: 'image',
      path: '/media/recipes/eclairs/author-2026-10-31/four-eggs-2422.webp',
      usage: ['step'],
      fit: 'cover',
      alt: {
        en: 'Four eggs cracked into a bowl before whisking',
        es: 'Cuatro huevos cascados en un bol antes de batirlos',
        uk: 'Чотири яйця в мисці перед збиванням',
      },
    },
    {
      id: 'eclairs-beaten-eggs-2422',
      type: 'image',
      path: '/media/recipes/eclairs/author-2026-10-31/beaten-eggs-2422.webp',
      usage: ['step'],
      fit: 'cover',
      alt: {
        en: 'Egg yolks and whites mixed together with a whisk',
        es: 'Claras y yemas mezcladas con unas varillas',
        uk: 'Жовтки й білки перемішані вінчиком у мисці',
      },
    },
    {
      id: 'eclairs-fold-in-egg-2423',
      type: 'image',
      path: '/media/recipes/eclairs/author-2026-10-31/fold-in-egg-2423.webp',
      usage: ['step'],
      fit: 'cover',
      alt: {
        en: 'A little beaten egg on top of the thick choux paste',
        es: 'Una porción de huevo batido sobre la masa escaldada',
        uk: 'Порція збитих яєць поверх густої завареної основи',
      },
    },
    {
      id: 'eclairs-smooth-dough-2424',
      type: 'image',
      path: '/media/recipes/eclairs/author-2026-10-31/smooth-dough-2424.webp',
      usage: ['step'],
      fit: 'cover',
      alt: {
        en: 'A broad fold left by the whisk in the smooth yellow dough',
        es: 'Un pliegue ancho en la masa lisa tras pasar las varillas',
        uk: 'У гладкому жовтому тісті залишилася широка складка від вінчика',
      },
    },
    {
      id: 'eclairs-dough-on-whisk-2425',
      type: 'image',
      path: '/media/recipes/eclairs/author-2026-10-31/dough-on-whisk-2425.webp',
      usage: ['step'],
      fit: 'cover',
      alt: {
        en: 'A thick fold of choux dough hangs from the raised whisk',
        es: 'Un pliegue grueso de masa choux cuelga de las varillas levantadas',
        uk: 'Густе заварне тісто звисає з піднятого вінчика над сотейником',
      },
    },
    {
      id: 'eclairs-fill-piping-bag-2426',
      type: 'image',
      path: '/media/recipes/eclairs/author-2026-10-31/fill-piping-bag-2426.webp',
      usage: ['step'],
      fit: 'cover',
      alt: {
        en: 'An open piping bag filled with yellow choux dough',
        es: 'Manga pastelera abierta con la masa choux dentro',
        uk: 'Відкритий кондитерський мішок наповнений жовтим тістом',
      },
    },
    {
      id: 'eclairs-pipe-rounds-2426',
      type: 'image',
      path: '/media/recipes/eclairs/author-2026-10-31/pipe-rounds-2426.webp',
      usage: ['step'],
      fit: 'cover',
      alt: {
        en: 'Piping tip at the edge of a round of dough on baking parchment',
        es: 'Boquilla de la manga junto a una porción redonda sobre papel de horno',
        uk: 'Насадка мішка біля круглої заготовки на пергаменті',
      },
    },
    {
      id: 'eclairs-spaced-rounds-2426',
      type: 'image',
      path: '/media/recipes/eclairs/author-2026-10-31/spaced-rounds-2426.webp',
      usage: ['step'],
      fit: 'cover',
      alt: {
        en: 'Rows of dough mounds spaced apart on the lined tray',
        es: 'Filas de porciones de masa separadas sobre la bandeja forrada',
        uk: 'Ряди порцій тіста з проміжками на застеленому деку',
      },
    },
    {
      id: 'eclairs-rising-shells-2427',
      type: 'image',
      path: '/media/recipes/eclairs/author-2026-10-31/rising-shells-2427.webp',
      usage: ['step'],
      fit: 'cover',
      alt: {
        en: 'Puffed choux shells developing cracks in the oven',
        es: 'Profiteroles hinchados en el horno con las primeras grietas',
        uk: 'Профітролі піднялися в духовці, поверхня починає розкриватися',
      },
    },
    {
      id: 'eclairs-baked-shells-2429',
      type: 'image',
      path: '/media/recipes/eclairs/author-2026-10-31/baked-shells-2429.webp',
      usage: ['step'],
      fit: 'cover',
      alt: {
        en: 'Golden-brown shells with distinct cracks on the tray',
        es: 'Piezas doradas con grietas marcadas en la bandeja',
        uk: 'Рум’яні оболонки з виразними тріщинками на деку',
      },
    },
    {
      id: 'eclairs-cooled-shell-2431',
      type: 'image',
      path: '/media/recipes/eclairs/author-2026-10-31/cooled-shell-2431.webp',
      usage: ['step'],
      fit: 'cover',
      alt: {
        en: 'A round golden shell holding its shape on a plate',
        es: 'Una pieza redonda y dorada conserva su forma en el plato',
        uk: 'Кругла золотиста оболонка тримає форму на тарілці',
      },
    },
    {
      id: 'eclairs-hollow-shell-2432',
      type: 'image',
      path: '/media/recipes/eclairs/author-2026-10-31/hollow-shell-2432.webp',
      usage: ['step'],
      fit: 'cover',
      alt: {
        en: 'An opened profiterole reveals a large cavity for the filling',
        es: 'Un profiterol abierto muestra el hueco donde irá la crema',
        uk: 'У розкритому профітролі видно велику порожнину для крему',
      },
    },
    {
      id: 'eclairs-spoon-filling-2432',
      type: 'image',
      path: '/media/recipes/eclairs/author-2026-10-31/spoon-filling-2432.webp',
      usage: ['step'],
      fit: 'cover',
      alt: {
        en: 'A spoon placing buttercream inside an opened shell',
        es: 'Una cucharita coloca crema de mantequilla dentro de una pieza abierta',
        uk: 'Ложечка з масляним кремом усередині розкритої оболонки',
      },
    },
    {
      id: 'eclairs-filled-shell-2432',
      caption: {
        uk: 'У цій партії профітролів — крем із м’якого масла та згущеного молока.',
        en: 'The filling in this batch is softened butter mixed with condensed milk.',
        es: 'Esta tanda lleva una crema de mantequilla ablandada y leche condensada.',
      },
      type: 'image',
      path: '/media/recipes/eclairs/author-2026-10-31/filled-shell-2432.webp',
      usage: ['step'],
      fit: 'cover',
      alt: {
        en: 'Butter and condensed milk filling visible inside the opened profiterole',
        es: 'Crema de mantequilla y leche condensada en el interior del profiterol abierto',
        uk: 'Крем із масла та згущеного молока у розломі профітроля',
      },
    },
  ],
  relatedRecipeIds: [],
  sources: [
    {
      id: 'eclairs-recorded-source',
      file: 'User-provided recipe screenshot, 2026-09-19',
      locator:
        'Gluten-free profiteroles · recipe text with author note above it',
    },
    {
      id: 'eclairs-author-bake',
      file: 'media/recipes/eclairs/2026-10-31/',
      locator:
        'Author shoot IMG_2418–IMG_2437. Sasha identified the filling on 2026-11-28 as 200 g softened butter mixed with 100 ml condensed milk. Hero from IMG_2437.heic. Author confirmed 30 minutes active, 60 minutes total, one teaspoon of icing sugar and mixing the dry ingredients.',
    },
  ],
  contentGaps: [],
  presentation: 'concise',
  evidenceExplanation: {
    en: 'I used Schär Mix B Bread and 4 small eggs for this batch and got about 20 profiteroles.',
    es: 'Con Schär Mix B Bread y 4 huevos pequeños me salieron unos 20 profiteroles.',
    uk: 'На суміші Schär Mix B Bread із 4 маленькими яйцями в мене вийшло близько 20 профітролів.',
  },
  searchMetadata: {
    datePublished: null,
    dateModified: '2026-11-28',
    dateModifiedVersionId: 'eclairs-v2',
    cookTimeMinutes: 25,
    recipeCuisine: {
      uk: null,
      en: null,
      es: null,
    },
    keywords: {
      uk: ['Безглютенові профітролі'],
      en: ['Gluten-free profiteroles'],
      es: ['Profiteroles sin gluten'],
    },
  },
  discovery: {
    cardTitle: {
      en: 'Profiteroles',
      es: 'Profiteroles',
      uk: 'Профітролі',
    },
    category: {
      en: 'Choux pastry / dessert',
      es: 'Pasta choux / postre',
      uk: 'Заварне тісто / десерт',
    },
    flourSummary: {
      en: 'Schär Mix B Bread',
      es: 'Schär Mix B Bread',
      uk: 'Schär Mix B Bread',
    },
    collectionIds: ['celebration'],
    catalogue: true,
    imageKind: 'author-photo',
    sourceTitle: 'Профітролі',
    launchPriority: 'To confirm',
    heroCandidate: 'Possible',
    source: 'Recipe screenshot and author bake note, added 2026-09-19',
    archiveSections: [
      {
        title: 'Author note · tested bake',
        content:
          'Ми поклали 4 маленьких яйця і було ідеально, десь 20 профітролей.',
      },
    ],
    needsBeforePublishing: '',
  },
  translationReview: {
    date: '2026-11-28',
    reviewer: 'implementation',
    scope:
      'Reviewed localized method, ingredient list, author-confirmed timing and photographed filling.',
  },
  seo: {
    uk: {
      title: 'Профітролі без глютену з кремом зі згущеного молока',
      description:
        'Безглютенові профітролі на Schär Mix B з масляним кремом на згущеному молоці. Покрокові фото показують густоту заварного тіста, відсаджування й порожнисту серединку.',
    },
    en: {
      title: 'Gluten-free profiteroles with condensed milk buttercream',
      description:
        'Make gluten-free profiteroles with Schär Mix B and condensed milk buttercream. Step photos show the choux dough consistency, piping and hollow shells.',
    },
    es: {
      title: 'Profiteroles sin gluten con crema de leche condensada',
      description:
        'Profiteroles sin gluten con Schär Mix B y crema de mantequilla y leche condensada. Fotos paso a paso de la masa choux, el formado y el interior hueco.',
    },
  },
  routeSlug: 'eclairs',
} satisfies Recipe;
