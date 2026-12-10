import type { WorkCard } from '@/lib/schemas';

export const ARTE_CARDS: WorkCard[] = [
  {
    id: 'velazquez-meninas',
    discipline: 'arte',
    language: 'es',
    region: 'espana',
    title: 'Las Meninas',
    author: 'Diego Velázquez',
    authorLifespan: '1599–1660',
    year: '1656',
    movement: 'Barroco español',
    quote:
      '¿A quién mira el pintor? En el instante en que contemplamos el cuadro, ocupamos exactamente el lugar de los reyes reflejados en el espejo del fondo.',
    artwork: {
      imageUrl:
        'https://commons.wikimedia.org/wiki/Special:FilePath/Las_Meninas,_by_Diego_Vel%C3%A1zquez,_from_Prado_in_Google_Earth.jpg?width=900',
      museum: 'Museo Nacional del Prado, Madrid',
      medium: 'Óleo sobre lienzo · 318 × 276 cm',
      palette: ['#2B241E', '#7C5D41', '#C8B08A', '#8D3B2B'],
    },
    explanation:
      'Más que un retrato cortesano de la infanta Margarita, «Las Meninas» es una meditación filosófica pintada sobre qué significa mirar y ser mirado. Velázquez se incluye a sí mismo pintando un lienzo enorme cuyo reverso vemos, mientras en el espejo del fondo aparecen Felipe IV y Mariana de Austria. Foucault la llamó «la representación de la representación clásica».',
    devices: [
      {
        name: 'Perspectiva aérea',
        excerpt: 'Capas de luz y penumbra entre la infanta y la puerta del fondo',
        explanation:
          'Velázquez pinta literalmente el aire entre las figuras, difuminando contornos a medida que la luz retrocede hacia la escalera iluminada.',
      },
      {
        name: 'Espejo como puesta en abismo (mise en abyme)',
        excerpt: 'Reflejo de los reyes en la pared del fondo',
        explanation:
          'Introduce fuera del cuadro al espectador y a los modelos reales, convirtiendo la pintura en un juego intelectual infinito.',
      },
    ],
    authorBio:
      'Pintor sevillano de cámara del rey Felipe IV. Maestro absoluto de la pincelada suelta, la dignidad humana y la luz atmosférica, admirado siglos después por Goya, Manet, Picasso y Francis Bacon.',
    historicalContext:
      'Pintado en el Alcázar de Madrid en 1656, cuando Velázquez luchaba para que la pintura fuera reconocida como arte liberal e intelectual y no como simple oficio artesanal.',
    intertextuality: [
      {
        targetId: 'cervantes-quijote',
        relation: 'dialoga_con',
        note: 'Así como Cervantes mete el libro dentro del libro, Velázquez mete el acto de pintar dentro del propio cuadro.',
      },
      {
        targetId: 'borges-aleph',
        relation: 'dialoga_con',
        note: 'El pequeño espejo del fondo funciona como un Aleph visual que invierte el espacio del espectador.',
      },
    ],
    tags: ['Arte', 'España', 'Barroco', 'Mirada', 'Espejo'],
  },
  {
    id: 'goya-saturno',
    discipline: 'arte',
    language: 'es',
    region: 'espana',
    title: 'Saturno devorando a su hijo',
    author: 'Francisco de Goya',
    authorLifespan: '1746–1828',
    year: '1820–1823',
    movement: 'Pinturas negras · Prerromanticismo',
    quote:
      'Pintado directamente sobre los muros de su casa siendo sordo y anciano: el mito del tiempo y del poder que devora a sus propios hijos.',
    artwork: {
      imageUrl:
        'https://commons.wikimedia.org/wiki/Special:FilePath/Francisco_de_Goya,_Saturno_devorando_a_su_hijo_(1819-1823).jpg?width=800',
      museum: 'Museo Nacional del Prado, Madrid',
      medium: 'Óleo al secco sobre revoco (trasladado a lienzo)',
      palette: ['#181614', '#5A4A3A', '#9A3122', '#C7B69B'],
    },
    explanation:
      'A diferencia del Saturno frío y mitológico de Rubens, el de Goya es una pesadilla visceral de ojos desorbitados y terror propio: el monstruo parece tan aterrorizado como su víctima. No fue pintado para ningún museo ni cliente, sino para el comedor de su casa, la Quinta del Sordo, como exorcismo de la violencia política, el fanatismo y el paso implacable del tiempo.',
    devices: [
      {
        name: 'Claroscuro expresionista extremo',
        excerpt: 'El cuerpo emergiendo de la negrura absoluta',
        explanation:
          'Reduce la paleta a ocres, negros y un rojo sangre brutal, anticipando el expresionismo del siglo XX con cien años de adelanto.',
      },
      {
        name: 'Expresión de pánico en el verdugo',
        excerpt: 'Los ojos desmesurados de Saturno',
        explanation:
          'Rompe la iconografía clásica mostrando la locura y la paranoia autodestructiva del poder absoluto.',
      },
    ],
    authorBio:
      'Pintor y grabador aragonés que transitó desde la luminosidad ilustrada hasta la exploración más descarnada de la sombra humana. Es considerado el primer pintor moderno.',
    historicalContext:
      'Realizado entre 1820 y 1823 tras los horrores de la Guerra de la Independencia española y la represión absolutista de Fernando VII, poco antes de que Goya partiera al exilio en Burdeos.',
    intertextuality: [
      {
        targetId: 'lorca-romancero',
        relation: 'influye_en',
        note: 'Lorca vio en Goya la encarnación del "duende", esa fuerza oscura y verdadera del arte español.',
      },
      {
        targetId: 'caravaggio-san-mateo',
        relation: 'responde_a',
        note: 'Lleva al extremo trágico el tenebrismo dramático inaugurado por Caravaggio dos siglos antes.',
      },
    ],
    tags: ['Arte', 'España', 'Pinturas negras', 'Tiempo', 'Expresionismo'],
  },
  {
    id: 'friedrich-caminante',
    discipline: 'arte',
    language: 'de',
    originalLanguageLabel: 'Alemán',
    region: 'alemania',
    title: 'Der Wanderer über dem Nebelmeer (El caminante sobre el mar de nubes)',
    author: 'Caspar David Friedrich',
    authorLifespan: '1774–1840',
    year: '1818',
    movement: 'Romanticismo alemán',
    quote:
      'Der Maler soll nicht bloß malen, was er vor sich sieht, sondern auch, was er in sich sieht.',
    translationEs:
      'El pintor no debe pintar únicamente lo que ve ante sí, sino también lo que ve dentro de sí.',
    artwork: {
      imageUrl:
        'https://commons.wikimedia.org/wiki/Special:FilePath/Caspar_David_Friedrich_-_Wanderer_above_the_sea_of_fog.jpg?width=800',
      museum: 'Hamburger Kunsthalle, Hamburgo',
      medium: 'Óleo sobre lienzo · 94,8 × 74,8 cm',
      palette: ['#25282B', '#5C6C73', '#A8B7BC', '#D9D3C7'],
    },
    explanation:
      'Es el icono visual de lo «sublime» romántico: una figura de espaldas (Rückenfigur) contempla un océano de niebla y montañas escarpadas. Al ocultarnos su rostro, Friedrich nos invita a ponernos literalmente en su lugar y sentir a la vez nuestra pequeñez física y la grandeza interior de la conciencia frente a lo infinito.',
    devices: [
      {
        name: 'Rückenfigur (figura de espaldas)',
        excerpt: 'El viajero visto desde atrás sobre el peñasco central',
        explanation:
          'Impide que miremos a un personaje ajeno y nos obliga a mirar el abismo a través de sus propios ojos.',
      },
      {
        name: 'Composición piramidal frente a lo informe',
        excerpt: 'El triángulo oscuro de la roca contra la niebla vaporosa',
        explanation:
          'Contrasta la firmeza solitaria del individuo con la inmensidad cambiante de la naturaleza.',
      },
    ],
    authorBio:
      'Pintor paisajista alemán de Greifswald y Dresde. Elevó el paisaje de mero telón decorativo a experiencia espiritual y filosófica.',
    historicalContext:
      'Pintado en 1818 en la Sajonia posnapoleónica, en sintonía con la filosofía idealista alemana y la poesía de Hölderlin, Novalis y Goethe.',
    intertextuality: [
      {
        targetId: 'goethe-fausto',
        relation: 'dialoga_con',
        note: 'Encarna visualmente el anhelo infinito (Sehnsucht) del espíritu romántico alemán.',
      },
      {
        targetId: 'machado-caminante',
        relation: 'dialoga_con',
        note: 'Comparte la figura meditativa del caminante frente a lo abierto e incierto.',
      },
    ],
    tags: ['Arte', 'Alemania', 'Romanticismo', 'Lo sublime', 'Paisaje'],
  },
  {
    id: 'caravaggio-san-mateo',
    discipline: 'arte',
    language: 'clasico',
    originalLanguageLabel: 'Italiano (traducción al ES)',
    region: 'universal',
    title: 'La vocación de San Mateo',
    author: 'Caravaggio (Michelangelo Merisi)',
    authorLifespan: '1571–1610',
    year: '1599–1600',
    movement: 'Barroco italiano · Tenebrismo',
    quote:
      'Un haz de luz diagonal irrumpe en una taberna oscura: lo sagrado irrumpe sin aviso en medio de monedas contadas y rostros comunes.',
    artwork: {
      imageUrl:
        'https://commons.wikimedia.org/wiki/Special:FilePath/The_Calling_of_Saint_Matthew-Caravaggo_(1599-1600).jpg?width=900',
      museum: 'Iglesia de San Luis de los Franceses, Roma',
      medium: 'Óleo sobre lienzo · 322 × 340 cm',
      palette: ['#1A1511', '#694729', '#A14628', '#D7B98A'],
    },
    explanation:
      'Caravaggio revolucionó la pintura occidental al sacar lo sublime de los cielos idealizados y traerlo a una habitación polvorienta con gente corriente vestida a la moda de su tiempo. La mano extendida de Cristo cita directamente la mano de Adán en la Capilla Sixtina de Miguel Ángel, mientras un rayo de luz teatral corta la penumbra señalando el instante exacto de una decisión irrevocable.',
    devices: [
      {
        name: 'Tenebrismo diagonal',
        excerpt: 'El rayo de luz que desciende desde la ventana invisible',
        explanation:
          'La luz deja de ser uniforme y se convierte en protagonista narrativo y simbólico: revela la gracia en medio de la sombra.',
      },
      {
        name: 'Cita visual (intertextualidad pictórica)',
        excerpt: 'La mano derecha de Cristo',
        explanation:
          'Invierte la mano de Adán pintada por Miguel Ángel, sugiriendo un segundo nacimiento espiritual.',
      },
    ],
    authorBio:
      'Pintor milanés de vida tempestuosa y genialidad fulgurante. En apenas quince años transformó el arte europeo, influyendo directamente en Velázquez, Rembrandt y el cine moderno.',
    historicalContext:
      'Pintado en Roma en el cambio al siglo XVII, en plena Contrarreforma, cuando el arte buscaba conmover directamente a los sentidos del espectador común.',
    intertextuality: [
      {
        targetId: 'goya-saturno',
        relation: 'influye_en',
        note: 'El drama psicológico de luz y sombra de Caravaggio abrió el linaje que culmina en las Pinturas negras de Goya.',
      },
      {
        targetId: 'velazquez-meninas',
        relation: 'influye_en',
        note: 'El realismo táctil y la observación directa de la luz en Velázquez nacen de la revolución caravaggista.',
      },
    ],
    tags: ['Arte', 'Barroco', 'Luz', 'Tenebrismo', 'Italia'],
  },
  {
    id: 'turner-temeraire',
    discipline: 'arte',
    language: 'en',
    originalLanguageLabel: 'Inglés',
    region: 'anglosajon',
    title: 'The Fighting Temeraire (El Temerario remolcado a dique seco)',
    author: 'J. M. W. Turner',
    authorLifespan: '1775–1851',
    year: '1839',
    movement: 'Romanticismo inglés · Precursor del impresionismo',
    quote:
      'The sun is God.',
    translationEs:
      'El sol es Dios.',
    artwork: {
      imageUrl:
        'https://commons.wikimedia.org/wiki/Special:FilePath/The_Fighting_Temeraire,_JMW_Turner,_National_Gallery.jpg?width=900',
      museum: 'National Gallery, Londres',
      medium: 'Óleo sobre lienzo · 90,7 × 121,6 cm',
      palette: ['#2E3742', '#798A99', '#D68C45', '#E8D5B7'],
    },
    explanation:
      'Un majestuoso navío de vela —héroe de la batalla de Trafalgar— aparece pálido como un fantasma mientras un pequeño y ruidoso remolcador negro a vapor lo arrastra hacia el desguace bajo un atardecer incendiado. Turner pinta el paso de una era a otra: la melancolía por la belleza antigua desplazada por la era industrial.',
    devices: [
      {
        name: 'Contraste cromático frío / cálido',
        excerpt: 'El barco fantasmal en blancos azulados frente al cielo en llamas',
        explanation:
          'Disuelve las formas sólidas en atmósfera pura, anunciando el impresionismo y el arte abstracto.',
      },
      {
        name: 'Símbolo del cambio de época',
        excerpt: 'El pequeño vapor oscuro delante del gran velero',
        explanation:
          'El humo negro del progreso técnico rompe la serenidad del horizonte, condensando toda la Revolución Industrial en una escena.',
      },
    ],
    authorBio:
      'Pintor inglés conocido como «el pintor de la luz». Viajero incansable y experimentador radical con la acuarela y el óleo, liberó el color de la línea rígida.',
    historicalContext:
      'Expuesto en Londres en 1839, en los inicios de la época victoriana, cuando ferrocarriles y barcos de vapor transformaban irreversiblemente el paisaje y el tiempo humano.',
    intertextuality: [
      {
        targetId: 'benjamin-angel-historia',
        relation: 'dialoga_con',
        note: 'Captura con pinceladas de fuego la misma ambivalencia ante el progreso técnico que Benjamin analizaría un siglo después.',
      },
      {
        targetId: 'friedrich-caminante',
        relation: 'dialoga_con',
        note: 'Dos cumbres del romanticismo europeo donde la atmósfera se vuelve estado del alma.',
      },
    ],
    tags: ['Arte', 'Inglés', 'Luz', 'Progreso', 'Romanticismo'],
  },
  {
    id: 'pinto-indios-quito',
    discipline: 'arte',
    language: 'es',
    region: 'ecuador',
    title: 'Escena andina · El ojo costumbrista y espiritual del Ecuador',
    author: 'Joaquín Pinto',
    authorLifespan: '1842–1906',
    year: 'c. 1890',
    movement: 'Pintura ecuatoriana del siglo XIX · Escuela Quiteña tardía',
    quote:
      'En sus acuarelas y óleos de Quito y los Andes, Pinto elevó el retrato cotidiano de indígenas, arrieros y volcanes a documento poético de la identidad ecuatoriana.',
    artwork: {
      imageUrl:
        'https://commons.wikimedia.org/wiki/Special:FilePath/Joaquin_Pinto_-_El_Cotopaxi.jpg?width=900',
      museum: 'Colección Nacional de Arte del Ecuador, Quito',
      medium: 'Óleo y acuarela sobre tela y papel',
      palette: ['#3A4A5A', '#8C7A65', '#A34828', '#E2D8C8'],
    },
    explanation:
      'Joaquín Pinto es el gran puente entre la tradición virreinal de la Escuela Quiteña y el arte moderno ecuatoriano que luego estallaría con Camilo Egas, Eduardo Kingman y Oswaldo Guayasamín. Con rigor casi científico y profunda ternura, pintó tanto la majestuosidad volcánica del Cotopaxi como la dignidad silenciosa de los habitantes andinos.',
    devices: [
      {
        name: 'Luminosidad de altura andina',
        excerpt: 'Cielos diáfanos y nieves perpetuas sobre valles ocres',
        explanation:
          'Captura la nitidez peculiar de la luz ecuatorial de montaña, donde las sombras son nítidas y el horizonte parece cercano.',
      },
      {
        name: 'Mirada antropológica con dignidad',
        excerpt: 'Retratos y paisajes de los Andes del siglo XIX',
        explanation:
          'Evita el exotismo caricaturesco para registrar vestimentas, oficios y paisajes con respeto documental y sensibilidad lírica.',
      },
    ],
    authorBio:
      'Pintor, dibujante y grabador quiteño formado en la herencia de la Escuela Quiteña y autodidacta incansable. Maestro de toda una generación de artistas ecuatorianos de principios del siglo XX.',
    historicalContext:
      'Trabajó en el Quito de fines del siglo XIX —contemporáneo de Juan Montalvo—, cuando el Ecuador construía su imaginación visual propia entre el neoclasicismo europeo y el redescubrimiento del mundo andino.',
    intertextuality: [
      {
        targetId: 'juan-montalvo-siete-tratados',
        relation: 'dialoga_con',
        note: 'Contemporáneos en el Ecuador del siglo XIX que forjaron una conciencia estética y cultural propia.',
      },
      {
        targetId: 'cesar-davila-boletin',
        relation: 'influye_en',
        note: 'Su mirada respetuosa hacia el mundo andino abre el camino a la estética indigenista y a la poesía telúrica ecuatoriana del siglo XX.',
      },
    ],
    tags: ['Arte', 'Ecuador', 'Andes', 'Quito', 'Paisaje'],
  },
];
