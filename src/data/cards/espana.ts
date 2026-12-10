import type { WorkCard } from '@/lib/schemas';

export const ESPANA_CARDS: WorkCard[] = [
  {
    id: 'cervantes-quijote',
    discipline: 'literatura',
    language: 'es',
    region: 'espana',
    title: 'Don Quijote de la Mancha (II, 58)',
    author: 'Miguel de Cervantes',
    authorLifespan: '1547–1616',
    year: '1615',
    movement: 'Siglo de Oro · Nacimiento de la novela moderna',
    quote:
      'La libertad, Sancho, es uno de los más preciosos dones que a los hombres dieron los cielos; con ella no pueden igualarse los tesoros que encierra la tierra ni el mar encubre.',
    explanation:
      'Al salir del palacio de los duques —donde había sido agasajado y burlado en secreto—, Don Quijote respira el aire abierto del camino y pronuncia este elogio de la libertad. La grandeza de Cervantes consiste en que el discurso más lúcido y noble de la novela brota de boca de un loco, desdibujando para siempre la frontera entre cordura e ideal.',
    devices: [
      {
        name: 'Apóstrofe íntimo',
        excerpt: 'La libertad, Sancho...',
        explanation:
          'Al dirigirse por su nombre a Sancho, convierte una máxima filosófica universal en una confidencia de amistad.',
      },
      {
        name: 'Hipérbole cosmológica',
        excerpt: 'los tesoros que encierra la tierra ni el mar encubre',
        explanation:
          'Coloca la libertad por encima de toda riqueza material imaginable, en contraste con la vida cortesana que acaban de abandonar.',
      },
    ],
    authorBio:
      'Novelista, poeta y dramaturgo español. Soldado herido en Lepanto y cautivo durante cinco años en Argel, conoció de primera mano el valor de la libertad que pone en labios de su caballero.',
    historicalContext:
      'La segunda parte del Quijote aparece en 1615, en una España imperial en declive económico pero en su apogeo artístico. Cervantes inventa la novela polifónica moderna, donde ninguna perspectiva posee el monopolio de la verdad.',
    intertextuality: [
      {
        targetId: 'borges-aleph',
        relation: 'influye_en',
        note: 'Cervantes funda la autoconciencia literaria que Borges convertirá en el eje de toda su ficción.',
      },
      {
        targetId: 'juan-montalvo-siete-tratados',
        relation: 'influye_en',
        note: 'Montalvo tomó la prosa y el espíritu quijotesco como brújula moral y estilística en los Andes.',
      },
      {
        targetId: 'velazquez-meninas',
        relation: 'dialoga_con',
        note: 'Dos obras maestras del Siglo de Oro que reflexionan sobre el propio acto de representar la realidad.',
      },
    ],
    tags: ['España', 'Siglo de Oro', 'Libertad', 'Novela moderna', 'Humanismo'],
  },
  {
    id: 'quevedo-amor-constante',
    discipline: 'poesia',
    language: 'es',
    region: 'espana',
    title: 'Amor constante más allá de la muerte',
    author: 'Francisco de Quevedo',
    authorLifespan: '1580–1645',
    year: '1648 (póst.)',
    movement: 'Barroco español · Conceptismo',
    quote:
      'Su cuerpo dejará, no su cuidado;\nserán ceniza, mas tendrá sentido;\npolvo serán, mas polvo enamorado.',
    explanation:
      'El terceto final del soneto quizá más célebre del idioma español. Quevedo acepta con lucidez barroca que el cuerpo se disolverá en ceniza y polvo, pero desafía a la muerte con una conjunción adversativa («mas») que se vuelve acto de fe poética: la materia muerta conserva memoria y deseo.',
    devices: [
      {
        name: 'Oxímoron sublime',
        excerpt: 'polvo enamorado',
        explanation:
          'Une lo inerte y disperso ("polvo") con la fuerza más viva del espíritu ("enamorado"), condensando todo el poema en dos palabras.',
      },
      {
        name: 'Paralelismo antitético',
        excerpt: 'serán ceniza, mas tendrá sentido; / polvo serán, mas polvo enamorado',
        explanation:
          'Repite la misma estructura sintáctica en quiasmo para martillar la victoria del amor sobre la descomposición.',
      },
    ],
    authorBio:
      'Poeta, prosista y pensador barroco madrileño. Maestro del conceptismo —el arte de concentrar múltiples sentidos en el mínimo número de palabras—, alternó la sátira feroz con la lírica metafísica más honda.',
    historicalContext:
      'Escrito en la España del siglo XVII, marcada por la conciencia de la fugacidad de la vida (tempus fugit) y la crisis del imperio. El Barroco transforma esa angustia temporal en intensidad verbal.',
    intertextuality: [
      {
        targetId: 'medardo-alma-en-los-labios',
        relation: 'dialoga_con',
        note: 'Dos cumbres de la poesía amorosa en español enfrentadas al límite de la muerte.',
      },
      {
        targetId: 'shakespeare-tempestad',
        relation: 'dialoga_con',
        note: 'Contemporáneos exactos que meditaron sobre la fragilidad del cuerpo y la persistencia del sueño.',
      },
    ],
    tags: ['España', 'Barroco', 'Soneto', 'Amor', 'Muerte'],
  },
  {
    id: 'lorca-romancero',
    discipline: 'poesia',
    language: 'es',
    region: 'espana',
    title: 'Romance sonámbulo',
    author: 'Federico García Lorca',
    authorLifespan: '1898–1936',
    year: '1928',
    movement: 'Generación del 27',
    quote:
      'Verde que te quiero verde.\nVerde viento. Verdes ramas.\nEl barco sobre la mar\ny el caballo en la montaña.',
    explanation:
      'Lorca mezcla el metro tradicional del romance popular con imágenes surrealistas que no se descifran con lógica fría, sino con los sentidos. El color verde deja de ser un simple adjetivo botánico para teñir el aire, el deseo y el presagio de muerte bajo la luna andaluza.',
    devices: [
      {
        name: 'Sinestesia',
        excerpt: 'Verde viento',
        explanation:
          'Atribuye una cualidad visual (el color verde) a un fenómeno táctil y auditivo (el viento), creando una atmósfera onírica.',
      },
      {
        name: 'Anáfora cromática',
        excerpt: 'Verde que te quiero verde. / Verde viento. Verdes ramas.',
        explanation:
          'La insistencia rítmica hipnotiza al lector y fija un símbolo polisémico: frescura, deseo y fatalidad.',
      },
    ],
    authorBio:
      'Poeta, dramaturgo y músico granadino, figura emblemática de la Generación del 27. Supo unir la raíz popular andaluza con la vanguardia europea antes de ser asesinado al comienzo de la Guerra Civil española.',
    historicalContext:
      'El «Romancero gitano» (1928) triunfó en la España de entreguerras, en plena Edad de Plata de la cultura española, donde convivieron poetas, cineastas (Buñuel) y pintores (Dalí).',
    intertextuality: [
      {
        targetId: 'goya-saturno',
        relation: 'dialoga_con',
        note: 'Lorca heredó el "duende" trágico y nocturno de la tradición visual española que arranca en Goya.',
      },
      {
        targetId: 'pizarnik-arbol-de-diana',
        relation: 'influye_en',
        note: 'El símbolo sonámbulo y lunar resuena en la poesía hispanoamericana posterior.',
      },
    ],
    tags: ['España', 'Generación del 27', 'Símbolo', 'Sinestesia', 'Romance'],
  },
  {
    id: 'machado-caminante',
    discipline: 'poesia',
    language: 'es',
    region: 'espana',
    title: 'Proverbios y cantares (XXIX)',
    author: 'Antonio Machado',
    authorLifespan: '1875–1939',
    year: '1912',
    movement: 'Generación del 98',
    quote:
      'Caminante, son tus huellas\nel camino y nada más;\ncaminante, no hay camino,\nse hace camino al andar.',
    explanation:
      'Bajo la apariencia sencilla de una copla popular, Machado formula una auténtica filosofía de la existencia: no existe un destino prefijado esperando ser descubierto; la vida y el sentido se construyen en el propio acto de avanzar. Al mirar atrás, solo vemos la senda que nunca volveremos a pisar.',
    devices: [
      {
        name: 'Metáfora existencial (homo viator)',
        excerpt: 'no hay camino, / se hace camino al andar',
        explanation:
          'Renueva el tópico clásico de la vida como viaje, sustituyendo la ruta predeterminada por la libertad creadora.',
      },
      {
        name: 'Políptoton',
        excerpt: 'Caminante... camino... camino',
        explanation:
          'Varía la misma raíz léxica para fundir al sujeto que camina con el trayecto mismo.',
      },
    ],
    authorBio:
      'Poeta sevillano y profesor de francés en Soria y Segovia. Su voz sobria, meditativa y entrañable buscó siempre «la palabra esencial en el tiempo». Murió en el exilio en Collioure en 1939.',
    historicalContext:
      'Incluido en «Campos de Castilla» (1912), obra en la que Machado miró el paisaje castellano con afecto y lucidez crítica en la España posterior al desastre del 98.',
    intertextuality: [
      {
        targetId: 'friedrich-caminante',
        relation: 'dialoga_con',
        note: 'El caminante frente a lo abierto conecta la serenidad de Machado con la inmensidad romántica de Friedrich.',
      },
      {
        targetId: 'nietzsche-zarathustra',
        relation: 'dialoga_con',
        note: 'Ambos rechazan caminos heredados y llaman a crear el propio sendero.',
      },
    ],
    tags: ['España', 'Generación del 98', 'Existencia', 'Sencillez', 'Tiempo'],
  },
  {
    id: 'unamuno-sentimiento-tragico',
    discipline: 'filosofia',
    language: 'es',
    region: 'espana',
    title: 'Del sentimiento trágico de la vida',
    author: 'Miguel de Unamuno',
    authorLifespan: '1864–1936',
    year: '1913',
    movement: 'Existencialismo hispánico · Generación del 98',
    quote:
      'El hombre de carne y hueso, el que nace, sufre y muere —sobre todo muere—, el que come y bebe y juega y duerme y piensa y quiere: el hombre que se ve y a quien se oye, el hermano, el verdadero hermano.',
    explanation:
      'Unamuno abre su obra filosófica más importante rebelándose contra las abstracciones frías de la filosofía académica. El verdadero sujeto del pensamiento no es un «yo trascendental» ni un concepto puro, sino la persona concreta que tiene hambre, miedo a morir y deseo de eternidad. La razón y el corazón viven en tensión irreconciliable, y de esa lucha nace la autenticidad.',
    devices: [
      {
        name: 'Polisíndeton vital',
        excerpt: 'come y bebe y juega y duerme y piensa y quiere',
        explanation:
          'Encadena verbos cotidianos con la conjunción "y" para enfatizar la plenitud concreta e indivisible de estar vivo.',
      },
      {
        name: 'Inciso dramático',
        excerpt: '—sobre todo muere—',
        explanation:
          'Interrumpe la enumeración para clavar en el centro el aguijón trágico de la finitud humana.',
      },
    ],
    authorBio:
      'Filósofo, novelista, poeta y rector de la Universidad de Salamanca. Pionero del existencialismo europeo antes de Sartre y Camus, defendió siempre la duda viva frente al dogma.',
    historicalContext:
      'Publicado en 1913, en vísperas de la Primera Guerra Mundial, cuando la fe ciega en el progreso positivista comenzaba a resquebrajarse en toda Europa.',
    intertextuality: [
      {
        targetId: 'juan-montalvo-siete-tratados',
        relation: 'responde_a',
        note: 'Unamuno leyó con fervor a Montalvo y compartió su pasión quijotesca por el ensayo combativo.',
      },
      {
        targetId: 'vallejo-heraldos-negros',
        relation: 'dialoga_con',
        note: 'La angustia de carne y hueso en Unamuno vibra en la misma frecuencia que el desamparo de Vallejo.',
      },
    ],
    tags: ['España', 'Existencialismo', 'Mortalidad', 'Humanismo', 'Ensayo'],
  },
  {
    id: 'zambrano-claros-del-bosque',
    discipline: 'filosofia',
    language: 'es',
    region: 'espana',
    title: 'Claros del bosque',
    author: 'María Zambrano',
    authorLifespan: '1904–1991',
    year: '1977',
    movement: 'Razón poética · Filosofía española del exilio',
    quote:
      'El claro del bosque es un centro en el que no siempre es posible entrar; desde la linde se le mira y el aparecer de algunas huellas de animales no ayuda a dar ese paso. No hay que buscarlo.',
    explanation:
      'Discípula de Ortega y Gasset, María Zambrano propone una «razón poética» que no conquista la verdad a golpes de método agresivo, sino que aprende a recibirla en actitud de atención y escucha. El «claro del bosque» —imagen que dialoga con la Lichtung de Heidegger— es ese espacio luminoso que se abre cuando dejamos de forzar el pensamiento.',
    devices: [
      {
        name: 'Metáfora espacial del conocimiento',
        excerpt: 'El claro del bosque es un centro en el que no siempre es posible entrar',
        explanation:
          'Convierte el pensamiento en un paisaje natural donde la lucidez aparece como un claro entre la espesura.',
      },
      {
        name: 'Paradoja contemplativa',
        excerpt: 'No hay que buscarlo.',
        explanation:
          'Cierra con una sentencia breve que invierte la lógica productivista: ciertas verdades solo llegan cuando cesa la ansiedad de poseerlas.',
      },
    ],
    authorBio:
      'Filósofa y ensayista malagueña que vivió más de cuatro décadas en el exilio (México, Cuba, Puerto Rico, Roma, Ginebra). Fue la primera mujer en recibir el Premio Cervantes (1988).',
    historicalContext:
      'Escrito durante su exilio europeo y publicado en 1977, en los albores de la transición democrática española. Resume toda una vida dedicada a reconciliar filosofía y poesía.',
    intertextuality: [
      {
        targetId: 'heidegger-carta-humanismo',
        relation: 'dialoga_con',
        note: 'La metáfora del "claro del bosque" dialoga directamente con la Lichtung (claro del ser) de Heidegger, pero en clave poética y mística.',
      },
      {
        targetId: 'rilke-cartas-joven-poeta',
        relation: 'dialoga_con',
        note: 'Ambos defienden la paciencia y la escucha frente a la prisa por obtener respuestas inmediatas.',
      },
    ],
    tags: ['España', 'Razón poética', 'Contemplación', 'Exilio', 'Filosofía'],
  },
];
