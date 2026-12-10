import type { WorkCard } from '@/lib/schemas';

export const ECUADOR_LATAM_CARDS: WorkCard[] = [
  {
    id: 'medardo-alma-en-los-labios',
    discipline: 'poesia',
    language: 'es',
    region: 'ecuador',
    title: 'El alma en los labios',
    author: 'Medardo Ángel Silva',
    authorLifespan: '1898–1919',
    year: '1919',
    movement: 'Modernismo ecuatoriano · Generación Decapitada',
    quote:
      'Cuando de nuestro amor la llama apasionada\ndentro de tu pecho amante contemples ya extinguida,\nya que solo por ti la vida me es amada,\nel día en que me faltes me arrancaré la vida.',
    explanation:
      'Escrito días antes de la muerte del poeta a los 21 años, este poema condensa el ideal modernista del amor absoluto unido a la conciencia trágica de lo efímero. La voz poética no pide correspondencia eterna, sino que asume que la existencia misma carece de sentido sin el objeto amado; musicalizado luego como pasillo por Francisco Paredes Herrera, se convirtió en un himno íntimo de la sensibilidad ecuatoriana.',
    devices: [
      {
        name: 'Metáfora ígnea',
        excerpt: 'de nuestro amor la llama apasionada',
        explanation:
          'Identifica el amor con una llama viva que puede extinguirse, vinculando pasión y fragilidad temporal.',
      },
      {
        name: 'Hipérbaton',
        excerpt: 'Cuando de nuestro amor la llama apasionada / dentro de tu pecho amante contemples ya extinguida',
        explanation:
          'Altera el orden sintáctico habitual para elevar el tono elegíaco y sostener la cadencia musical del alejandrino.',
      },
      {
        name: 'Anadiplosis emocional (vida / vida)',
        excerpt: 'la vida me es amada / me arrancaré la vida',
        explanation:
          'Repite la palabra "vida" al cierre de los dos últimos versos, pasando de la afirmación amorosa a la renuncia radical.',
      },
    ],
    authorBio:
      'Poeta, cronista y músico guayaquileño, figura central de la llamada Generación Decapitada junto a Arturo Borja, Ernesto Noboa y Caamaño y Humberto Fierro. Autodidacta de enorme erudición, leyó a los simbolistas franceses y publicó su único poemario, «El árbol del bien y del mal», a los veinte años.',
    historicalContext:
      'El Guayaquil de inicios del siglo XX vivía el auge cacaotero y una acelerada modernización portuaria que chocaba con el aislamiento espiritual de sus jóvenes poetas. Frente al pragmatismo burgués, la Generación Decapitada buscó refugio en la musicalidad simbolista y el spleen melancólico.',
    intertextuality: [
      {
        targetId: 'quevedo-amor-constante',
        relation: 'dialoga_con',
        note: 'Ambos enfrentan el amor frente a la muerte, aunque Quevedo triunfa sobre la ceniza y Silva se rinde ante la ausencia.',
      },
      {
        targetId: 'pizarnik-arbol-de-diana',
        relation: 'dialoga_con',
        note: 'Comparte la sensibilidad extrema donde poesía, noche y destino personal se entrelazan.',
      },
      {
        targetId: 'cesar-davila-boletin',
        relation: 'influye_en',
        note: 'La intensidad lírica ecuatoriana del siglo XX hereda el rigor musical que Silva llevó a su cumbre.',
      },
    ],
    tags: ['Ecuador', 'Modernismo', 'Pasillo', 'Melancolía', 'Amor y muerte'],
  },
  {
    id: 'cesar-davila-boletin',
    discipline: 'poesia',
    language: 'es',
    region: 'ecuador',
    title: 'Boletín y elegía de las mitas',
    author: 'César Dávila Andrade',
    authorLifespan: '1918–1967',
    year: '1959',
    movement: 'Poesía andina · Hermetismo y épica social',
    quote:
      'Yo soy Juan Atampam, Blas Llaguarcos, Bernabé Ladña,\nAndrés Chabla, Isidro Guamancela, Pablo Pumacuri,\nMarcos Lema, Gaspar Tomayco, Sebastián Caxicóndor.\nNací y agonicé en Chorlaví, Chamanal, Tanlagua,\nNieblí. Sí, mucho agonicé en Chisingue,\nNaxiche, Guambayna, Poaló, Cotopilaló.',
    explanation:
      'Uno de los poemas más poderosos de la lengua española en el siglo XX. Dávila Andrade construye un coro de nombres reales extraídos de archivos coloniales para devolver rostro, voz y geografía a los indígenas sometidos a la mita. La enumeración no es decorativa: funciona como un conjuro contra el olvido histórico, uniendo el tono seco de un "boletín" administrativo con la gravedad sagrada de la "elegía".',
    devices: [
      {
        name: 'Enumeración caótica y nominal',
        excerpt: 'Juan Atampam, Blas Llaguarcos, Bernabé Ladña, Andrés Chabla...',
        explanation:
          'Acumula nombres propios y topónimos andinos para transformar la masa anónima de las crónicas en personas irrepetibles.',
      },
      {
        name: 'Yo plural / Prosopopeya colectiva',
        excerpt: 'Yo soy Juan Atampam, Blas Llaguarcos...',
        explanation:
          'Un solo "yo" encarna simultáneamente a decenas de víctimas, borrando la frontera entre individuo y pueblo.',
      },
      {
        name: 'Oxímoron de género (Boletín y elegía)',
        excerpt: 'Nací y agonicé en Chorlaví, Chamanal...',
        explanation:
          'Funde el registro frío del parte oficial con el lamento fúnebre, condensando toda una existencia en dos verbos contiguos.',
      },
    ],
    authorBio:
      'Conocido como «El Fakir», César Dávila Andrade nació en Cuenca y transitó desde el neorromanticismo hasta una poesía mística, hermética y telúrica de rigor extraordinario. También fue uno de los grandes cuentistas del Ecuador.',
    historicalContext:
      'Escrito en Caracas durante su exilio voluntario a fines de los años cincuenta, en un momento en que América Latina revisaba críticamente su herencia colonial y el indigenismo buscaba superar el paternalismo para hablar desde la propia lengua fracturada de los Andes.',
    intertextuality: [
      {
        targetId: 'vallejo-heraldos-negros',
        relation: 'dialoga_con',
        note: 'Al igual que Vallejo, Dávila Andrade quiebra la sintaxis castellana para que resuene el dolor andino.',
      },
      {
        targetId: 'bolivar-echeverria-barroco',
        relation: 'dialoga_con',
        note: 'Ilustra la fractura histórica a partir de la cual Echeverría piensa el mestizaje cultural latinoamericano.',
      },
      {
        targetId: 'benjamin-angel-historia',
        relation: 'dialoga_con',
        note: 'Cumple el mandato de Benjamin de "cepillar la historia a contrapelo" rescatando a los vencidos.',
      },
    ],
    tags: ['Ecuador', 'Andes', 'Memoria histórica', 'Épica', 'Kichwa'],
  },
  {
    id: 'pablo-palacio-antropofago',
    discipline: 'literatura',
    language: 'es',
    region: 'ecuador',
    title: 'Un hombre muerto a puntapiés',
    author: 'Pablo Palacio',
    authorLifespan: '1906–1947',
    year: '1927',
    movement: 'Vanguardia latinoamericana',
    quote:
      '¿Cómo pudo haber muerto a puntapiés un hombre? Esto, en realidad, es absurdo. Pero los diarios lo aseguran con esa seriedad imperturbable con que afirman las cosas más inverosímiles.',
    explanation:
      'Con humor helado y precisión quirúrgica, Palacio inaugura la narrativa vanguardista en el Ecuador mucho antes del Boom. A partir de una breve crónica roja de periódico, el narrador construye una investigación paródica que desnuda la hipocresía moral de la sociedad quiteña y la fragilidad de la verdad periodística. Lo grotesco deja de ser caricatura para convertirse en espejo filosófico.',
    devices: [
      {
        name: 'Ironía narrativa',
        excerpt: 'con esa seriedad imperturbable con que afirman las cosas más inverosímiles',
        explanation:
          'Desmonta la aparente objetividad de la prensa mediante un tono falsamente ingenuo y analítico.',
      },
      {
        name: 'Metaficción temprana',
        excerpt: '¿Cómo pudo haber muerto a puntapiés un hombre?',
        explanation:
          'El narrador exhibe abiertamente el mecanismo de inventar una historia a partir de un dato mínimo.',
      },
    ],
    authorBio:
      'Escritor, jurista y pensador lojano. En apenas tres libros breves («Un hombre muerto a puntapiés», «Débora» y «Vida del ahorcado») rompió con el realismo costumbrista de su tiempo, anticipando la literatura del absurdo y la autoficción moderna.',
    historicalContext:
      'Publicó en el Quito de los años veinte y treinta, mientras dominaba el realismo social de denuncia. Su obra fue incomprendida por parte de la crítica de su época por no ajustarse al canon realista, y solo décadas después fue reconocida como una cumbre de la vanguardia continental.',
    intertextuality: [
      {
        targetId: 'kafka-ante-la-ley',
        relation: 'dialoga_con',
        note: 'Comparte la lógica implacable aplicada a situaciones absurdas y burocráticamente crueles.',
      },
      {
        targetId: 'cortazar-rayuela',
        relation: 'influye_en',
        note: 'Anticipa la novela fragmentaria, lúdica y anticonvencional que décadas después consagraría Cortázar.',
      },
    ],
    tags: ['Ecuador', 'Vanguardia', 'Ironía', 'Absurdo', 'Cuento'],
  },
  {
    id: 'juan-montalvo-siete-tratados',
    discipline: 'filosofia',
    language: 'es',
    region: 'ecuador',
    title: 'Siete tratados (De la nobleza)',
    author: 'Juan Montalvo',
    authorLifespan: '1832–1889',
    year: '1882',
    movement: 'Ensayismo liberal · Prosa cervantina americana',
    quote:
      'No es noble el que hereda pergaminos polvorientos, sino aquel cuyo espíritu se eleva por encima de la servidumbre y convierte la virtud en costumbre cotidiana.',
    explanation:
      'Montalvo transforma el ensayo moral en un arma cívica y estética. Frente a las aristocracias de sangre y al autoritarismo caudillista del siglo XIX, redefine la nobleza como una conquista ética e intelectual. Su prosa bebe del Siglo de Oro español no por nostalgia arcaica, sino para demostrar que América domina la lengua con plena soberanía.',
    devices: [
      {
        name: 'Antítesis moral',
        excerpt: 'pergaminos polvorientos / espíritu se eleva',
        explanation:
          'Contrapone la materia muerta de los títulos heredados con la vitalidad ascendente del carácter ético.',
      },
      {
        name: 'Metonimia',
        excerpt: 'pergaminos polvorientos',
        explanation:
          'Los pergaminos sustituyen a la aristocracia hereditaria y a sus privilegios estériles.',
      },
    ],
    authorBio:
      'Ensayista y polemista ambateño, conocido como «El Cervantes de América». Exiliado durante años en Ipiales y París por su oposición a las dictaduras de García Moreno e Ignacio de Veintemilla, fue admirado por Unamuno y Rubén Darío.',
    historicalContext:
      'Escrito durante su exilio en la frontera colombo-ecuatoriana y publicado en Besanzón (Francia) en 1882. En las jóvenes repúblicas andinas, la batalla por las ideas liberales, la educación laica y la dignidad ciudadana se libraba en la imprenta y el ensayo.',
    intertextuality: [
      {
        targetId: 'cervantes-quijote',
        relation: 'responde_a',
        note: 'Montalvo dialogó toda su vida con Cervantes, llegando a escribir «Capítulos que se le olvidaron a Cervantes».',
      },
      {
        targetId: 'unamuno-sentimiento-tragico',
        relation: 'influye_en',
        note: 'Unamuno admiró profundamente la pasión ética y el vigor estilístico de los ensayos de Montalvo.',
      },
    ],
    tags: ['Ecuador', 'Ensayo', 'Ética', 'Liberalismo', 'Prosa clásica'],
  },
  {
    id: 'jorge-carrera-andrade-microgramas',
    discipline: 'poesia',
    language: 'es',
    region: 'ecuador',
    title: 'Microgramas (El caracol)',
    author: 'Jorge Carrera Andrade',
    authorLifespan: '1903–1978',
    year: '1940',
    movement: 'Poesía de la imagen · Vanguardia luminosa',
    quote:
      'Caracol:\nmínima cinta métrica\ncon que mide el campo Dios.',
    explanation:
      'En tres versos fulgurantes, Carrera Andrade inventa el «micrograma»: una forma poética emparentada con el haiku japonés y el epigrama español, donde un ser diminuto revela el orden secreto del universo. El poeta mira el mundo con asombro de geógrafo y niño, descubriendo una geometría cósmica en el jardín cotidiano.',
    devices: [
      {
        name: 'Metáfora visual exacta',
        excerpt: 'mínima cinta métrica',
        explanation:
          'Asocia la espiral del caparazón del caracol con una cinta enrollada de medir, fusionando biología y geometría.',
      },
      {
        name: 'Contraste de escalas',
        excerpt: 'mínima cinta métrica / el campo Dios',
        explanation:
          'Salta en un solo verso de lo minúsculo a lo infinito, revelando grandeza en lo humilde.',
      },
    ],
    authorBio:
      'Poeta, ensayista y diplomático quiteño, considerado uno de los grandes líricos hispanoamericanos del siglo XX. Su vida viajera por Europa, Japón y América enriqueció su mirada visual y su amor por la tierra ecuatoriana.',
    historicalContext:
      'Publicados en Tokio en 1940 mientras ejercía como cónsul del Ecuador en Japón. El contacto directo con la estética del haiku fecundó su búsqueda de claridad, brevedad y precisión metafórica.',
    intertextuality: [
      {
        targetId: 'dickinson-esperanza',
        relation: 'dialoga_con',
        note: 'Ambos condensan una revelación metafísica en una imagen mínima tomada de la naturaleza.',
      },
      {
        targetId: 'octavio-paz-piedra-de-sol',
        relation: 'dialoga_con',
        note: 'Paz también tradujo y exploró el haiku japonés para renovar la imagen poética en español.',
      },
    ],
    tags: ['Ecuador', 'Micrograma', 'Haiku', 'Naturaleza', 'Imagen'],
  },
  {
    id: 'bolivar-echeverria-barroco',
    discipline: 'filosofia',
    language: 'es',
    region: 'ecuador',
    title: 'La modernidad de lo barroco',
    author: 'Bolívar Echeverría',
    authorLifespan: '1941–2010',
    year: '1998',
    movement: 'Filosofía crítica latinoamericana',
    quote:
      'El ethos barroco no niega la contradicción capitalista ni la acepta resignadamente: la vuelve vivible mediante una teatralización estética que rescata el valor de uso en medio de la ruina.',
    explanation:
      'Echeverría propone una de las ideas más originales de la filosofía contemporánea en español: frente al ethos realista (que acepta el orden moderno tal cual es), América Latina forjó un «ethos barroco». Ante la catástrofe colonial y las crisis de la modernidad, las culturas mestizas inventaron una estrategia de supervivencia creadora —en el lenguaje, la fiesta, el arte y la vida diaria— que preserva la belleza y el sentido humano.',
    devices: [
      {
        name: 'Concepto filosófico operativo (Ethos barroco)',
        excerpt: 'teatralización estética que rescata el valor de uso',
        explanation:
          'Reconvierte un término de historia del arte ("barroco") en una categoría filosófica sobre cómo habitar un mundo contradictorio.',
      },
      {
        name: 'Dialéctica de la negación doble',
        excerpt: 'no niega la contradicción... ni la acepta resignadamente',
        explanation:
          'Define una tercera vía creativa que escapa tanto al conformismo como a la parálisis.',
      },
    ],
    authorBio:
      'Filósofo nacido en Riobamba (Ecuador) y radicado en México, donde fue profesor emérito de la UNAM. Formado en Berlín junto al movimiento estudiantil de los sesenta, tendió un puente magistral entre la teoría crítica alemana (Marx, Benjamin, Escuela de Frankfurt) y la historia cultural de América Latina.',
    historicalContext:
      'Escrito al cierre del siglo XX, cuando la globalización neoliberal proclamaba el «fin de la historia». Echeverría demostró que existen múltiples modernidades posibles y que el barroco americano guarda claves vigentes para pensar la cultura.',
    intertextuality: [
      {
        targetId: 'benjamin-angel-historia',
        relation: 'responde_a',
        note: 'Echeverría tradujo y comentó a Walter Benjamin, heredando su mirada crítica sobre el progreso y la ruina.',
      },
      {
        targetId: 'cesar-davila-boletin',
        relation: 'dialoga_con',
        note: 'El mestizaje trágico que narra Dávila Andrade es el suelo histórico del ethos barroco de Echeverría.',
      },
    ],
    tags: ['Ecuador', 'Filosofía política', 'Barroco', 'Modernidad', 'Mestizaje'],
  },
  {
    id: 'borges-aleph',
    discipline: 'literatura',
    language: 'es',
    region: 'latinoamerica',
    title: 'El Aleph',
    author: 'Jorge Luis Borges',
    authorLifespan: '1899–1986',
    year: '1949',
    movement: 'Literatura fantástica y metafísica',
    quote:
      'Lo que vieron mis ojos fue simultáneo: lo que transcribiré, sucesivo, porque el lenguaje lo es. Algo, sin embargo, recogeré.',
    explanation:
      'En el corazón de «El Aleph», Borges plantea el dilema fundamental de toda literatura y filosofía: la experiencia real (y el infinito) ocurren de golpe, pero el lenguaje solo puede avanzar palabra tras palabra en el tiempo. Esa resignación lúcida («Algo, sin embargo, recogeré») convierte la limitación del idioma en su mayor belleza.',
    devices: [
      {
        name: 'Antítesis estructural',
        excerpt: 'simultáneo / sucesivo',
        explanation:
          'Resume en dos adjetivos la tensión irreconciliable entre la visión total del universo y la linealidad del discurso.',
      },
      {
        name: 'Litote modesta',
        excerpt: 'Algo, sin embargo, recogeré',
        explanation:
          'Prepara al lector con aparente humildad justo antes de desplegar una de las enumeraciones más vertiginosas de la literatura.',
      },
    ],
    authorBio:
      'Escritor, poeta y ensayista argentino. Ciego en su madurez y director de la Biblioteca Nacional, transformó laberintos, espejos, enciclopedias y paradojas filosóficas en relatos breves de perfección cristalina.',
    historicalContext:
      'Publicado en Buenos Aires en 1949, en un periodo de intensa renovación intelectual rioplatense alrededor de la revista Sur. Borges demostró que un escritor sudamericano puede dialogar de igual a igual con toda la tradición occidental y oriental.',
    intertextuality: [
      {
        targetId: 'cervantes-quijote',
        relation: 'responde_a',
        note: 'Borges leyó el Quijote como el primer gran juego de espejos entre ficción y realidad (como en «Pierre Menard»).',
      },
      {
        targetId: 'velazquez-meninas',
        relation: 'dialoga_con',
        note: 'Tanto el Aleph como Las Meninas encierran el universo entero dentro de un punto o un espejo que mira al espectador.',
      },
      {
        targetId: 'heidegger-carta-humanismo',
        relation: 'dialoga_con',
        note: 'Ambos exploran los límites del lenguaje para nombrar el ser y el tiempo.',
      },
    ],
    tags: ['Latinoamérica', 'Infinito', 'Lenguaje', 'Metafísica', 'Cuento'],
  },
  {
    id: 'vallejo-heraldos-negros',
    discipline: 'poesia',
    language: 'es',
    region: 'latinoamerica',
    title: 'Los heraldos negros',
    author: 'César Vallejo',
    authorLifespan: '1892–1938',
    year: '1918',
    movement: 'Posmodernismo y vanguardia andina',
    quote:
      'Hay golpes en la vida, tan fuertes... ¡Yo no sé!\nGolpes como del odio de Dios; como si ante ellos,\nla resaca de todo lo sufrido\nse empozara en el alma... ¡Yo no sé!',
    explanation:
      'El célebre «¡Yo no sé!» de Vallejo inaugura una poesía radicalmente honesta: el poeta renuncia a la omnisciencia solemne para confesar su desamparo frente al dolor inexplicable. La imagen del agua estancada («se empozara en el alma») transforma la tristeza en una realidad física, espesa y cotidiana.',
    devices: [
      {
        name: 'Epifora / Estribillo de perplejidad',
        excerpt: '¡Yo no sé!',
        explanation:
          'Cierra los versos como un tartamudeo existencial que desarma toda explicación racional del sufrimiento.',
      },
      {
        name: 'Símil hiperbólico',
        excerpt: 'Golpes como del odio de Dios',
        explanation:
          'Eleva el infortunio humano a una escala cósmica e incomprensible.',
      },
      {
        name: 'Metáfora hídrica',
        excerpt: 'la resaca de todo lo sufrido / se empozara en el alma',
        explanation:
          'El verbo andino "empozar" (estancarse el agua) da cuerpo y peso al sedimento de las penas acumuladas.',
      },
    ],
    authorBio:
      'Poeta peruano nacido en Santiago de Chuco y fallecido en París. Autor de «Los heraldos negros», «Trilce» y «Poemas humanos», llevó el español a una ruptura expresiva sin precedentes.',
    historicalContext:
      'Escrito al término de la Primera Guerra Mundial y publicado en Lima en 1919. Marca el quiebre definitivo entre el esplendor decorativo del modernismo y la intemperie humana del siglo XX.',
    intertextuality: [
      {
        targetId: 'cesar-davila-boletin',
        relation: 'influye_en',
        note: 'Abre el camino a una poesía andina desgarrada y profundamente solidaria con el sufrimiento humano.',
      },
      {
        targetId: 'unamuno-sentimiento-tragico',
        relation: 'dialoga_con',
        note: 'Comparte la angustia frente al silencio de Dios y el hambre de sentido.',
      },
    ],
    tags: ['Latinoamérica', 'Andes', 'Dolor', 'Existencialismo', 'Vanguardia'],
  },
  {
    id: 'rulfo-pedro-paramo',
    discipline: 'literatura',
    language: 'es',
    region: 'latinoamerica',
    title: 'Pedro Páramo',
    author: 'Juan Rulfo',
    authorLifespan: '1917–1986',
    year: '1955',
    movement: 'Realismo mágico · Narrativa mexicana',
    quote:
      'Vine a Comala porque me dijeron que acá vivía mi padre, un tal Pedro Páramo. Mi madre me lo dijo. Y yo le prometí que vendría a verlo en cuanto ella muriera.',
    explanation:
      'Uno de los comienzos más célebres de la literatura universal. En tres frases austeras se entrelazan la búsqueda del padre (un eco de Telémaco en la Odisea), el peso de una promesa hecha a los muertos y el descenso a un pueblo fantasma donde el tiempo se detuvo. Rulfo logra máxima densidad poética quitando todo adorno.',
    devices: [
      {
        name: 'Austeridad elíptica',
        excerpt: 'un tal Pedro Páramo. Mi madre me lo dijo.',
        explanation:
          'El tono coloquial y lacónico genera una extrañeza inquietante: lo sobrenatural se narra como si fuera cotidiano.',
      },
      {
        name: 'Alusión mítica velada',
        excerpt: 'Vine a Comala porque me dijeron que acá vivía mi padre',
        explanation:
          'Reescribe el viaje al inframundo (katábasis) en clave rural mexicana.',
      },
    ],
    authorBio:
      'Escritor y fotógrafo mexicano. Con apenas dos libros breves —«El llano en llamas» y «Pedro Páramo»— redefinió la novela en lengua española y marcó a generaciones enteras de escritores.',
    historicalContext:
      'Publicada en 1955, en un México que dejaba atrás la Revolución para entrar en la modernización urbana, dejando tras de sí pueblos rurales vaciados por la violencia caciquil y la migración.',
    intertextuality: [
      {
        targetId: 'cortazar-rayuela',
        relation: 'dialoga_con',
        note: 'Ambos rompen la línea temporal tradicional: Rulfo mediante murmullos de ultratumba, Cortázar mediante saltos de capítulos.',
      },
      {
        targetId: 'woolf-las-olas',
        relation: 'dialoga_con',
        note: 'Las voces fantasmales de Comala conversan con la polifonía interior de Virginia Woolf.',
      },
    ],
    tags: ['Latinoamérica', 'México', 'Fantasmas', 'Tiempo', 'Novela'],
  },
  {
    id: 'cortazar-rayuela',
    discipline: 'literatura',
    language: 'es',
    region: 'latinoamerica',
    title: 'Rayuela (Capítulo 7)',
    author: 'Julio Cortázar',
    authorLifespan: '1914–1984',
    year: '1963',
    movement: 'Boom latinoamericano · Antinovela',
    quote:
      'Toco tu boca, con un dedo toco el borde de tu boca, voy dibujándola como si saliera de mi mano, como si por primera vez tu boca se entreabriera, y me basta cerrar los ojos para deshacerlo todo y recomenzar.',
    explanation:
      'En medio de una novela llena de digresiones filosóficas, jazz y humor, el capítulo 7 detiene el reloj para celebrar el encuentro amoroso como un acto de creación del mundo. El ritmo respiratorio de la frase imita la cercanía física, demostrando que la vanguardia también puede ser profundamente tierna y sensual.',
    devices: [
      {
        name: 'Polisíndeton y ritmo respiratorio',
        excerpt: 'Toco tu boca, con un dedo toco el borde de tu boca, voy dibujándola...',
        explanation:
          'La acumulación de cláusulas breves sin punto crea un vaivén hipnótico que evoca el pulso y la caricia.',
      },
      {
        name: 'Metáfora pictórica',
        excerpt: 'voy dibujándola como si saliera de mi mano',
        explanation:
          'Convierte el tacto amoroso en un gesto artístico que crea la realidad en el instante mismo de percibirla.',
      },
    ],
    authorBio:
      'Escritor argentino nacido en Bruselas y radicado en París. Maestro del cuento fantástico («Bestiario», «Final del juego») y autor de «Rayuela», invitó al lector a convertirse en cómplice activo de la obra.',
    historicalContext:
      'Publicada en 1963, en pleno auge del París bohemio, el existencialismo y la efervescencia cultural latinoamericana de los años sesenta.',
    intertextuality: [
      {
        targetId: 'pablo-palacio-antropofago',
        relation: 'responde_a',
        note: 'Herederos de la misma vena lúdica y anticonvencional que desarma el relato tradicional.',
      },
      {
        targetId: 'octavio-paz-piedra-de-sol',
        relation: 'dialoga_con',
        note: 'Ambos celebran el instante erótico como un portal fuera del tiempo cotidiano.',
      },
    ],
    tags: ['Latinoamérica', 'Boom', 'Amor', 'Ritmo', 'Vanguardia'],
  },
  {
    id: 'octavio-paz-piedra-de-sol',
    discipline: 'poesia',
    language: 'es',
    region: 'latinoamerica',
    title: 'Piedra de sol',
    author: 'Octavio Paz',
    authorLifespan: '1914–1998',
    year: '1957',
    movement: 'Poesía moderna · Surrealismo hispanoamericano',
    quote:
      'un sauce de cristal, un chopo de agua,\nun alto surtidor que el viento arquea,\nun árbol bien plantado mas danzante,\nun caminar de río que se curva,\navanza, retrocede, da un rodeo\ny llega siempre:',
    explanation:
      'Compuesto por 584 endecasílabos —los días del ciclo sinódico de Venus en el calendario azteca—, «Piedra de sol» es un poema circular cuyo último verso vuelve al primero. Paz funde el agua, el árbol y el tiempo en una imagen donde permanecer («bien plantado») y cambiar («danzante») dejan de ser opuestos.',
    devices: [
      {
        name: 'Anáfora fluyente',
        excerpt: 'un sauce... un chopo... un alto surtidor... un árbol... un caminar...',
        explanation:
          'La repetición del artículo indefinido crea una corriente musical ininterrumpida, igual que el río que describe.',
      },
      {
        name: 'Paradoja dinámica',
        excerpt: 'un árbol bien plantado mas danzante',
        explanation:
          'Reconcilia arraigo y movimiento, una metáfora central del tiempo y del amor en Paz.',
      },
    ],
    authorBio:
      'Poeta y ensayista mexicano, Premio Nobel de Literatura en 1990. Autor de «El laberinto de la soledad» y «El arco y la lira», fue puente entre la tradición prehispánica, el surrealismo europeo y el pensamiento oriental.',
    historicalContext:
      'Escrito en 1957 tras su regreso a México desde París e India. Representa la madurez de una poesía latinoamericana universal que integra el mito antiguo con la reflexión moderna sobre el lenguaje.',
    intertextuality: [
      {
        targetId: 'eliot-cuatro-cuartetos',
        relation: 'dialoga_con',
        note: 'Ambos poemas largos exploran el tiempo circular y el punto fijo en medio del mundo que gira.',
      },
      {
        targetId: 'jorge-carrera-andrade-microgramas',
        relation: 'dialoga_con',
        note: 'Comparten la fascinación por la transparencia visual de la naturaleza y la poesía oriental.',
      },
    ],
    tags: ['Latinoamérica', 'Tiempo circular', 'Naturaleza', 'Surrealismo', 'Mito'],
  },
  {
    id: 'pizarnik-arbol-de-diana',
    discipline: 'poesia',
    language: 'es',
    region: 'latinoamerica',
    title: 'Árbol de Diana',
    author: 'Alejandra Pizarnik',
    authorLifespan: '1936–1972',
    year: '1962',
    movement: 'Poesía del silencio · Pos-surrealismo',
    quote:
      'He dado el salto de mí al alba.\nHe dejado mi cuerpo junto a la luz\ny he cantado la tristeza de lo que nace.',
    explanation:
      'Pizarnik depura el poema hasta convertirlo en una piedra preciosa de silencio y lucidez. Aquí el amanecer no trae ingenuo optimismo, sino una conciencia agudísima de que nacer ya implica fragilidad y pérdida. En tres versos, logra que el lenguaje parezca suspendido al borde de lo indecible.',
    devices: [
      {
        name: 'Paradoja emocional',
        excerpt: 'he cantado la tristeza de lo que nace',
        explanation:
          'Invierte la asociación habitual entre nacimiento y alegría, iluminando la vulnerabilidad de todo comienzo.',
      },
      {
        name: 'Desdoblamiento del yo',
        excerpt: 'He dado el salto de mí al alba / He dejado mi cuerpo junto a la luz',
        explanation:
          'El sujeto se observa desde fuera como una sombra ligera separada de su propio cuerpo.',
      },
    ],
    authorBio:
      'Poeta argentina hija de inmigrantes judíos de Europa del Este. Vivió en París —donde trabó amistad con Cortázar y Octavio Paz, quien prologó «Árbol de Diana»— y convirtió el rigor verbal en una búsqueda existencial absoluta.',
    historicalContext:
      'Publicado en 1962 durante su estancia en París, en diálogo con el surrealismo tardío y la tradición de los poetas malditos franceses.',
    intertextuality: [
      {
        targetId: 'medardo-alma-en-los-labios',
        relation: 'dialoga_con',
        note: 'Dos voces jóvenes que convirtieron la vulnerabilidad y la noche en música verbal inolvidable.',
      },
      {
        targetId: 'rilke-cartas-joven-poeta',
        relation: 'dialoga_con',
        note: 'Explora la soledad creadora y el silencio interior que Rilke defendía como origen del poema.',
      },
    ],
    tags: ['Latinoamérica', 'Silencio', 'Noche', 'Brevedad', 'Surrealismo'],
  },
];
