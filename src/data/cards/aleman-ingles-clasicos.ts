import type { WorkCard } from '@/lib/schemas';

export const ALEMAN_INGLES_CLASICOS_CARDS: WorkCard[] = [
  {
    id: 'nietzsche-zarathustra',
    discipline: 'filosofia',
    language: 'de',
    originalLanguageLabel: 'Alemán',
    region: 'alemania',
    title: 'Also sprach Zarathustra (Así habló Zaratustra)',
    author: 'Friedrich Nietzsche',
    authorLifespan: '1844–1900',
    year: '1883',
    movement: 'Filosofía de la sospecha · Vitalismo',
    quote:
      'Man muss noch Chaos in sich haben, um einen tanzenden Stern gebären zu können.',
    translationEs:
      'Todavía hay que tener caos dentro de sí para poder dar a luz una estrella danzante.',
    explanation:
      'Nietzsche advierte contra el confort domesticado del «último hombre», aquel que evita todo conflicto y toda incertidumbre. La creación —en el arte, el pensamiento o la propia vida— exige aceptar el desorden interior, la tensión y el riesgo. Solo de esa energía indómita puede nacer algo luminoso y en movimiento.',
    devices: [
      {
        name: 'Antítesis creadora (Chaos / tanzender Stern)',
        excerpt: 'Chaos in sich haben / einen tanzenden Stern gebären',
        explanation:
          'Une el caos informe con la precisión astral y el baile, mostrando que el orden vivo nace de la tensión creativa.',
      },
      {
        name: 'Metáfora obstétrica (gebären)',
        excerpt: 'gebären zu können',
        explanation:
          'Usar el verbo "dar a luz" sugiere que las grandes ideas no se fabrican mecánicamente: se gestan con dolor y entrega.',
      },
    ],
    authorBio:
      'Filólogo clásico, filósofo y poeta alemán. Crítico radical de la moral heredada y la metafísica tradicional, escribió una filosofía aforística y musical que marcó todo el siglo XX.',
    historicalContext:
      'Escrito en los Alpes suizos (Sils-Maria) y la costa italiana entre 1883 y 1885, cuando la sociedad burguesa europea confiaba ciegamente en el progreso técnico y la respetabilidad conformista.',
    intertextuality: [
      {
        targetId: 'machado-caminante',
        relation: 'dialoga_con',
        note: 'Ambos rechazan la ruta ya trazada y defienden la invención personal del sentido.',
      },
      {
        targetId: 'goethe-fausto',
        relation: 'responde_a',
        note: 'Nietzsche admiraba en Goethe la síntesis de impulso dionisíaco y disciplina creadora.',
      },
    ],
    tags: ['Alemania', 'Creación', 'Caos', 'Aforismo', 'Vitalismo'],
  },
  {
    id: 'rilke-cartas-joven-poeta',
    discipline: 'poesia',
    language: 'de',
    originalLanguageLabel: 'Alemán',
    region: 'alemania',
    title: 'Briefe an einen jungen Dichter (Cartas a un joven poeta)',
    author: 'Rainer Maria Rilke',
    authorLifespan: '1875–1926',
    year: '1903',
    movement: 'Lírica moderna en lengua alemana',
    quote:
      'Man muss die Fragen selbst lieb haben, wie verschlossene Stuben und wie Bücher, die in einer sehr fremden Sprache geschrieben sind.',
    translationEs:
      'Hay que amar las preguntas mismas, como habitaciones cerradas y como libros escritos en una lengua muy extranjera.',
    explanation:
      'En su cuarta carta al joven cadete Franz Xaver Kappus, Rilke ofrece uno de los consejos más sabios sobre la madurez intelectual: no te apresures a exigir respuestas definitivas cuando todavía no puedes vivirlas. «Vive ahora las preguntas» significa habitar la incertidumbre con paciencia hasta que, sin darte cuenta, entres en la respuesta.',
    devices: [
      {
        name: 'Doble símil arquitectónico y libresco',
        excerpt: 'wie verschlossene Stuben und wie Bücher, die in einer sehr fremden Sprache geschrieben sind',
        explanation:
          'Compara las preguntas sin respuesta con cuartos cerrados y libros en lenguas desconocidas: no son fracasos, sino promesas de descubrimiento futuro.',
      },
    ],
    authorBio:
      'Poeta nacido en Praga y ciudadano espiritual de Europa. Autor de las «Elegías de Duino» y los «Sonetos a Orfeo», transformó la atención silenciosa hacia las cosas cotidianas en una poética trascendente.',
    historicalContext:
      'Escritas entre 1903 y 1908 durante sus viajes entre París (donde fue secretario de Rodin), Roma y Suecia, en el tránsito de la Europa fin-de-siècle hacia la modernidad.',
    intertextuality: [
      {
        targetId: 'zambrano-claros-del-bosque',
        relation: 'dialoga_con',
        note: 'Comparte la ética de la espera paciente y la escucha frente a la prisa por poseer certezas.',
      },
      {
        targetId: 'pizarnik-arbol-de-diana',
        relation: 'dialoga_con',
        note: 'La soledad fértil del poeta como condición para escuchar la voz auténtica.',
      },
    ],
    tags: ['Alemania', 'Cartas', 'Paciencia', 'Preguntas', 'Vocación'],
  },
  {
    id: 'goethe-fausto',
    discipline: 'literatura',
    language: 'de',
    originalLanguageLabel: 'Alemán',
    region: 'alemania',
    title: 'Faust I (Fausto)',
    author: 'Johann Wolfgang von Goethe',
    authorLifespan: '1749–1832',
    year: '1808',
    movement: 'Sturm und Drang · Clasicismo de Weimar',
    quote:
      'Zwei Seelen wohnen, ach! in meiner Brust,\nDie eine will sich von der andern trennen.',
    translationEs:
      '¡Dos almas habitan, ay, en mi pecho!\nLa una quiere separarse de la otra.',
    explanation:
      'Fausto confiesa a su discípulo Wagner la escisión fundamental del ser humano moderno: una parte de él se aferra con deseo terrenal al mundo sensible, mientras la otra aspira a elevarse hacia lo absoluto y el conocimiento puro. No es un defecto que deba curarse, sino el motor mismo del drama humano.',
    devices: [
      {
        name: 'Personificación del conflicto interior',
        excerpt: 'Zwei Seelen wohnen... Die eine will sich von der andern trennen',
        explanation:
          'Presenta la contradicción psicológica como dos huéspedes incompatibles que comparten la misma morada.',
      },
      {
        name: 'Interjección lírica (ach!)',
        excerpt: 'wohnen, ach! in meiner Brust',
        explanation:
          'El suspiro interrumpe el verso para revelar que la dualidad no es una teoría abstracta, sino una herida íntima.',
      },
    ],
    authorBio:
      'Poeta, dramaturgo, novelista y científico alemán. Figura cumbre de la cultura europea, trabajó en «Fausto» durante casi sesenta años de su vida.',
    historicalContext:
      'Publicada la primera parte en 1808, en plena Europa napoleónica y en la transición entre la Ilustración racionalista y el impulso apasionado del Romanticismo.',
    intertextuality: [
      {
        targetId: 'nietzsche-zarathustra',
        relation: 'influye_en',
        note: 'La tensión fáustica entre límite humano y anhelo creador atraviesa toda la obra de Nietzsche.',
      },
      {
        targetId: 'friedrich-caminante',
        relation: 'dialoga_con',
        note: 'Expresa el mismo anhelo romántico alemán (Sehnsucht) frente a lo infinito.',
      },
    ],
    tags: ['Alemania', 'Teatro', 'Dualidad', 'Romanticismo', 'Conocimiento'],
  },
  {
    id: 'kafka-ante-la-ley',
    discipline: 'literatura',
    language: 'de',
    originalLanguageLabel: 'Alemán',
    region: 'alemania',
    title: 'Vor dem Gesetz (Ante la ley)',
    author: 'Franz Kafka',
    authorLifespan: '1883–1924',
    year: '1915',
    movement: 'Modernismo centroeuropeo',
    quote:
      'Hier konnte niemand sonst Einlass erhalten, denn dieser Eingang war nur für dich bestimmt. Ich gehe jetzt und schließe ihn.',
    translationEs:
      'Aquí nadie más podía entrar, pues esta entrada estaba destinada solo para ti. Ahora voy a cerrarla.',
    explanation:
      'En esta célebre parábola incluida luego en «El proceso», un hombre del campo pasa toda su vida esperando permiso frente a una puerta abierta custodiada por un guardián. Justo antes de morir, descubre que la entrada era exclusivamente suya. Kafka deja abierta la pregunta inquietante: ¿nos detiene el poder externo o nuestra propia obediencia paralizada?',
    devices: [
      {
        name: 'Parábola abierta / Ironía trágica',
        excerpt: 'dieser Eingang war nur für dich bestimmt. Ich gehe jetzt und schließe ihn.',
        explanation:
          'Invierte en la última línea el sentido de toda la espera: la puerta nunca estuvo cerrada hasta el instante en que ya es demasiado tarde.',
      },
    ],
    authorBio:
      'Escritor judío de lengua alemana nacido en Praga. Doctor en derecho y empleado en una compañía de seguros, retrató como nadie la alienación, la culpa y los laberintos burocráticos del siglo XX.',
    historicalContext:
      'Escrita en diciembre de 1914, al inicio de la Primera Guerra Mundial, en el ocaso del Imperio austrohúngaro, cuando las instituciones parecían cada vez más opacas e inescrutables.',
    intertextuality: [
      {
        targetId: 'pablo-palacio-antropofago',
        relation: 'dialoga_con',
        note: 'Ambos usan la claridad lógica y burocrática para exponer lo absurdo de las convenciones humanas.',
      },
      {
        targetId: 'borges-aleph',
        relation: 'influye_en',
        note: 'Borges tradujo y analizó a Kafka, celebrando cómo inventa precursores y paradojas del infinito.',
      },
    ],
    tags: ['Alemania', 'Praga', 'Parábola', 'Absurdo', 'Libertad'],
  },
  {
    id: 'heidegger-carta-humanismo',
    discipline: 'filosofia',
    language: 'de',
    originalLanguageLabel: 'Alemán',
    region: 'alemania',
    title: 'Brief über den Humanismus (Carta sobre el humanismo)',
    author: 'Martin Heidegger',
    authorLifespan: '1889–1976',
    year: '1947',
    movement: 'Fenomenología · Ontología',
    quote:
      'Die Sprache ist das Haus des Seins. In ihrer Behausung wohnt der Mensch.',
    translationEs:
      'El lenguaje es la casa del ser. En su morada habita el ser humano.',
    explanation:
      'Heidegger rompe con la idea instrumental de que el lenguaje es solo una herramienta para intercambiar información. Hablar y nombrar no son etiquetas pegadas a cosas ya terminadas: es el espacio mismo donde el mundo se nos vuelve comprensible y habitable. Por eso, cuidar las palabras —como hacen poetas y pensadores— es cuidar cómo habitamos la realidad.',
    devices: [
      {
        name: 'Metáfora arquitectónica',
        excerpt: 'das Haus des Seins / In ihrer Behausung wohnt der Mensch',
        explanation:
          'Transforma el lenguaje de un mero instrumento técnico en una morada que nos acoge y da sentido.',
      },
    ],
    authorBio:
      'Filósofo alemán, autor de «Ser y tiempo» (1927). Replanteó la pregunta por el sentido del ser y ejerció una influencia decisiva —aunque también polémica por su vínculo inicial con el nazismo— en la filosofía europea.',
    historicalContext:
      'Escrita en 1946–1947 en una Alemania devastada tras la Segunda Guerra Mundial, como respuesta al existencialismo humanista de Jean-Paul Sartre.',
    intertextuality: [
      {
        targetId: 'zambrano-claros-del-bosque',
        relation: 'influye_en',
        note: 'María Zambrano dialoga con la ontología poética de Heidegger y su noción de "claro" (Lichtung).',
      },
      {
        targetId: 'borges-aleph',
        relation: 'dialoga_con',
        note: 'Mientras Heidegger ve el lenguaje como morada del ser, Borges explora su dramática insuficiencia frente al infinito.',
      },
    ],
    tags: ['Alemania', 'Lenguaje', 'Ser', 'Ontología', 'Poesía'],
  },
  {
    id: 'benjamin-angel-historia',
    discipline: 'filosofia',
    language: 'de',
    originalLanguageLabel: 'Alemán',
    region: 'alemania',
    title: 'Über den Begriff der Geschichte (Tesis IX — El ángel de la historia)',
    author: 'Walter Benjamin',
    authorLifespan: '1892–1940',
    year: '1940',
    movement: 'Teoría crítica · Filosofía de la historia',
    quote:
      'Ein Sturm weht vom Paradiese her... Dieser Sturm treibt ihn unaufhaltsam in die Zukunft, der er den Rücken kehrt, während der Trümmerhaufen vor ihm zum Himmel wächst. Das, was wir den Fortschritt nennen, ist dieser Sturm.',
    translationEs:
      'Un huracán sopla desde el paraíso... Este huracán lo empuja irresistiblemente hacia el futuro, al cual da la espalda, mientras el cúmulo de ruinas crece ante él hasta el cielo. Eso que llamamos progreso es ese huracán.',
    explanation:
      'Inspirado en la acuarela «Angelus Novus» de Paul Klee, Benjamin desmonta el mito optimista de que la historia avanza linealmente hacia algo mejor. El ángel mira hacia atrás, viendo una sola catástrofe que acumula ruinas sobre ruinas; quisiera detenerse y recomponer lo roto, pero el viento del «progreso» lo arrastra sin piedad.',
    devices: [
      {
        name: 'Alegoría ecfrástica',
        excerpt: 'Dieser Sturm treibt ihn unaufhaltsam in die Zukunft... Das, was wir den Fortschritt nennen, ist dieser Sturm.',
        explanation:
          'Parte de una obra visual (Paul Klee) para construir una poderosa alegoría filosófica que subvierte la palabra "progreso".',
      },
    ],
    authorBio:
      'Filósofo, crítico literario y traductor judío-alemán. Pensador inclasificable del arte, la memoria y la ciudad moderna, murió en Portbou en 1940 huyendo de la persecución nazi.',
    historicalContext:
      'Redactadas en París en la primavera de 1940, ante el pacto germano-soviético y el avance del fascismo en Europa. Constituyen su testamento filosófico.',
    intertextuality: [
      {
        targetId: 'bolivar-echeverria-barroco',
        relation: 'influye_en',
        note: 'Bolívar Echeverría tradujo estas tesis al español y construyó su crítica de la modernidad sobre esta visión de la historia.',
      },
      {
        targetId: 'cesar-davila-boletin',
        relation: 'dialoga_con',
        note: 'El poema de Dávila Andrade rescata precisamente las voces enterradas bajo las ruinas de la historia colonial.',
      },
    ],
    tags: ['Alemania', 'Historia', 'Progreso', 'Memoria', 'Teoría crítica'],
  },
  {
    id: 'shakespeare-tempestad',
    discipline: 'literatura',
    language: 'en',
    originalLanguageLabel: 'Inglés',
    region: 'anglosajon',
    title: 'The Tempest (La tempestad, IV.1)',
    author: 'William Shakespeare',
    authorLifespan: '1564–1616',
    year: '1611',
    movement: 'Teatro isabelino · Renacimiento inglés',
    quote:
      'We are such stuff\nAs dreams are made on; and our little life\nIs rounded with a sleep.',
    translationEs:
      'Estamos hechos de la misma materia\nde la que están tejidos los sueños; y nuestra breve vida\nestá rodeada de sueño.',
    explanation:
      'Próspero, el mago que acaba de disolver una visión teatral ante los jóvenes enamorados, extiende la metáfora al universo entero: los palacios, los templos, el gran globo terráqueo y nosotros mismos somos tan fugaces como una representación escénica. Lejos del cinismo, esa fragilidad invita a la compasión y al asombro.',
    devices: [
      {
        name: 'Metáfora onírica (theatrum mundi)',
        excerpt: 'We are such stuff / As dreams are made on',
        explanation:
          'Iguala la sustancia de la vida humana con la textura impalpable de los sueños y del teatro.',
      },
      {
        name: 'Eufemismo circular',
        excerpt: 'our little life / Is rounded with a sleep',
        explanation:
          'Envuelve la existencia entre el sueño previo al nacer y el sueño de la muerte, suavizando el vértigo de la finitud.',
      },
    ],
    authorBio:
      'Dramaturgo y poeta inglés de Stratford-upon-Avon. «La tempestad» suele leerse como su despedida simbólica de los escenarios, donde Próspero rompe su vara mágica.',
    historicalContext:
      'Escrita hacia 1611, en la época de los grandes viajes transatlánticos hacia América —de hecho, un naufragio en las Bermudas inspiró la isla de Próspero— y en pleno esplendor barroco europeo.',
    intertextuality: [
      {
        targetId: 'quevedo-amor-constante',
        relation: 'dialoga_con',
        note: 'Contemporáneos en el paso del siglo XVI al XVII, ambos miran de frente la fugacidad de la existencia.',
      },
      {
        targetId: 'cervantes-quijote',
        relation: 'dialoga_con',
        note: 'Fallecidos en el mismo año (1616), fundaron la imaginación moderna donde ilusión y realidad se reflejan mutuamente.',
      },
    ],
    tags: ['Inglés', 'Teatro', 'Sueño', 'Fugacidad', 'Renacimiento'],
  },
  {
    id: 'eliot-cuatro-cuartetos',
    discipline: 'poesia',
    language: 'en',
    originalLanguageLabel: 'Inglés',
    region: 'anglosajon',
    title: 'Four Quartets — Little Gidding (Cuatro cuartetos)',
    author: 'T. S. Eliot',
    authorLifespan: '1888–1965',
    year: '1942',
    movement: 'Modernismo anglosajón',
    quote:
      'We shall not cease from exploration\nAnd the end of all our exploring\nWill be to arrive where we started\nAnd know the place for the first time.',
    translationEs:
      'No cesaremos en nuestra exploración,\ny el fin de todo nuestro explorar\nserá llegar al punto de donde partimos\ny conocer el lugar por primera vez.',
    explanation:
      'Eliot ofrece una imagen serena y luminosa del aprendizaje vital: viajar, leer y pensar no nos alejan de nuestro origen, sino que transforman nuestra mirada. Volver al punto de partida después de haber recorrido el mundo permite ver con ojos nuevos lo que siempre estuvo frente a nosotros.',
    devices: [
      {
        name: 'Paradoja del retorno',
        excerpt: 'arrive where we started / And know the place for the first time',
        explanation:
          'Contrapone la familiaridad del origen con la novedad absoluta del descubrimiento, mostrando que el verdadero viaje es interior.',
      },
      {
        name: 'Políptoton rítmico',
        excerpt: 'exploration / exploring',
        explanation:
          'Pasa del sustantivo al gerundio para subrayar que buscar es un proceso continuo, no un objeto acabado.',
      },
    ],
    authorBio:
      'Poeta, dramaturgo y crítico nacido en Estados Unidos y nacionalizado británico, Premio Nobel de Literatura en 1948. Tras la fragmentación de «La tierra baldía», alcanzó una serenidad musical y filosófica en «Cuatro cuartetos».',
    historicalContext:
      '«Little Gidding» se publicó en 1942 en plena Segunda Guerra Mundial, durante los bombardeos sobre Londres (el Blitz), donde Eliot hacía guardias nocturnas como vigía de incendios.',
    intertextuality: [
      {
        targetId: 'octavio-paz-piedra-de-sol',
        relation: 'dialoga_con',
        note: 'Dos grandes poemas del siglo XX estructurados alrededor del tiempo circular y la revelación del instante.',
      },
      {
        targetId: 'machado-caminante',
        relation: 'dialoga_con',
        note: 'Conversa con el caminar como forma de conocimiento y transformación personal.',
      },
    ],
    tags: ['Inglés', 'Tiempo', 'Viaje', 'Conocimiento', 'Modernismo'],
  },
  {
    id: 'woolf-las-olas',
    discipline: 'literatura',
    language: 'en',
    originalLanguageLabel: 'Inglés',
    region: 'anglosajon',
    title: 'The Waves (Las olas)',
    author: 'Virginia Woolf',
    authorLifespan: '1882–1941',
    year: '1931',
    movement: 'Modernismo · Flujo de conciencia',
    quote:
      'I am rooted, but I flow.',
    translationEs:
      'Estoy arraigado, pero fluyo.',
    explanation:
      'Pronunciada por Bernard en el monólogo final de «Las olas», esta frase de seis palabras condensa la identidad humana según Virginia Woolf: no somos una estatua fija ni tampoco puro caos disperso. Tenemos memoria, cuerpo y raíces, pero a la vez cambiamos incesantemente como el agua.',
    devices: [
      {
        name: 'Antítesis minimalista',
        excerpt: 'rooted / flow',
        explanation:
          'Dos imágenes elementales —la raíz terrestre y la corriente fluvial— coexisten en una sola respiración.',
      },
    ],
    authorBio:
      'Novelista y ensayista británica, figura central del Grupo de Bloomsbury y pionera del ensayo feminista («Una habitación propia»). Renovó radicalmente la novela explorando la textura fugaz del tiempo interior.',
    historicalContext:
      'Publicada en 1931 en el periodo de entreguerras, cuando el psicoanálisis, la física relativista y la pintura posimpresionista transformaban la manera de entender la conciencia y el tiempo.',
    intertextuality: [
      {
        targetId: 'octavio-paz-piedra-de-sol',
        relation: 'dialoga_con',
        note: 'Resuena directamente con el "árbol bien plantado mas danzante" de Octavio Paz.',
      },
      {
        targetId: 'rulfo-pedro-paramo',
        relation: 'dialoga_con',
        note: 'Ambas novelas sustituyen la trama convencional por un coro de voces interiores.',
      },
    ],
    tags: ['Inglés', 'Identidad', 'Conciencia', 'Modernismo', 'Brevedad'],
  },
  {
    id: 'dickinson-esperanza',
    discipline: 'poesia',
    language: 'en',
    originalLanguageLabel: 'Inglés',
    region: 'anglosajon',
    title: '“Hope” is the thing with feathers (La esperanza es esa cosa con plumas)',
    author: 'Emily Dickinson',
    authorLifespan: '1830–1886',
    year: 'c. 1861',
    movement: 'Poesía estadounidense del siglo XIX',
    quote:
      '“Hope” is the thing with feathers —\nThat perches in the soul —\nAnd sings the tune without the words —\nAnd never stops — at all —',
    translationEs:
      'La «Esperanza» es esa cosa con plumas\nque se posa en el alma,\ny canta la melodía sin palabras,\ny nunca se detiene — en absoluto —.',
    explanation:
      'En lugar de definir la esperanza con grandilocuencia abstracta, Dickinson la encarna en un pequeño pájaro obstinado que canta incluso en medio de la tormenta sin pedir «ni una migaja» a cambio. Sus célebres guiones largos funcionan como pausas musicales de respiración y asombro.',
    devices: [
      {
        name: 'Metáfora sostenida (alegoría breve)',
        excerpt: 'the thing with feathers — / That perches in the soul',
        explanation:
          'Convierte una virtud abstracta en un ave tangible, ligera y resistente.',
      },
      {
        name: 'Puntuación expresiva (guiones)',
        excerpt: 'And never stops — at all —',
        explanation:
          'Los guiones suspenden el ritmo como silencios musicales que alargan el canto del ave.',
      },
    ],
    authorBio:
      'Poeta de Amherst (Massachusetts) que vivió gran parte de su vida retirada en su hogar, escribiendo casi mil ochocientos poemas breves y visionarios, publicados en su mayoría tras su muerte.',
    historicalContext:
      'Compuesto alrededor de 1861, al estallar la Guerra Civil estadounidense, durante el año más fecundo y volcánico de su escritura secreta.',
    intertextuality: [
      {
        targetId: 'jorge-carrera-andrade-microgramas',
        relation: 'dialoga_con',
        note: 'Comparte el don de descubrir una verdad espiritual en una criatura pequeña del mundo natural.',
      },
    ],
    tags: ['Inglés', 'Esperanza', 'Naturaleza', 'Metáfora', 'Brevedad'],
  },
  {
    id: 'seneca-brevedad-vida',
    discipline: 'filosofia',
    language: 'clasico',
    originalLanguageLabel: 'Latín (traducción al ES)',
    region: 'universal',
    title: 'Sobre la brevedad de la vida (De brevitate vitae)',
    author: 'Lucio Anneo Séneca',
    authorLifespan: '4 a. C. – 65 d. C.',
    year: 'c. 49 d. C.',
    movement: 'Estoicismo romano',
    quote:
      'No es que tengamos poco tiempo, sino que perdemos mucho. La vida es suficientemente larga, y se nos ha dado con generosidad para realizar las cosas más grandes, si toda ella se empleara bien.',
    explanation:
      'Séneca corrige la queja más repetida de la humanidad: el problema no es la brevedad biológica de nuestros años, sino la distracción con que los regalamos a urgencias ajenas, vanidades y postergaciones. El tiempo es el único bien cuya avaricia es honorable, porque nadie puede devolvérnoslo.',
    devices: [
      {
        name: 'Corrección retórica (correctio)',
        excerpt: 'No es que tengamos poco tiempo, sino que perdemos mucho.',
        explanation:
          'Desmonta un lugar común en una sola frase cortante para trasladar la responsabilidad del destino a nuestra atención.',
      },
    ],
    authorBio:
      'Filósofo estoico, dramaturgo y estadista nacido en Córdoba (Hispania romana). Preceptor de Nerón y autor de las «Cartas a Lucilio», escribió una filosofía práctica para aprender a vivir con serenidad.',
    historicalContext:
      'Escrito en la Roma imperial del siglo I, tras regresar de ocho años de exilio en Córcega, en una sociedad aristocrática obsesionada con el estatus y los negocios públicos.',
    intertextuality: [
      {
        targetId: 'quevedo-amor-constante',
        relation: 'influye_en',
        note: 'Quevedo fue un devoto lector y traductor de Séneca; el estoicismo español del Siglo de Oro bebe directamente de él.',
      },
      {
        targetId: 'pessoa-desasosiego',
        relation: 'contrasta_con',
        note: 'Frente a la disciplina serena del estoico, Pessoa abraza la melancolía inmóvil y el ensueño de lo no vivido.',
      },
    ],
    tags: ['Clásico', 'Estoicismo', 'Tiempo', 'Atención', 'Sabiduría'],
  },
  {
    id: 'pessoa-desasosiego',
    discipline: 'literatura',
    language: 'clasico',
    originalLanguageLabel: 'Portugués (traducción al ES)',
    region: 'universal',
    title: 'Libro del desasosiego',
    author: 'Fernando Pessoa (Bernardo Soares)',
    authorLifespan: '1888–1935',
    year: '1982 (póst.)',
    movement: 'Modernismo portugués',
    quote:
      'La literatura es la manera más agradable de ignorar la vida... y al mismo tiempo la única manera de sentirla entera sin que nos hiera su vulgaridad.',
    explanation:
      'A través de su semiheterónimo Bernardo Soares —un humilde ayudante de tenedor de libros en la Baixa de Lisboa—, Pessoa convierte un baúl de fragmentos en uno de los diarios filosóficos más íntimos del siglo XX. La imaginación no es fuga cobarde, sino un microscopio hipersensible para percibir los matices de la lluvia, la luz y la conciencia.',
    devices: [
      {
        name: 'Paradoja confesional',
        excerpt: 'ignorar la vida... y al mismo tiempo la única manera de sentirla entera',
        explanation:
          'Muestra la ambivalencia del contemplativo: se retira del ruido externo precisamente para percibir con más intensidad.',
      },
    ],
    authorBio:
      'Poeta y prosista lisboeta que se desdobló en múltiples heterónimos con biografías y estilos propios (Álvaro de Campos, Alberto Caeiro, Ricardo Reis, Bernardo Soares). Murió casi desconocido, dejando un baúl con más de 25.000 manuscritos.',
    historicalContext:
      'Escrito fragmentariamente entre 1913 y 1935 en la Lisboa de inicios del siglo XX, mientras Europa vivía revoluciones vanguardistas y crisis políticas.',
    intertextuality: [
      {
        targetId: 'borges-aleph',
        relation: 'dialoga_con',
        note: 'Ambos desdibujan la identidad del autor y convierten la biblioteca y la imaginación en patrias reales.',
      },
      {
        targetId: 'seneca-brevedad-vida',
        relation: 'contrasta_con',
        note: 'Contrasta el ideal activo del sabio estoico con la lucidez melancólica del paseante solitario.',
      },
    ],
    tags: ['Clásico', 'Lisboa', 'Identidad', 'Fragmento', 'Contemplación'],
  },
];
