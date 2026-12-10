import type { WorkCard } from '@/lib/schemas';

export const LECTURAS_MARTIN_CARDS: WorkCard[] = [
  {
    id: 'musso-teoria-del-manglar',
    discipline: 'literatura',
    language: 'es',
    region: 'ecuador',
    readingBadge: 'leyendo',
    title: 'Teoría del manglar',
    author: 'Luis Carlos Mussó',
    authorLifespan: '1970–',
    year: '2022',
    movement: 'Literatura ecuatoriana contemporánea · Narrativa y poética del estuario',
    quote:
      'El manglar no distingue del todo entre tierra firme y agua salada: sus raíces aéreas sostienen una memoria anfibia donde la ciudad, el río y el barro se entrelazan sin pedir permiso.',
    explanation:
      'En «Teoría del manglar», Mussó convierte el ecosistema del estuario guayaquileño en una poética y una forma de pensamiento: igual que las raíces entrecruzadas del mangle, la identidad y la literatura de la costa ecuatoriana crecen en la frontera móvil entre lo dulce y lo salado, la historia oficial y el rumor popular. Es una lectura perfecta para pensar el territorio como metáfora vital.',
    devices: [
      {
        name: 'Metáfora ecológica / rizomática',
        excerpt: 'raíces aéreas sostienen una memoria anfibia',
        explanation:
          'El manglar funciona como imagen del mestizaje cultural y narrativo: no una sola raíz vertical, sino una red viva que respira sobre la marea.',
      },
    ],
    authorBio:
      'Poeta, narrador y ensayista guayaquileño, ganador de varios premios nacionales e internacionales de poesía y narrativa. Su obra explora la ciudad portuaria, la memoria íntima y el diálogo entre lo lírico y lo ensayístico.',
    historicalContext:
      'Escrita en el Ecuador contemporáneo, en un momento en que la narrativa guayaquileña dialoga con la tradición del Grupo de Guayaquil (José de la Cuadra) desde una sensibilidad urbana, ecológica y posmoderna.',
    intertextuality: [
      {
        targetId: 'cuadra-los-sangurimas',
        relation: 'dialoga_con',
        note: 'Si José de la Cuadra creó la «teoría del matapalo» para pensar al montubio, Mussó propone el manglar como clave simbólica del estuario y la costa.',
      },
      {
        targetId: 'medardo-alma-en-los-labios',
        relation: 'dialoga_con',
        note: 'Comparte el paisaje emocional y literario de Guayaquil a un siglo de distancia.',
      },
    ],
    tags: ['Ecuador', 'Guayaquil', 'Manglar', 'Leyendo', 'Contemporánea'],
  },
  {
    id: 'cuadra-los-sangurimas',
    discipline: 'literatura',
    language: 'es',
    region: 'ecuador',
    readingBadge: 'leido',
    title: 'Los Sangurimas (Teoría del matapalo)',
    author: 'José de la Cuadra',
    authorLifespan: '1903–1941',
    year: '1934',
    movement: 'Grupo de Guayaquil · Realismo mágico temprano',
    quote:
      'El matapalo es árbol montubio. Recio, formidable, se hunde profundamente en el agro con sus raíces semejantes a garras. Sus troncos múltiples, gruesos y fornidos, se curvan en fantásticas posturas... Así es la familia Sangurima.',
    explanation:
      'Con la célebre «Teoría del matapalo» que abre la novela, José de la Cuadra funda una genealogía mítica del agro costeño ecuatoriano tres décadas antes de Macondo. El árbol matapalo —que crece abrazando y absorbiendo otros troncos— retrata la fuerza telúrica, contradictoria y desmesurada del patriarca Nicasio Sangurima y de la cultura montubia.',
    devices: [
      {
        name: 'Alegoría botánica (Teoría del matapalo)',
        excerpt: 'se hunde profundamente en el agro con sus raíces semejantes a garras',
        explanation:
          'Convierte un árbol real del trópico ecuatoriano en la arquitectura simbólica de toda la novela: tronco, ramas y descendencia.',
      },
      {
        name: 'Símil zoomórfico',
        excerpt: 'raíces semejantes a garras',
        explanation:
          'Otorga al paisaje vegetal una ferocidad viva que anticipa la violencia y tenacidad del clan.',
      },
    ],
    authorBio:
      'Abogado, ensayista y narrador guayaquileño, figura mayor del Grupo de Guayaquil («cinco como un puño»). Maestro del cuento y autor de «El montubio ecuatoriano», unió rigor sociológico con aliento mítico.',
    historicalContext:
      'Publicada en 1934 en Madrid, durante los años de auge del realismo social ecuatoriano, cuando los escritores jóvenes miraron por primera vez al campesino costeño y al indígena como protagonistas trágicos y complejos.',
    intertextuality: [
      {
        targetId: 'garcia-marquez-cien-anos',
        relation: 'influye_en',
        note: 'Anticipa en treinta años la saga familiar mítica, la hipérbole tropical y el realismo mágico que consagraría «Cien años de soledad».',
      },
      {
        targetId: 'musso-teoria-del-manglar',
        relation: 'influye_en',
        note: 'Abre la tradición ecuatoriana de pensar la identidad a partir de árboles y ecosistemas simbólicos.',
      },
      {
        targetId: 'icaza-chulla-romero',
        relation: 'dialoga_con',
        note: 'Mientras De la Cuadra retrata el universo montubio de la costa, Icaza radiografía la ciudad andina mestiza de Quito.',
      },
    ],
    tags: ['Ecuador', 'Grupo de Guayaquil', 'Matapalo', 'Realismo mágico', 'Novela'],
  },
  {
    id: 'icaza-chulla-romero',
    discipline: 'literatura',
    language: 'es',
    region: 'ecuador',
    readingBadge: 'leido',
    title: 'El Chulla Romero y Flores',
    author: 'Jorge Icaza',
    authorLifespan: '1906–1978',
    year: '1958',
    movement: 'Narrativa ecuatoriana del siglo XX · Indigenismo y mestizaje urbano',
    quote:
      'Entre el orgullo prestado del apellido paterno y la ternura negada de la sangre materna, el Chulla camina por Quito disfrazando su herida con ingenio y apariencia.',
    explanation:
      'A diferencia de «Huasipungo», aquí Icaza construye una novela psicológica y urbana magistral sobre el mestizaje en el Quito de mediados del siglo XX. Luis Alfonso Romero y Flores —el «chulla»— vive desgarrado entre dos mundos sociales hasta descubrir que su dignidad real no está en fingir linaje, sino en aceptar con valentía quién es.',
    devices: [
      {
        name: 'Ironía social y picaresca andina',
        excerpt: 'disfrazando su herida con ingenio y apariencia',
        explanation:
          'Retoma la tradición del pícaro hispánico en clave quiteña para exhibir el racismo soterrado y el peso de las apariencias.',
      },
    ],
    authorBio:
      'Novelista, dramaturgo y diplomático quiteño, uno de los escritores ecuatorianos más traducidos del siglo XX. Su obra dio visibilidad internacional a las fracturas étnicas y sociales de los Andes.',
    historicalContext:
      'Publicada en 1958, cuando Quito crecía como ciudad burocrática y las clases medias mestizas lidiaban con las jerarquías heredadas de la colonia.',
    intertextuality: [
      {
        targetId: 'bolivar-echeverria-barroco',
        relation: 'dialoga_con',
        note: 'El drama identitario del Chulla ilustra en carne viva las tensiones del mestizaje latinoamericano que teorizó Bolívar Echeverría.',
      },
      {
        targetId: 'cuadra-los-sangurimas',
        relation: 'dialoga_con',
        note: 'Dos retratos complementarios del Ecuador profundo: la Sierra urbana mestiza y la Costa montubia.',
      },
    ],
    tags: ['Ecuador', 'Quito', 'Mestizaje', 'Identidad', 'Novela'],
  },
  {
    id: 'zurita-montana-paisaje-mensaje',
    discipline: 'filosofia',
    language: 'es',
    region: 'ecuador',
    readingBadge: 'leido',
    title: 'Montaña: paisaje y mensaje',
    author: 'Fabián Zurita',
    authorLifespan: '1938–2021',
    year: '1999',
    movement: 'Literatura de montaña y ensayo filosófico andino',
    quote:
      'No se conquista una cumbre: uno asciende para despojarse de lo superfluo, escuchar el silencio del glaciar y regresar al valle con otra medida del tiempo y de sí mismo.',
    explanation:
      'Fabián Zurita convirtió el andinismo ecuatoriano en una escuela de ética, contemplación y amistad. En sus páginas sobre el Chimborazo, el Cotopaxi y el Antisana, la montaña deja de ser un trofeo deportivo para volverse un maestro silencioso que enseña humildad, templanza y respeto por la vida.',
    devices: [
      {
        name: 'Inversión de metáfora (conquista vs. despojo)',
        excerpt: 'No se conquista una cumbre: uno asciende para despojarse de lo superfluo',
        explanation:
          'Desmonta el lenguaje bélico del alpinismo para reemplazarlo por una ética contemplativa de aprendizaje interior.',
      },
    ],
    authorBio:
      'Legendario andinista, periodista, escritor y fotógrafo ecuatoriano, referente de generaciones de montañistas en los Andes. Narró con rigor y poesía la relación espiritual entre el ser humano y las altas cumbres del Ecuador.',
    historicalContext:
      'Fruto de décadas de expediciones en la Avenida de los Volcanes del Ecuador y los Andes sudamericanos, donde el andinismo pasó de hazaña técnica a cultura de preservación y filosofía de vida.',
    intertextuality: [
      {
        targetId: 'friedrich-caminante',
        relation: 'dialoga_con',
        note: 'Comparte la experiencia de lo sublime ante el mar de nubes y las cumbres solitarias.',
      },
      {
        targetId: 'pinto-indios-quito',
        relation: 'dialoga_con',
        note: 'Continúa el diálogo espiritual y visual del Ecuador con sus volcanes tutelares.',
      },
    ],
    tags: ['Ecuador', 'Andes', 'Montaña', 'Contemplación', 'Ética'],
  },
  {
    id: 'rodriguez-moreno-tanto-todo',
    discipline: 'literatura',
    language: 'es',
    region: 'ecuador',
    readingBadge: 'leido',
    title: 'Tanto todo · Férreos ejércitos construirán el abismo',
    author: 'Felipe Rodríguez Moreno',
    authorLifespan: '1982–',
    year: '2018 / 2021',
    movement: 'Ensayo y narrativa ecuatoriana contemporánea',
    quote:
      'Escribimos para nombrar el abismo antes de que nos devore, sabiendo que incluso en el exceso de «tanto todo» el ser humano busca una grieta de lucidez y verdad.',
    explanation:
      'Desde la sensibilidad contemporánea del Ecuador, Felipe Rodríguez Moreno combina filo ensayístico, conciencia jurídica y pulso literario para interrogar el poder, el desengaño y las pasiones humanas. El eco explícito de José Hierro en «Tanto todo» enlaza su escritura con la poesía española del siglo XX sobre la fugacidad.',
    devices: [
      {
        name: 'Alusión intertextual directa',
        excerpt: 'Tanto todo',
        explanation:
          'Evoca el verso final del soneto «Vida» de José Hierro («después de tanto todo para nada»), tendiendo un puente inmediato con la elegía española.',
      },
      {
        name: 'Metáfora bélica-existencial',
        excerpt: 'Férreos ejércitos construirán el abismo',
        explanation:
          'Condensa la paradoja de cómo las fuerzas rígidas del poder y la ambición edifican precisamente su propio vacío.',
      },
    ],
    authorBio:
      'Abogado penalista, columnista y escritor quiteño. Su obra transita entre el ensayo crítico, la narrativa y la reflexión sobre la condición humana en el Ecuador actual.',
    historicalContext:
      'Escrita en el Ecuador de las últimas dos décadas, marcado por intensos debates institucionales, polarización y una renovación del ensayo literario joven.',
    intertextuality: [
      {
        targetId: 'hierro-vida',
        relation: 'responde_a',
        note: 'El título «Tanto todo» dialoga directamente con el célebre cierre del poema «Vida» de José Hierro.',
      },
      {
        targetId: 'juan-montalvo-siete-tratados',
        relation: 'dialoga_con',
        note: 'Hereda la tradición ecuatoriana del escritor-ensayista que combina cultura literaria y mirada crítica sobre la esfera pública.',
      },
    ],
    tags: ['Ecuador', 'Contemporánea', 'Abismo', 'Ensayo', 'Poder'],
  },
  {
    id: 'sabato-el-tunel',
    discipline: 'literatura',
    language: 'es',
    region: 'latinoamerica',
    readingBadge: 'leido',
    title: 'El túnel',
    author: 'Ernesto Sabato',
    authorLifespan: '1911–2011',
    year: '1948',
    movement: 'Existencialismo latinoamericano · Novela psicológica',
    quote:
      'En todo caso había un solo túnel, oscuro y solitario: el mío, el túnel en que había transcurrido mi infancia, mi juventud, toda mi vida.',
    explanation:
      'Juan Pablo Castel —pintor lúcido y obsesivo— confiesa desde la primera línea que mató a María Iribarne, la única persona que parecía haber comprendido una pequeña ventanita en uno de sus cuadros. Sabato transforma una confesión criminal en una exploración feroz de la incomunicación, los celos absolutos y la soledad del individuo moderno.',
    devices: [
      {
        name: 'Símbolo central (el túnel)',
        excerpt: 'había un solo túnel, oscuro y solitario: el mío',
        explanation:
          'El túnel materializa el aislamiento radical de la conciencia: creía caminar en paralelo con María, pero siempre estuvo encerrado en sí mismo.',
      },
      {
        name: 'Narrador no fiable en primera persona',
        excerpt: 'mi infancia, mi juventud, toda mi vida',
        explanation:
          'Al encerrarnos dentro de la lógica impecable y enfermiza de Castel, Sabato nos hace sentir el vértigo de la razón sin empatía.',
      },
    ],
    authorBio:
      'Físico nuclear devenido escritor y ensayista argentino, Premio Cervantes 1984. Abandonó la ciencia para indagar los abismos irracionales del alma humana en «El túnel», «Sobre héroes y tumbas» y «Abaddón el exterminador».',
    historicalContext:
      'Publicada en 1948 en Buenos Aires, elogiada de inmediato por Albert Camus y Thomas Mann. Pertenece al gran momento existencialista de la posguerra mundial.',
    intertextuality: [
      {
        targetId: 'camus-verano-invencible',
        relation: 'dialoga_con',
        note: 'Albert Camus recomendó personalmente la traducción de «El túnel» al francés por su parentesco con «El extranjero».',
      },
      {
        targetId: 'dostoievski-los-demonios',
        relation: 'responde_a',
        note: 'La psicología subterránea y obsesiva de Castel desciende directamente de los personajes febriles de Dostoievski.',
      },
    ],
    tags: ['Latinoamérica', 'Existencialismo', 'Soledad', 'Psicología', 'Novela'],
  },
  {
    id: 'garcia-marquez-cien-anos',
    discipline: 'literatura',
    language: 'es',
    region: 'latinoamerica',
    readingBadge: 'leido',
    title: 'Cien años de soledad',
    author: 'Gabriel García Márquez',
    authorLifespan: '1927–2014',
    year: '1967',
    movement: 'Boom latinoamericano · Realismo mágico',
    quote:
      'Muchos años después, frente al pelotón de fusilamiento, el coronel Aureliano Buendía había de recordar aquella tarde remota en que su padre lo llevó a conocer el hielo.',
    explanation:
      'En una sola oración maestra, García Márquez comprime pasado remoto, futuro inminente y memoria infantil. El hielo —algo trivial para un europeo— aparece en el calor de Macondo como un diamante prodigioso, inaugurando una épica donde la historia de América Latina gira en círculos de pasión, guerra y soledad.',
    devices: [
      {
        name: 'Prolepsis y analepsis simultáneas',
        excerpt: 'Muchos años después... había de recordar aquella tarde remota',
        explanation:
          'Salta hacia el futuro del pelotón para mirar desde allí hacia el pasado remoto, estableciendo desde la línea 1 el tiempo circular de Macondo.',
      },
      {
        name: 'Extrañamiento maravilloso',
        excerpt: 'lo llevó a conocer el hielo',
        explanation:
          'Presenta un fenómeno físico ordinario con el asombro sagrado de un milagro, esencia del realismo mágico.',
      },
    ],
    authorBio:
      'Periodista y novelista colombiano nacido en Aracataca, Premio Nobel de Literatura en 1982. Dio voz universal al Caribe y a la imaginación latinoamericana.',
    historicalContext:
      'Publicada en Buenos Aires en 1967, en el apogeo del Boom latinoamericano. Vendió su primera edición en días y cambió para siempre el mapa de la literatura mundial.',
    intertextuality: [
      {
        targetId: 'cuadra-los-sangurimas',
        relation: 'responde_a',
        note: 'Comparte la estirpe mítica y la desmesura tropical inauguradas en «Los Sangurimas» de José de la Cuadra.',
      },
      {
        targetId: 'rulfo-pedro-paramo',
        relation: 'responde_a',
        note: 'García Márquez confesó saberse «Pedro Páramo» de memoria: Comala le dio la llave tonal para fundar Macondo.',
      },
    ],
    tags: ['Latinoamérica', 'Boom', 'Realismo mágico', 'Memoria', 'Tiempo'],
  },
  {
    id: 'garcia-marquez-erendira',
    discipline: 'literatura',
    language: 'es',
    region: 'latinoamerica',
    readingBadge: 'leido',
    title: 'La increíble y triste historia de la cándida Eréndira y de su abuela desalmada',
    author: 'Gabriel García Márquez',
    authorLifespan: '1927–2014',
    year: '1972',
    movement: 'Realismo mágico · Fábula barroca',
    quote:
      'Eréndira estaba bañando a la abuela cuando empezó el viento de su desgracia.',
    explanation:
      'Con cadencia de cuento de hadas cruel y desierto caribeño, esta novela breve narra la explotación despiadada de una nieta por su abuela tras un incendio accidental. Leída en clave política y mítica, es también una alegoría feroz de la deuda eterna, la inocencia oprimida y la fuga desesperada hacia la libertad.',
    devices: [
      {
        name: 'Presagio atmosférico',
        excerpt: 'empezó el viento de su desgracia',
        explanation:
          'El viento del desierto de La Guajira se personifica como mensajero del destino trágico.',
      },
      {
        name: 'Hipérbole de fábula',
        excerpt: 'La increíble y triste historia...',
        explanation:
          'Desde el propio título imita los pliegos de cordel y romances populares para denunciar una injusticia real mediante la exageración mítica.',
      },
    ],
    authorBio:
      'Gabriel García Márquez escribió este relato originalmente como guion cinematográfico antes de transformarlo en una de sus prosas más musicales e hipnóticas.',
    historicalContext:
      'Publicada en 1972 tras el éxito arrollador de «Cien años de soledad», retomando una fugaz mención de Eréndira que ya aparecía en aquella novela.',
    intertextuality: [
      {
        targetId: 'garcia-marquez-cien-anos',
        relation: 'dialoga_con',
        note: 'Expande un personaje mencionado de paso en «Cien años de soledad», creando un universo interconectado.',
      },
    ],
    tags: ['Latinoamérica', 'Fábula', 'Libertad', 'Realismo mágico', 'Caribe'],
  },
  {
    id: 'puig-beso-mujer-arana',
    discipline: 'literatura',
    language: 'es',
    region: 'latinoamerica',
    readingBadge: 'leido',
    title: 'El beso de la mujer araña',
    author: 'Manuel Puig',
    authorLifespan: '1932–1990',
    year: '1976',
    movement: 'Pos-Boom · Novela dialógica y cultura pop',
    quote:
      '—¿Por qué no me contás otra película esta noche?\nEn la penumbra de la celda, narrar historias se convierte en la única forma de sobrevivir y de reconocerse en el otro.',
    explanation:
      'Dos presos comparten celda en Buenos Aires: Valentín, militante político rígido, y Molina, soñador que relata películas clásicas de Hollywood como una Sherezade moderna. Sin narrador omnisciente —solo diálogos, informes policiales y notas al pie—, Puig demuestra cómo la ternura y la ficción derrumban prejuicios ideológicos y de género.',
    devices: [
      {
        name: 'Relato enmarcado (efecto Sherezade)',
        excerpt: '¿Por qué no me contás otra película esta noche?',
        explanation:
          'Igual que en «Las mil y una noches», contar ficciones posterga el horror y transforma profundamente a quien escucha.',
      },
      {
        name: 'Polifonía sin narrador',
        excerpt: 'Diálogo puro + informes burocráticos',
        explanation:
          'Contrasta el lenguaje humano y afectivo de la celda con la frialdad mecánica de los partes policiales.',
      },
    ],
    authorBio:
      'Escritor argentino pionero en fundir la alta literatura con el melodrama, el cine clásico, el bolero y el psicoanálisis. Vivió exiliado en México, Brasil y Estados Unidos.',
    historicalContext:
      'Publicada en 1976, el mismo año del golpe militar en Argentina. Fue censurada por la dictadura y luego celebrada mundialmente en novela, teatro y cine.',
    intertextuality: [
      {
        targetId: 'cortazar-rayuela',
        relation: 'dialoga_con',
        note: 'Lleva aún más lejos la experimentación formal argentina, borrando al narrador tradicional.',
      },
      {
        targetId: 'willie-colon-palpable',
        relation: 'dialoga_con',
        note: 'Ambos reivindican la cultura popular (cine, bolero, salsa) como vehículo de verdad emocional profunda.',
      },
    ],
    tags: ['Latinoamérica', 'Cine', 'Diálogo', 'Ternura', 'Libertad'],
  },
  {
    id: 'becerra-algun-dia-hoy',
    discipline: 'literatura',
    language: 'es',
    region: 'latinoamerica',
    readingBadge: 'leido',
    title: 'Algún día, hoy',
    author: 'Ángela Becerra',
    authorLifespan: '1957–',
    year: '2019',
    movement: 'Novela histórica y emocional latinoamericana',
    quote:
      'La libertad de una mujer comienza el día en que deja de esperar permiso para pronunciar su propio nombre y decide elegir su destino.',
    explanation:
      'Inspirada en un hecho real ocurrido en la Colombia de 1920 —la primera huelga obrera liderada por mujeres en Bello, Antioquia, encabezada por Betsabé Espinal—, Ángela Becerra entrelaza dos vidas femeninas de clases opuestas para retratar cómo la sororidad y el arte abren grietas en una sociedad patriarcal.',
    devices: [
      {
        name: 'Contrapunto biográfico',
        excerpt: 'Dos voces femeninas frente a un mismo muro social',
        explanation:
          'Teje el relato en vidas paralelas para mostrar que el deseo de autonomía atraviesa todas las fronteras de clase.',
      },
    ],
    authorBio:
      'Escritora colombiana nacida en Cali, ganadora del Premio Fernando Lara 2019 por esta novela y autora de éxitos leídos en todo el mundo hispanohablante.',
    historicalContext:
      'Ambientada en la Colombia de inicios del siglo XX, en pleno despertar industrial textil y de las primeras luchas por los derechos laborales y femeninos en América Latina.',
    intertextuality: [
      {
        targetId: 'dolores-veintimilla-quejas',
        relation: 'dialoga_con',
        note: 'Resuena con el coraje de Dolores Veintimilla al alzar su voz contra las convenciones injustas de su tiempo.',
      },
    ],
    tags: ['Latinoamérica', 'Colombia', 'Memoria', 'Mujeres', 'Novela'],
  },
  {
    id: 'neuman-hablar-solos',
    discipline: 'literatura',
    language: 'es',
    region: 'latinoamerica',
    readingBadge: 'leido',
    title: 'Hablar solos',
    author: 'Andrés Neuman',
    authorLifespan: '1977–',
    year: '2012',
    movement: 'Narrativa hispanoamericana contemporánea',
    quote:
      'A veces hablamos solos no porque falte quien escuche, sino porque los libros y la memoria son la única manera de seguir conversando con quienes estamos a punto de perder.',
    explanation:
      'A través de tres voces íntimas —un niño que viaja en camión con su padre enfermo, el padre que graba recuerdos y la madre que lee diarios para sostener el duelo—, Neuman construye una novela delicada y luminosa sobre el amor familiar, la enfermedad y el consuelo de la palabra.',
    devices: [
      {
        name: 'Estructura coral en tres soliloquios',
        excerpt: 'Padre, madre e hijo hablando en paralelo',
        explanation:
          'Cada voz habla a solas, pero el lector percibe el eco invisible de amor que las une por encima del silencio.',
      },
    ],
    authorBio:
      'Escritor hispano-argentino (nacido en Buenos Aires y radicado en Granada), poeta, cuentista y novelista premiado con el Alfaguara por «El viajero del siglo».',
    historicalContext:
      'Publicada en 2012, parte de una generación de narradores que cruzan el Atlántico entre Latinoamérica y España explorando el duelo, los afectos y el lenguaje cotidiano.',
    intertextuality: [
      {
        targetId: 'woolf-las-olas',
        relation: 'dialoga_con',
        note: 'Utiliza el monólogo interior entrelazado para revelar la intimidad emocional de sus personajes.',
      },
    ],
    tags: ['Latinoamérica', 'España', 'Duelo', 'Familia', 'Lectura'],
  },
  {
    id: 'unamuno-niebla',
    discipline: 'literatura',
    language: 'es',
    region: 'espana',
    readingBadge: 'leido',
    title: 'Niebla',
    author: 'Miguel de Unamuno',
    authorLifespan: '1864–1936',
    year: '1914',
    movement: 'Generación del 98 · Nivola y metaficción',
    quote:
      '¿No ha de ser usted, don Miguel, también un ente de ficción, un sueño de Dios, que cuando Él despierte se morirá usted?',
    explanation:
      'En uno de los capítulos más audaces de la historia de la novela, el protagonista Augusto Pérez viaja a Salamanca para enfrentarse cara a cara con su propio autor, Miguel de Unamuno, y rogarle que no lo mate. Unamuno inventa la «nivola» para preguntar si nosotros mismos no somos personajes soñados luchando por existir.',
    devices: [
      {
        name: 'Metalepsis (ruptura del marco ficcional)',
        excerpt: 'Augusto interpela directamente a don Miguel',
        explanation:
          'El personaje salta fuera de su nivel narrativo para discutir de tú a tú con su creador, anticipando la metaficción posmoderna.',
      },
    ],
    authorBio:
      'Miguel de Unamuno trasladó a la ficción narrativa las mismas preguntas metafísicas sobre la inmortalidad y la conciencia que desarrolló en sus ensayos filosóficos.',
    historicalContext:
      'Publicada en 1914, un año después de «Del sentimiento trágico de la vida», rompiendo deliberadamente con las reglas del realismo decimonónico.',
    intertextuality: [
      {
        targetId: 'unamuno-sentimiento-tragico',
        relation: 'dialoga_con',
        note: 'Es el espejo narrativo de su filosofía: el hambre de no morir y la rebelión contra la nada.',
      },
      {
        targetId: 'cervantes-quijote',
        relation: 'responde_a',
        note: 'Lleva al extremo el juego cervantino en el que Don Quijote descubre que existe un libro sobre él.',
      },
      {
        targetId: 'borges-aleph',
        relation: 'influye_en',
        note: 'El sueño dentro del sueño de «Niebla» prefigura relatos borgeanos como «Las ruinas circulares».',
      },
    ],
    tags: ['España', 'Metaficción', 'Existencialismo', 'Nivola', 'Sueño'],
  },
  {
    id: 'montero-temblor',
    discipline: 'literatura',
    language: 'es',
    region: 'espana',
    readingBadge: 'leido',
    title: 'Temblor',
    author: 'Rosa Montero',
    authorLifespan: '1951–',
    year: '1990',
    movement: 'Fantasía filosófica española contemporánea',
    quote:
      'Todo lo que olvidamos desaparece del mundo: solo permanece vivo aquello que alguien se atreve a nombrar y recordar.',
    explanation:
      'En un mundo extraño amenazado por una niebla blanca que borra todo lo que deja de ser recordado, la joven Agua Fría emprende un viaje iniciático contra el poder teocrático y el miedo a la muerte. Rosa Montero usa la fantasía como fábula filosófica sobre la memoria, el lenguaje y la libertad.',
    devices: [
      {
        name: 'Alegoría de la niebla y el olvido',
        excerpt: 'solo permanece vivo aquello que alguien se atreve a nombrar',
        explanation:
          'Convierte el olvido en una fuerza física tangible que devora el paisaje, exaltando la memoria como resistencia.',
      },
    ],
    authorBio:
      'Periodista y novelista madrileña, Premio Nacional de las Letras Españolas. Su obra mezcla lucidez psicológica, humor y una poderosa imaginación simbólica.',
    historicalContext:
      'Publicada en 1990 tras la caída del Muro de Berlín, reflexionando sobre el fin de los dogmas rígidos, los totalitarismos y el miedo colectivo al cambio.',
    intertextuality: [
      {
        targetId: 'bradbury-fahrenheit-451',
        relation: 'dialoga_con',
        note: 'Ambas distopías coinciden en que preservar la memoria viva es el último refugio contra la aniquilación cultural.',
      },
      {
        targetId: 'gospodinov-tempestalidas',
        relation: 'dialoga_con',
        note: 'Dos novelas europeas donde la memoria y el olvido se convierten en protagonistas físicos.',
      },
    ],
    tags: ['España', 'Memoria', 'Fábula', 'Libertad', 'Distopía'],
  },
  {
    id: 'hierro-vida',
    discipline: 'poesia',
    language: 'es',
    region: 'espana',
    readingBadge: 'nota_personal',
    title: 'Vida',
    author: 'José Hierro',
    authorLifespan: '1922–2002',
    year: '1998',
    movement: 'Poesía española de posguerra · Cuaderno de Nueva York',
    quote:
      'Después de todo, todo ha sido nada,\na pesar de que un día lo fue todo.\nDespués de nada, o después de todo,\nsupe que todo no era más que nada.\n\nGrito: «¡todo!», y el eco dice «¡nada!».\nGrito «¡nada!», y el eco dice «¡todo!».\nAhora sé que la nada lo era todo,\ny todo era ceniza de la nada.\n\nNo queda nada de lo que fue nada.\n(Era ilusión lo que creía todo\ny que, en definitiva, era la nada).\n\nQué más da que la nada fuera nada\nsi más nada será, después de todo,\ndespués de tanto todo para nada.',
    explanation:
      'Uno de los sonetos más hipnóticos de la poesía contemporánea en español. Construido sobre el choque incesante de solo dos palabras —«todo» y «nada»—, reproduce el vértigo de mirar una vida entera en perspectiva: lo que parecía absoluto se disuelve en ceniza, pero el eco demuestra que ambos polos se pertenecen inseparablemente.',
    devices: [
      {
        name: 'Retruécano y quiasmo obsesivo (todo / nada)',
        excerpt: 'Grito: «¡todo!», y el eco dice «¡nada!». / Grito «¡nada!», y el eco dice «¡todo!».',
        explanation:
          'Invierte los términos en espejo para crear la sensación acústica de un eco existencial donde plenitud y vacío se confunden.',
      },
      {
        name: 'Aliteración y ritmo circular',
        excerpt: 'después de tanto todo para nada',
        explanation:
          'El golpe de las consonantes dentales («t-t-d-n-d») cierra el soneto con la gravedad definitiva de una sentencia barroca.',
      },
    ],
    authorBio:
      'Poeta madrileño criado en Santander, Premio Cervantes 1998. Encarcelado tras la Guerra Civil siendo adolescente, construyó una poesía musical, honesta y profundamente humana.',
    historicalContext:
      'Incluido en «Cuaderno de Nueva York» (1998), su gran libro de madurez escrito a los setenta y seis años, donde dialoga con Bach, Goya, la memoria y la vejez.',
    intertextuality: [
      {
        targetId: 'quevedo-amor-constante',
        relation: 'responde_a',
        note: 'La expresión «todo era ceniza de la nada» resuena directamente con el Barroco español de Quevedo y Góngora.',
      },
      {
        targetId: 'rodriguez-moreno-tanto-todo',
        relation: 'influye_en',
        note: 'Su verso final inspira directamente el título «Tanto todo» de Felipe Rodríguez Moreno.',
      },
    ],
    tags: ['España', 'Soneto', 'Todo y nada', 'Tiempo', 'Mis notas'],
  },
  {
    id: 'aleksievich-muchachos-zinc',
    discipline: 'literatura',
    language: 'clasico',
    originalLanguageLabel: 'Ruso (traducción al ES)',
    region: 'universal',
    readingBadge: 'leido',
    title: 'Los muchachos de zinc',
    author: 'Svetlana Aleksiévich',
    authorLifespan: '1948–',
    year: '1989',
    movement: 'Literatura polifónica · No ficción coral',
    quote:
      'No escribo sobre la guerra, sino sobre el ser humano en la guerra: lo que queda cuando se apagan los himnos y solo habla la voz rota de una madre o un soldado.',
    explanation:
      'Reuniendo centenares de entrevistas reales a soldados, enfermeras y madres soviéticas de la guerra de Afganistán (1979–1989), Aleksiévich desnuda la mentira épica de la propaganda estatal. El título alude a los ataúdes sellados de zinc en que regresaban los jóvenes: un monumento coral a la verdad y a la compasión.',
    devices: [
      {
        name: 'Novela de voces (polifonía documental)',
        excerpt: 'Coro de testimonios en primera persona',
        explanation:
          'La autora desaparece casi por completo para dejar que el ritmo, los silencios y las contradicciones del habla real construyan una tragedia griega moderna.',
      },
    ],
    authorBio:
      'Escritora y periodista bielorrusa, Premio Nobel de Literatura en 2015 «por sus escritos polifónicos, un monumento al sufrimiento y al coraje en nuestro tiempo».',
    historicalContext:
      'Publicada en 1989 en el ocaso de la Unión Soviética, rompiendo el silencio oficial sobre la intervención soviética en Afganistán.',
    intertextuality: [
      {
        targetId: 'cesar-davila-boletin',
        relation: 'dialoga_con',
        note: 'Ambos construyen un coro polifónico de testimonios para impedir que la historia oficial borre a las víctimas.',
      },
    ],
    tags: ['Clásico', 'Memoria', 'Testimonio', 'Guerra', 'Nobel'],
  },
  {
    id: 'bradbury-fahrenheit-451',
    discipline: 'literatura',
    language: 'en',
    originalLanguageLabel: 'Inglés',
    region: 'anglosajon',
    readingBadge: 'leido',
    title: 'Fahrenheit 451',
    author: 'Ray Bradbury',
    authorLifespan: '1920–2012',
    year: '1953',
    movement: 'Ciencia ficción distópica · Humanismo literario',
    quote:
      'You don’t have to burn books to destroy a culture. Just get people to stop reading them.',
    translationEs:
      'No hace falta quemar libros para destruir una cultura. Basta con lograr que la gente deje de leerlos.',
    explanation:
      'Bradbury imaginó un futuro donde los bomberos no apagan incendios sino que queman libros, pero la advertencia más lúcida de la novela no es solo la censura estatal: es la distracción voluntaria. Pantallas gigantes, ruido constante y prisa vacía vuelven incómoda la lectura lenta, porque leer obliga a detenerse y pensar.',
    devices: [
      {
        name: 'Ironía distópica (bomberos pirómanos)',
        excerpt: 'burn books / stop reading them',
        explanation:
          'Invierte el oficio protector del bombero para simbolizar cómo una sociedad puede destruir su propia memoria creyendo proteger su tranquilidad.',
      },
    ],
    authorBio:
      'Escritor estadounidense maestro del relato lírico y la ciencia ficción humanista («Crónicas marcianas», «Fahrenheit 451»). Defendió toda su vida las bibliotecas públicas como templos de libertad.',
    historicalContext:
      'Publicada en 1953 en plena Guerra Fría, el macartismo estadounidense y la irrupción masiva de la televisión en los hogares.',
    intertextuality: [
      {
        targetId: 'han-buen-entretenimiento',
        relation: 'influye_en',
        note: 'Anticipa con asombrosa precisión la crítica de Byung-Chul Han sobre una sociedad narcotizada por el entretenimiento continuo.',
      },
      {
        targetId: 'montero-temblor',
        relation: 'dialoga_con',
        note: 'Comparte la certeza de que una cultura sobrevive mientras alguien la memoriza y la lee.',
      },
    ],
    tags: ['Inglés', 'Distopía', 'Lectura', 'Censura', 'Atención'],
  },
  {
    id: 'sofocles-edipo-rey',
    discipline: 'literatura',
    language: 'clasico',
    originalLanguageLabel: 'Griego antiguo (traducción al ES)',
    region: 'universal',
    readingBadge: 'leido',
    title: 'Edipo Rey',
    author: 'Sófocles',
    authorLifespan: 'c. 496–406 a. C.',
    year: 'c. 429 a. C.',
    movement: 'Tragedia griega clásica',
    quote:
      '¡Ay de mí! ¡Qué terrible es saber cuando ningún provecho trae al que sabe!',
    explanation:
      'Aristóteles la consideró la tragedia perfecta. Edipo —el detective más tenaz de la antigüedad— investiga con pasión quién asesinó al rey Layo para salvar a Tebas de la peste, sin saber que el culpable que persigue es él mismo. Su grandeza trágica no está en haber fallado, sino en atreverse a mirar la verdad hasta el final.',
    devices: [
      {
        name: 'Ironía trágica',
        excerpt: 'El público sabe la verdad mucho antes que Edipo',
        explanation:
          'Cada maldición que Edipo lanza contra el asesino recae sobre su propia cabeza, generando una tensión dramática insuperable.',
      },
      {
        name: 'Anagnórisis (reconocimiento)',
        excerpt: '¡Qué terrible es saber cuando ningún provecho trae al que sabe!',
        explanation:
          'El instante en que Edipo pasa de la ignorancia al conocimiento total de su origen funda el concepto mismo de anagnórisis en la poética occidental.',
      },
    ],
    authorBio:
      'Uno de los tres grandes trágicos de la Atenas clásica junto a Esquilo y Eurípides. Renovó el teatro griego profundizando en la dignidad moral del individuo frente al destino.',
    historicalContext:
      'Representada en Atenas alrededor del 429 a. C., justo tras la gran peste que diezmó la ciudad durante la Guerra del Peloponeso.',
    intertextuality: [
      {
        targetId: 'kafka-ante-la-ley',
        relation: 'dialoga_con',
        note: 'Dos tragedias de la verdad tardía: tanto Edipo como el campesino de Kafka descubren el sentido de su destino cuando ya es irreversible.',
      },
      {
        targetId: 'dostoievski-los-demonios',
        relation: 'influye_en',
        note: 'La culpa, el destino y el autoengaño trágico atraviesan la novela psicológica rusa del siglo XIX.',
      },
    ],
    tags: ['Clásico', 'Tragedia', 'Grecia', 'Verdad', 'Destino'],
  },
  {
    id: 'han-buen-entretenimiento',
    discipline: 'filosofia',
    language: 'de',
    originalLanguageLabel: 'Alemán',
    region: 'alemania',
    readingBadge: 'leido',
    title: 'Gute Unterhaltung (Buen entretenimiento)',
    author: 'Byung-Chul Han',
    authorLifespan: '1959–',
    year: '2017',
    movement: 'Filosofía contemporánea en lengua alemana',
    quote:
      'Unterhaltung und Passion schließen einander nicht aus. Die tiefste Form der Unterhaltung ist das Spiel, das uns ganz verwandelt.',
    translationEs:
      'Entretenimiento y pasión no se excluyen mutuamente. La forma más profunda de entretenimiento es el juego que nos transforma por completo.',
    explanation:
      'En lugar de despreciar el entretenimiento de forma elitista, Byung-Chul Han rastrea su genealogía filosófica (desde la Pasión de Cristo hasta Kant, Nietzsche y el arte moderno). Distingue entre el consumo superficial que anestesia y el «buen entretenimiento» que exige demora, asombro y conversación viva.',
    devices: [
      {
        name: 'Genealogía conceptual',
        excerpt: 'Unterhaltung (literalmente "sostener debajo" / "conversación")',
        explanation:
          'Aprovecha la riqueza etimológica del alemán «Unterhaltung», que significa a la vez entretenimiento, sustento y conversación profunda.',
      },
    ],
    authorBio:
      'Filósofo surcoreano formado en Alemania, profesor en Berlín y autor de ensayos breves y penetrantes como «La sociedad del cansancio» y «La desaparición de los rituales».',
    historicalContext:
      'Escrito en la era del streaming, las redes sociales y la economía de la atención, cuando el entretenimiento instantáneo amenaza la capacidad de contemplación.',
    intertextuality: [
      {
        targetId: 'bradbury-fahrenheit-451',
        relation: 'dialoga_con',
        note: 'Continúa en el siglo XXI el diagnóstico de Bradbury sobre la distracción vacía frente a la cultura viva.',
      },
      {
        targetId: 'nietzsche-zarathustra',
        relation: 'responde_a',
        note: 'Retoma el elogio nietzscheano del juego creador y la serenidad apasionada frente a la solemnidad gris.',
      },
    ],
    tags: ['Alemania', 'Filosofía actual', 'Atención', 'Juego', 'Cultura'],
  },
  {
    id: 'gospodinov-tempestalidas',
    discipline: 'literatura',
    language: 'clasico',
    originalLanguageLabel: 'Búlgaro (traducción al ES)',
    region: 'universal',
    readingBadge: 'leido',
    title: 'Las Tempestálidas (Time Shelter)',
    author: 'Gueorgui Gospodínov',
    authorLifespan: '1968–',
    year: '2020',
    movement: 'Literatura europea contemporánea',
    quote:
      'Cuando el futuro se vuelve incierto o inhabitable, la nostalgia deja de ser un consuelo inocente y se convierte en el arma política más poderosa.',
    explanation:
      'Gaustín funda una clínica en Zúrich donde cada planta recrea con exactitud una década pasada para ayudar a pacientes con alzhéimer. Pronto, personas sanas —y luego países enteros en referéndum— quieren mudarse al pasado. Gospodínov firma una sátira melancólica y brillante sobre la nostalgia en la Europa del siglo XXI.',
    devices: [
      {
        name: 'Sátira alegórica del tiempo',
        excerpt: 'La clínica del pasado que se expande a todo un continente',
        explanation:
          'Transforma un recurso terapéutico tierno en una metáfora inquietante de los populismos que prometen volver a una edad de oro imaginaria.',
      },
    ],
    authorBio:
      'Poeta y novelista búlgaro, ganador del International Booker Prize 2023 por «Las Tempestálidas». Su escritura combina humor fino, melancolía centroeuropea y reflexión sobre la memoria.',
    historicalContext:
      'Publicada en 2020 en plena pandemia y crisis de identidad europea, resonó mundialmente por su lucidez sobre el miedo al futuro.',
    intertextuality: [
      {
        targetId: 'benjamin-angel-historia',
        relation: 'dialoga_con',
        note: 'Conversa con el ángel de la historia de Benjamin: ¿cómo mirar el pasado sin quedar atrapados en él?',
      },
      {
        targetId: 'montero-temblor',
        relation: 'dialoga_con',
        note: 'Ambas novelas convierten la fragilidad de la memoria en el eje filosófico de la trama.',
      },
    ],
    tags: ['Contemporánea', 'Memoria', 'Nostalgia', 'Europa', 'Booker'],
  },
  {
    id: 'harari-sapiens',
    discipline: 'filosofia',
    language: 'clasico',
    originalLanguageLabel: 'Hebreo / Inglés (traducción al ES)',
    region: 'universal',
    readingBadge: 'leido',
    title: 'Sapiens: De animales a dioses',
    author: 'Yuval Noah Harari',
    authorLifespan: '1976–',
    year: '2011',
    movement: 'Gran historia · Antropología filosófica',
    quote:
      'Las ficciones compartidas —mitos, leyes, dinero, naciones— son lo que permitió a millones de extraños cooperar con flexibilidad y transformar el planeta.',
    explanation:
      'Harari sintetiza setenta mil años de historia humana alrededor de una tesis provocadora: la verdadera ventaja de Homo sapiens no fue su fuerza física, sino su capacidad de imaginar realidades intersubjetivas. Sin historias compartidas no existirían ni los derechos humanos ni la literatura ni la ciencia moderna.',
    devices: [
      {
        name: 'Concepto puente (realidad intersubjetiva)',
        excerpt: 'ficciones compartidas —mitos, leyes, dinero, naciones—',
        explanation:
          'Muestra que "ficción" no significa mentira inútil, sino arquitectura invisible sobre la que descansa toda civilización.',
      },
    ],
    authorBio:
      'Historiador israelí doctorado en Oxford y profesor en la Universidad Hebrea de Jerusalén. Su trilogía («Sapiens», «Homo Deus», «21 lecciones») abrió un debate global sobre historia y futuro.',
    historicalContext:
      'Publicado en hebreo en 2011 y mundialmente en 2014, en el umbral de la revolución de la inteligencia artificial y la biotecnología.',
    intertextuality: [
      {
        targetId: 'heidegger-carta-humanismo',
        relation: 'dialoga_con',
        note: 'Desde la biología evolutiva y la historia, coincide en que el lenguaje y el relato construyen el mundo que habitamos.',
      },
    ],
    tags: ['Historia', 'Lenguaje', 'Mitos', 'Humanidad', 'Ensayo'],
  },
  {
    id: 'dostoievski-los-demonios',
    discipline: 'literatura',
    language: 'clasico',
    originalLanguageLabel: 'Ruso (traducción al ES)',
    region: 'universal',
    readingBadge: 'leido',
    title: 'Los demonios (Los endemoniados)',
    author: 'Fiódor Dostoievski',
    authorLifespan: '1821–1881',
    year: '1872',
    movement: 'Realismo psicológico ruso · Novela de ideas',
    quote:
      'Si Dios no existe, entonces yo soy Dios... pero quien absolutiza una idea abstracta por encima de la compasión termina destruyendo a los seres concretos.',
    explanation:
      'En una pequeña ciudad de provincias rusa, un grupo de intelectuales y revolucionarios desarraigados desencadena una espiral de fanatismo, nihilismo y tragedia. Con personajes inolvidables como Stavroguin y Kirílov, Dostoievski profetizó con escalofriante lucidez los totalitarismos ideológicos del siglo XX.',
    devices: [
      {
        name: 'Novela polifónica de ideas (Mijaíl Bajtín)',
        excerpt: 'Cada personaje encarna una filosofía llevada hasta sus últimas consecuencias',
        explanation:
          'Las ideas no se discuten en abstracto: se encarnan en pasiones, fiebres y destinos que chocan entre sí sin concesiones.',
      },
    ],
    authorBio:
      'Maestro de la novela rusa del siglo XIX. Sobrevivió a un simulacro de fusilamiento y a cuatro años de trabajos forzados en Siberia, experiencias que templaron su mirada honda sobre la libertad y el mal.',
    historicalContext:
      'Escrita en 1871–1872 tras el asesinato real de un estudiante a manos de una célula nihilista en Moscú, en una Rusia desgarrada entre tradición y modernización radical.',
    intertextuality: [
      {
        targetId: 'sabato-el-tunel',
        relation: 'influye_en',
        note: 'Sabato y todo el existencialismo latinoamericano heredan de Dostoievski el descenso sin filtros al subsuelo de la conciencia.',
      },
      {
        targetId: 'nietzsche-zarathustra',
        relation: 'dialoga_con',
        note: 'Nietzsche llamó a Dostoievski «el único psicólogo de quien tenía algo que aprender».',
      },
    ],
    tags: ['Clásico', 'Rusia', 'Nihilismo', 'Psicología', 'Ideas'],
  },
  {
    id: 'goethe-wandrers-nachtlied',
    discipline: 'poesia',
    language: 'de',
    originalLanguageLabel: 'Alemán',
    region: 'alemania',
    readingBadge: 'nota_personal',
    title: 'Wandrers Nachtlied II (Canto nocturno del caminante)',
    author: 'Johann Wolfgang von Goethe',
    authorLifespan: '1749–1832',
    year: '1780',
    movement: 'Lírica alemana clásica',
    quote:
      'Über allen Gipfeln\nIst Ruh,\nIn allen Wipfeln\nSpürest du\nKaum einen Hauch;\nDie Vögelein schweigen im Walde.\nWarte nur, balde\nRuhest du auch.',
    translationEs:
      'Sobre todas las cumbres\nhay calma;\nen todas las copas de los árboles\napenas sientes\nun soplo de aire;\nlos pajarillos callan en el bosque.\nEspera solo un poco:\npronto descansarás tú también.',
    explanation:
      'Escrito a lápiz en la pared de madera de una cabaña de montaña en Kickelhahn la noche del 6 de septiembre de 1780, es considerado el poema más perfecto y depurado de la lengua alemana. En ocho versos brevísimos desciende de lo mineral (cumbres), pasa por lo vegetal (árboles) y lo animal (pájaros), hasta llegar a lo humano (tú): una paz absoluta ante el descanso y la finitud.',
    devices: [
      {
        name: 'Gradación cósmica descendente',
        excerpt: 'Gipfeln (cumbres) → Wipfeln (árboles) → Vögelein (pájaros) → du (tú)',
        explanation:
          'Recorre todos los reinos de la naturaleza para integrar al ser humano serenamente dentro del silencio del mundo.',
      },
      {
        name: 'Rima musical suave (Ruh / du · Walde / balde)',
        excerpt: 'Warte nur, balde / Ruhest du auch',
        explanation:
          'El ritmo se desacelera progresivamente como una canción de cuna que calma la inquietud interior.',
      },
    ],
    authorBio:
      'Cincuenta y un años después de escribir estos versos en la cabaña, Goethe regresó al mismo lugar pocos meses antes de morir, leyó su propia letra en la madera y lloró en silencio.',
    historicalContext:
      'Compuesto durante sus primeros años en Weimar, en el paso del ímpetu juvenil del Sturm und Drang hacia la serenidad luminosa del clasicismo.',
    intertextuality: [
      {
        targetId: 'goethe-fausto',
        relation: 'contrasta_con',
        note: 'Frente al pecho inquieto y dividido de Fausto, aquí Goethe alcanza un instante perfecto de reconciliación y silencio.',
      },
      {
        targetId: 'zurita-montana-paisaje-mensaje',
        relation: 'dialoga_con',
        note: 'Comparte el silencio sagrado de las cumbres que devuelve sosiego al caminante.',
      },
    ],
    tags: ['Alemania', 'Silencio', 'Montaña', 'Calma', 'Mis notas'],
  },
  {
    id: 'suntzu-arte-de-la-guerra',
    discipline: 'filosofia',
    language: 'en',
    originalLanguageLabel: 'Chino clásico · Traducción al EN / ES',
    region: 'universal',
    readingBadge: 'nota_personal',
    title: 'El arte de la guerra (Sunzi Bingfa)',
    author: 'Sun Tzu',
    authorLifespan: 'c. 544–496 a. C.',
    year: 'c. siglo V a. C.',
    movement: 'Filosofía estratégica china clásica',
    quote:
      'Strategy without tactics is the slowest route to victory. Tactics without strategy is the noise before defeat.',
    translationEs:
      'La estrategia sin táctica es el camino más lento hacia la victoria. La táctica sin estrategia es el ruido antes de la derrota.',
    explanation:
      'Aunque esta célebre formulación moderna condensa el espíritu de Sun Tzu más que una línea literal del texto antiguo, captura la esencia de su pensamiento: actuar frenéticamente sin visión de conjunto produce solo ruido y desgaste. La verdadera sabiduría estratégica busca claridad antes del movimiento.',
    devices: [
      {
        name: 'Quiasmo aforístico',
        excerpt: 'Strategy without tactics... / Tactics without strategy...',
        explanation:
          'Cruza los dos conceptos en espejo para fijar de manera inolvidable la diferencia entre dirección profunda y agitación superficial.',
      },
    ],
    authorBio:
      'General, estratega y filósofo de la China del periodo de Primaveras y Otoños. Su tratado sobre la victoria sin destrucción sigue leyéndose en filosofía, política, ingeniería y arte.',
    historicalContext:
      'Escrito en la China antigua durante siglos de reinos fragmentados, en diálogo con la serenidad taoísta que prefiere la inteligencia y el equilibrio a la fuerza bruta.',
    intertextuality: [
      {
        targetId: 'seneca-brevedad-vida',
        relation: 'dialoga_con',
        note: 'Ambos advierten contra el ruido frenético de actuar sin propósito claro ni dirección interior.',
      },
    ],
    tags: ['Clásico', 'Estrategia', 'Claridad', 'Sabiduría', 'Mis notas'],
  },
  {
    id: 'onetti-aplauso-y-vida',
    discipline: 'literatura',
    language: 'es',
    region: 'latinoamerica',
    readingBadge: 'nota_personal',
    title: 'Sobre el aplauso y la fugacidad',
    author: 'Juan Carlos Onetti',
    authorLifespan: '1909–1994',
    year: 's. XX',
    movement: 'Narrativa rioplatense · Existencialismo lúcido',
    quote:
      'Quien viva del aplauso es muy vulnerable.\n\nLo malo no está en que la vida promete cosas que nunca nos dará; lo malo es que siempre las da y deja de darlas.',
    explanation:
      'Dos relámpagos de lucidez desencantada pero serena. La primera sentencia recuerda que depender de la aprobación ajena entrega las llaves de nuestra paz al capricho externo. La segunda toca la herida exacta de la condición humana: no sufrimos por lo imposible, sino porque conocemos la plenitud —el amor, la juventud, un instante perfecto— y luego la vemos escapar.',
    devices: [
      {
        name: 'Corrección paradójica',
        excerpt: 'Lo malo no está en que promete... lo malo es que siempre las da y deja de darlas',
        explanation:
          'Descarta el tópico fácil de la frustración para revelar una verdad mucho más honda sobre la pérdida y la fugacidad.',
      },
    ],
    authorBio:
      'Narrador uruguayo, Premio Cervantes 1980, creador de la ciudad mítica de Santa María («La vida breve», «El astillero», «Juntacadáveres»). Precursor secreto del Boom y maestro de la prosa melancólica.',
    historicalContext:
      'Forjado en el Río de la Plata de mediados del siglo XX entre Montevideo y Buenos Aires, antes de su largo exilio en Madrid tras la dictadura uruguaya.',
    intertextuality: [
      {
        targetId: 'seneca-brevedad-vida',
        relation: 'dialoga_con',
        note: 'La independencia frente al aplauso externo conversa directamente con la libertad interior estoica.',
      },
      {
        targetId: 'hierro-vida',
        relation: 'dialoga_con',
        note: 'Comparte la conciencia serena de aquello que «un día lo fue todo» y luego se desvanece.',
      },
    ],
    tags: ['Latinoamérica', 'Uruguay', 'Lucidez', 'Fugacidad', 'Mis notas'],
  },
  {
    id: 'willie-colon-palpable',
    discipline: 'arte',
    language: 'es',
    region: 'latinoamerica',
    readingBadge: 'nota_personal',
    title: 'Sobre lo palpable y lo etéreo',
    author: 'Willie Colón',
    authorLifespan: '1950–',
    year: 's. XX',
    movement: 'Salsa urbana · Crónica musical latinoamericana',
    quote:
      'No se puede negar algo palpable, por más etéreo que sea.',
    explanation:
      'Una sentencia de sorprendente densidad filosófica nacida desde la música y la sensibilidad urbana: hay realidades que no se pueden pesar ni meter en una caja —una atmósfera, un afecto, el «duende» de una canción, una intuición verdadera—, y sin embargo se sienten con una certeza física innegable.',
    devices: [
      {
        name: 'Oxímoron filosófico',
        excerpt: 'palpable / por más etéreo que sea',
        explanation:
          'Reconcilia lo táctil y concreto («palpable») con lo impalpable y aéreo («etéreo»), defendiendo la realidad de lo invisible.',
      },
    ],
    authorBio:
      'Trombonista, compositor, arreglista y productor nuyorican de raíces puertorriqueñas. Junto a Héctor Lavoe y Rubén Blades transformó la salsa en crónica poética, social y literaria de América Latina.',
    historicalContext:
      'Surgido del Nueva York latino de los años setenta (sello Fania), donde el Caribe, el jazz y la literatura urbana se fundieron en un lenguaje artístico propio.',
    intertextuality: [
      {
        targetId: 'puig-beso-mujer-arana',
        relation: 'dialoga_con',
        note: 'Demuestra que la música popular latinoamericana guarda la misma hondura poética que la literatura culta.',
      },
      {
        targetId: 'schopenhauer-mundo-voluntad',
        relation: 'dialoga_con',
        note: 'Resuena con la idea de que la música vuelve tangible aquello que las palabras apenas rozan.',
      },
    ],
    tags: ['Latinoamérica', 'Música', 'Sensibilidad', 'Oxímoron', 'Mis notas'],
  },
];
