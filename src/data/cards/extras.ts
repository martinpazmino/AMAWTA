import type { WorkCard } from '@/lib/schemas';

export const EXTRAS_CARDS: WorkCard[] = [
  {
    id: 'dolores-veintimilla-quejas',
    discipline: 'poesia',
    language: 'es',
    region: 'ecuador',
    title: 'Quejas',
    author: 'Dolores Veintimilla de Galindo',
    authorLifespan: '1829–1857',
    year: '1857',
    movement: 'Romanticismo ecuatoriano',
    quote:
      '¡Y amarle pude! Al sol de la existencia\nse abría apenas soñadora el alma...\nPerdió mi pobre corazón su calma\ndesde el fatal instante en que le hallé.',
    explanation:
      'Voz fundacional de la poesía femenina en el Ecuador. En «Quejas», Dolores Veintimilla transforma el desamor en una afirmación valiente de la propia sensibilidad en una sociedad que castigaba que una mujer escribiera, pensara en público y defendiera la justicia (como hizo al protestar contra la ejecución del indígena Tiburcio Lucero).',
    devices: [
      {
        name: 'Metáfora solar',
        excerpt: 'Al sol de la existencia / se abría apenas soñadora el alma',
        explanation:
          'Compara el despertar juvenil del espíritu con una flor abriéndose a la luz del alba.',
      },
      {
        name: 'Exclamación retórica',
        excerpt: '¡Y amarle pude!',
        explanation:
          'Abre el poema con una sacudida de asombro y lucidez retrospectiva sobre el propio deseo.',
      },
    ],
    authorBio:
      'Poeta y ensayista quiteña radicada en Cuenca. Defensora de la abolición de la pena de muerte y figura pionera del Romanticismo hispanoamericano, perseguida por la intolerancia de su entorno.',
    historicalContext:
      'Escrito en la Cuenca de mediados del siglo XIX, en un ambiente conservador donde la prensa clerical atacó duramente sus escritos públicos en defensa de un condenado indígena.',
    intertextuality: [
      {
        targetId: 'medardo-alma-en-los-labios',
        relation: 'influye_en',
        note: 'Inaugura en el Ecuador la genealogía de la poesía trágica e íntima que culminará en la Generación Decapitada.',
      },
      {
        targetId: 'pizarnik-arbol-de-diana',
        relation: 'dialoga_con',
        note: 'Un siglo antes, encarna la misma intensidad indócil de la voz femenina frente a la incomprensión.',
      },
    ],
    tags: ['Ecuador', 'Romanticismo', 'Poesía femenina', 'Pasión', 'Dignidad'],
  },
  {
    id: 'ortega-meditaciones-quijote',
    discipline: 'filosofia',
    language: 'es',
    region: 'espana',
    title: 'Meditaciones del Quijote',
    author: 'José Ortega y Gasset',
    authorLifespan: '1883–1955',
    year: '1914',
    movement: 'Raciovitalismo · Filosofía española',
    quote:
      'Yo soy yo y mi circunstancia, y si no la salvo a ella no me salvo yo.',
    explanation:
      'Suele citarse solo la primera mitad, pero la clave ética está en la segunda: «si no la salvo a ella no me salvo yo». Ortega supera tanto el idealismo encerrado en el yo como el determinismo pasivo: somos inseparables del mundo, la época y el paisaje que nos rodea, y nuestra tarea consiste en dar sentido y claridad a esa circunstancia concreta.',
    devices: [
      {
        name: 'Fórmula aforística bi-membre',
        excerpt: 'Yo soy yo y mi circunstancia, y si no la salvo a ella no me salvo yo.',
        explanation:
          'La primera cláusula plantea una ontología (qué soy); la segunda extrae de inmediato una ética (qué debo hacer).',
      },
    ],
    authorBio:
      'Filósofo y ensayista madrileño, fundador de la Revista de Occidente y maestro de María Zambrano. Renovó la prosa filosófica en español con claridad, rigor y elegancia literaria.',
    historicalContext:
      'Publicado en 1914 —el año en que estalló la Primera Guerra Mundial— como su primer libro, inaugurando la filosofía española moderna con una mirada lúcida sobre Cervantes y Europa.',
    intertextuality: [
      {
        targetId: 'cervantes-quijote',
        relation: 'responde_a',
        note: 'Ortega lee el Quijote como el espejo filosófico en el que España y la modernidad pueden comprenderse.',
      },
      {
        targetId: 'zambrano-claros-del-bosque',
        relation: 'influye_en',
        note: 'María Zambrano partió de la "razón vital" de su maestro Ortega para crear su propia "razón poética".',
      },
    ],
    tags: ['España', 'Circunstancia', 'Raciovitalismo', 'Ética', 'Ensayo'],
  },
  {
    id: 'holderlin-patmos',
    discipline: 'poesia',
    language: 'de',
    originalLanguageLabel: 'Alemán',
    region: 'alemania',
    title: 'Patmos',
    author: 'Friedrich Hölderlin',
    authorLifespan: '1770–1843',
    year: '1803',
    movement: 'Romanticismo alemán · Idealismo poético',
    quote:
      'Wo aber Gefahr ist, wächst\nDas Rettende auch.',
    translationEs:
      'Pero allí donde está el peligro,\ncrece también lo que salva.',
    explanation:
      'Dos versos breves que atravesaron toda la filosofía contemporánea (especialmente Heidegger). Hölderlin no promete un consuelo fácil: afirma que la crisis más honda es precisamente el lugar donde puede brotar la transformación, siempre que nos atrevamos a mirar el peligro de frente sin huir.',
    devices: [
      {
        name: 'Antítesis dialéctica',
        excerpt: 'Gefahr (peligro) / Das Rettende (lo que salva)',
        explanation:
          'Coloca peligro y salvación en el mismo territorio espacial ("wo... auch"), rompiendo la oposición ingenua entre ambos.',
      },
    ],
    authorBio:
      'Poeta lírico alemán, compañero de estudios de Hegel y Schelling en Tubinga. Vivió sus últimos treinta y seis años recluido en una torre sobre el río Neckar, dejando una de las poesías más puras de Europa.',
    historicalContext:
      'Compuesto hacia 1802–1803 en plena sacudida posrevolucionaria europea, cuando Hölderlin buscaba reconciliar la luz de la Grecia antigua con la intemperie del mundo moderno.',
    intertextuality: [
      {
        targetId: 'heidegger-carta-humanismo',
        relation: 'influye_en',
        note: 'Heidegger citó estos versos de Hölderlin en su reflexión sobre la técnica moderna y el lenguaje.',
      },
      {
        targetId: 'friedrich-caminante',
        relation: 'dialoga_con',
        note: 'Comparte la mirada romántica donde el abismo y la elevación espiritual coinciden.',
      },
    ],
    tags: ['Alemania', 'Crisis', 'Esperanza', 'Romanticismo', 'Filosofía'],
  },
  {
    id: 'schopenhauer-mundo-voluntad',
    discipline: 'filosofia',
    language: 'de',
    originalLanguageLabel: 'Alemán',
    region: 'alemania',
    title: 'Die Welt als Wille und Vorstellung (El mundo como voluntad y representación)',
    author: 'Arthur Schopenhauer',
    authorLifespan: '1788–1860',
    year: '1818',
    movement: 'Filosofía alemana · Estética y pesimismo lúcido',
    quote:
      'Die Musik ist nämlich eine so unmittelbare Objektivation und Abbild des ganzen Willens, wie die Welt selbst es ist.',
    translationEs:
      'La música es una objetivación e imagen tan inmediata de la voluntad entera como lo es el mundo mismo.',
    explanation:
      'Para Schopenhauer, la vida oscila entre el deseo insatisfecho y el tedio, pero el arte —y sobre todo la música— abre una tregua luminosa: nos permite contemplar el mundo sin querer poseerlo ni dominarlo. Mientras las demás artes copian ideas o formas visibles, la música expresa directamente el pulso secreto de la existencia.',
    devices: [
      {
        name: 'Analogía metafísica',
        excerpt: 'Abbild des ganzen Willens, wie die Welt selbst es ist',
        explanation:
          'Sitúa la música en el mismo rango ontológico que el universo entero, elevándola por encima de las palabras.',
      },
    ],
    authorBio:
      'Filósofo alemán de prosa clarísima y mordaz, lector pionero de los Upanishads indios y del budismo en Europa. Influyó hondamente en Nietzsche, Wagner, Borges y Thomas Mann.',
    historicalContext:
      'Publicado en 1818, inicialmente ignorado frente al prestigio de Hegel, hasta convertirse décadas después en el filósofo predilecto de artistas, músicos y escritores.',
    intertextuality: [
      {
        targetId: 'borges-aleph',
        relation: 'influye_en',
        note: 'Borges confesó haber aprendido alemán principalmente para leer a Schopenhauer en su lengua original.',
      },
      {
        targetId: 'nietzsche-zarathustra',
        relation: 'influye_en',
        note: 'Nietzsche se formó leyendo a Schopenhauer, aunque luego transformó su pesimismo en afirmación trágica de la vida.',
      },
    ],
    tags: ['Alemania', 'Música', 'Estética', 'Contemplación', 'Voluntad'],
  },
  {
    id: 'whitman-canto-a-mi-mismo',
    discipline: 'poesia',
    language: 'en',
    originalLanguageLabel: 'Inglés',
    region: 'anglosajon',
    title: 'Song of Myself (Canto a mí mismo, 51)',
    author: 'Walt Whitman',
    authorLifespan: '1819–1892',
    year: '1855',
    movement: 'Trascendentalismo · Verso libre moderno',
    quote:
      'Do I contradict myself?\nVery well then I contradict myself,\n(I am large, I contain multitudes.)',
    translationEs:
      '¿Que me contradigo?\nPues bien, me contradigo,\n(soy inmenso, contengo multitudes).',
    explanation:
      'Whitman celebra la libertad de no reducirse a una sola etiqueta rígida. Lejos de avergonzarse de las tensiones internas, reconoce que todo ser humano alberga voces, dudas, memorias y deseos múltiples. Con el verso libre, abrió las puertas de la poesía moderna en todo el continente americano.',
    devices: [
      {
        name: 'Pregunta retórica y concesión jubilosa',
        excerpt: 'Do I contradict myself? / Very well then I contradict myself',
        explanation:
          'Convierte una posible objeción lógica en una declaración festiva de amplitud humana.',
      },
      {
        name: 'Hipérbole cósmica entre paréntesis',
        excerpt: '(I am large, I contain multitudes.)',
        explanation:
          'El paréntesis suena como una confidencia sonriente al oído del lector, multiplicando el yo individual en comunidad.',
      },
    ],
    authorBio:
      'Poeta, periodista y enfermero voluntario durante la Guerra Civil estadounidense. Reescribió y amplió su gran libro «Hojas de hierba» («Leaves of Grass») durante toda su vida.',
    historicalContext:
      'La primera edición de «Leaves of Grass» apareció en Brooklyn en 1855, en una joven democracia en expansión atravesada por el debate sobre la esclavitud y la identidad americana.',
    intertextuality: [
      {
        targetId: 'pessoa-desasosiego',
        relation: 'influye_en',
        note: 'El "contengo multitudes" de Whitman resuena directamente en la invención de los heterónimos de Fernando Pessoa.',
      },
      {
        targetId: 'goethe-fausto',
        relation: 'contrasta_con',
        note: 'Mientras Fausto sufre por tener dos almas en el pecho, Whitman abraza con alegría contener multitudes.',
      },
    ],
    tags: ['Inglés', 'Verso libre', 'Identidad', 'América', 'Libertad'],
  },
  {
    id: 'camus-verano-invencible',
    discipline: 'filosofia',
    language: 'clasico',
    originalLanguageLabel: 'Francés (traducción al ES)',
    region: 'universal',
    title: 'Regreso a Tipasa (El verano)',
    author: 'Albert Camus',
    authorLifespan: '1913–1960',
    year: '1954',
    movement: 'Filosofía del absurdo · Humanismo mediterráneo',
    quote:
      'En medio del invierno descubrí por fin que había en mí un verano invencible.',
    explanation:
      'Frente a la desolación moral de la Europa de posguerra, Camus regresa a las ruinas mediterráneas de Tipasa, en su Argelia natal, y descubre que la lucidez sobre el absurdo no conduce a la desesperación, sino a una gratitud más honda por la luz, el mar y la fraternidad humana.',
    devices: [
      {
        name: 'Antítesis estacional',
        excerpt: 'En medio del invierno... un verano invencible',
        explanation:
          'Contrapone la adversidad histórica y personal (invierno) con una reserva interior de vitalidad y alegría (verano).',
      },
    ],
    authorBio:
      'Escritor, periodista y filósofo nacido en Argelia francesa, Premio Nobel de Literatura en 1957. Autor de «El extranjero», «La peste» y «El mito de Sísifo».',
    historicalContext:
      'Escrito en 1952 y publicado en «El verano» (1954), tras su ruptura con Sartre y en un momento de profunda tensión política por la Guerra Fría y la crisis argelina.',
    intertextuality: [
      {
        targetId: 'seneca-brevedad-vida',
        relation: 'dialoga_con',
        note: 'Comparte la serenidad luminosa mediterránea capaz de sostener la dignidad en tiempos difíciles.',
      },
      {
        targetId: 'holderlin-patmos',
        relation: 'dialoga_con',
        note: 'Al igual que Hölderlin, descubre una fuerza salvadora justo en el corazón de la oscuridad.',
      },
    ],
    tags: ['Clásico', 'Lucidez', 'Esperanza', 'Mediterráneo', 'Ensayo'],
  },
];
