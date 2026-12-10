import type { LexiconEntry } from '@/lib/schemas';

export const LEXICON_ENTRIES: LexiconEntry[] = [
  {
    id: 'amawta',
    word: 'Amawta',
    category: 'espanol_culto',
    partOfSpeech: 'sustantivo',
    pronunciation: 'a-máu-ta',
    origin: 'quechua',
    rootSummary: 'Quechua amawta ("sabio, maestro, filósofo")',
    definition:
      'En la tradición andina, sabio, filósofo y maestro encargado de cultivar y transmitir el conocimiento, la ética, la poesía y la memoria colectiva.',
    nuance:
      'No designa a un simple erudito que acumula datos, sino a quien une saber, contemplación y cuidado de la comunidad. José Carlos Mariátegui eligió «Amauta» para nombrar su célebre revista cultural.',
    etymologyTree: [
      { stage: 'Quechua clásico', form: 'amawta', meaning: 'sabio, consejero, maestro del yachaywasi' },
      { stage: 'Español andino', form: 'amauta / amawta', meaning: 'pensador, filósofo y guía cultural' },
    ],
    cognates: ['yachay (saber)', 'harawikuq (poeta andino)', 'amautismo'],
    literaryExample: {
      sentence: 'El amawta no imponía verdades cerradas: enseñaba a leer el cielo, el surco y la palabra con el mismo asombro.',
      source: 'Tradición filosófica andina',
    },
    relatedCardId: 'cesar-davila-boletin',
  },
  {
    id: 'aporia',
    word: 'Aporía',
    category: 'espanol_culto',
    partOfSpeech: 'sustantivo femenino',
    pronunciation: 'a-po-rí-a',
    origin: 'griego',
    rootSummary: 'a- (sin) + póros (paso, camino, salida)',
    definition:
      'Dificultad lógica o paradoja filosófica sin salida aparente, donde dos argumentos igualmente sólidos se contradicen.',
    nuance:
      'En los diálogos de Platón, llegar a una aporía no es un fracaso: es el momento fértil en que se derrumban las falsas certezas y empieza el verdadero filosofar.',
    etymologyTree: [
      { stage: 'Raíz griega', form: 'ἀ- (a-) + πόρος (póros)', meaning: 'sin + pasaje, vado o recurso' },
      { stage: 'Griego clásico', form: 'ἀπορία (aporía)', meaning: 'callejón sin salida, perplejidad filosófica' },
      { stage: 'Español', form: 'aporía', meaning: 'paradoja o encrucijada del pensamiento' },
    ],
    cognates: ['poro', 'poroso', 'Bósforo ("paso del buey")', 'emporio'],
    literaryExample: {
      sentence: 'Toda la ficción de Borges habita una aporía luminosa: intentar nombrar lo infinito con un lenguaje finito.',
      source: 'Uso filosófico y literario',
    },
    relatedCardId: 'borges-aleph',
  },
  {
    id: 'inefable',
    word: 'Inefable',
    category: 'espanol_culto',
    partOfSpeech: 'adjetivo',
    pronunciation: 'i-ne-fá-ble',
    origin: 'latin',
    rootSummary: 'in- (no) + ex- (hacia afuera) + fari (hablar)',
    definition:
      'Aquello tan intenso, sutil o sublime que no puede expresarse cabalmente con palabras.',
    nuance:
      'A diferencia de "indescriptible" (más cotidiano), «inefable» guarda un matiz poético y místico: no falta vocabulario por pobreza del hablante, sino porque la experiencia desborda el lenguaje.',
    etymologyTree: [
      { stage: 'Raíz indoeuropea', form: '*bhā-', meaning: 'hablar, decir' },
      { stage: 'Latín clásico', form: 'in- + effābilis (de effāri)', meaning: 'que no puede pronunciarse hacia afuera' },
      { stage: 'Español', form: 'inefable', meaning: 'imposible de agotar con palabras' },
    ],
    cognates: ['fábula', 'fama', 'infante ("el que aún no habla")', 'prefacio', 'afable'],
    literaryExample: {
      sentence: 'Queda tras el último verso de Pizarnik una claridad inefable, hecha más de silencio que de tinta.',
      source: 'Crítica poética',
    },
    relatedCardId: 'pizarnik-arbol-de-diana',
  },
  {
    id: 'ataraxia',
    word: 'Ataraxia',
    category: 'espanol_culto',
    partOfSpeech: 'sustantivo femenino',
    pronunciation: 'a-ta-rák-sia',
    origin: 'griego',
    rootSummary: 'a- (sin) + tarakhḗ (agitación, turbación)',
    definition:
      'Serenidad lúcida e imperturbabilidad del ánimo frente a los vaivenes de la fortuna y el miedo.',
    nuance:
      'No es apatía ni frialdad indiferente, sino el equilibrio interior que buscaban estoicos y epicúreos al distinguir lo que depende de nosotros de lo que no.',
    etymologyTree: [
      { stage: 'Griego antiguo', form: 'ταράσσω (tarássō)', meaning: 'agitar, revolver el agua, perturbar' },
      { stage: 'Griego helenístico', form: 'ἀταραξία (ataraxía)', meaning: 'ausencia de turbación, calma del alma' },
      { stage: 'Español', form: 'ataraxia', meaning: 'serenidad profunda e imperturbable' },
    ],
    cognates: ['ataxia ("falta de orden en el movimiento")'],
    literaryExample: {
      sentence: 'Séneca no predicaba huir del mundo, sino cultivar una ataraxia capaz de resistir el ruido de Roma.',
      source: 'Filosofía estoica',
    },
    relatedCardId: 'seneca-brevedad-vida',
  },
  {
    id: 'palimpsesto',
    word: 'Palimpsesto',
    category: 'espanol_culto',
    partOfSpeech: 'sustantivo masculino',
    pronunciation: 'pa-limp-sés-to',
    origin: 'griego',
    rootSummary: 'pálin (de nuevo) + psēstós (raspado, borrado)',
    definition:
      'Manuscrito antiguo en el que se raspó un texto previo para escribir otro encima, dejando visibles huellas del primero; por extensión, toda obra, ciudad o memoria hecha de capas superpuestas.',
    nuance:
      'Es la metáfora predilecta de la teoría de la intertextualidad: ningún libro ni ninguna ciudad nace en blanco; siempre escribimos sobre huellas anteriores.',
    etymologyTree: [
      { stage: 'Griego clásico', form: 'πάλιν (pálin) + ψάω (psáō)', meaning: 'otra vez + raspar, frotar' },
      { stage: 'Latín', form: 'palimpsestus', meaning: 'pergamino reutilizado' },
      { stage: 'Español', form: 'palimpsesto', meaning: 'texto o realidad con capas visibles de pasado' },
    ],
    cognates: ['palíndromo ("correr de nuevo hacia atrás")', 'palingenesia'],
    literaryExample: {
      sentence: 'Quito, como todo poema de larga memoria, es un palimpsesto donde lo preincaico, lo barroco y lo moderno conviven en la misma piedra.',
      source: 'Ensayo cultural',
    },
    relatedCardId: 'bolivar-echeverria-barroco',
  },
  {
    id: 'melancolia',
    word: 'Melancolía',
    category: 'espanol_culto',
    partOfSpeech: 'sustantivo femenino',
    pronunciation: 'me-lan-co-lí-a',
    origin: 'griego',
    rootSummary: 'mélas (negro) + kholḗ (bilis)',
    definition:
      'Tristeza vaga, profunda y pensativa, a menudo unida a la nostalgia y a la sensibilidad artística.',
    nuance:
      'Nació como concepto médico en la teoría hipocrática de los cuatro humores («bilis negra»), pero desde Aristóteles y el Renacimiento se asoció al temperamento contemplativo y creador.',
    etymologyTree: [
      { stage: 'Griego antiguo', form: 'μέλας (mélas) + χολή (kholḗ)', meaning: 'negro + bilis' },
      { stage: 'Latín tardío', form: 'melancholia', meaning: 'humor sombrío y meditativo' },
      { stage: 'Español', form: 'melancolía', meaning: 'tristeza honda y contemplativa' },
    ],
    cognates: ['melanina', 'Melanesia', 'cólera ("bilis")', 'colesterol'],
    literaryExample: {
      sentence: 'En los versos de Medardo Ángel Silva la melancolía no es mero abatimiento, sino música vespertina.',
      source: 'Lectura modernista',
    },
    relatedCardId: 'medardo-alma-en-los-labios',
  },
  {
    id: 'catarsis',
    word: 'Catarsis',
    category: 'espanol_culto',
    partOfSpeech: 'sustantivo femenino',
    pronunciation: 'ca-tár-sis',
    origin: 'griego',
    rootSummary: 'kátharsis ("purificación, limpieza interior")',
    definition:
      'Purificación o liberación emocional profunda que produce una obra trágica o artística al enfrentarnos con el dolor y la compasión.',
    nuance:
      'Aristóteles la usó en la «Poética» para explicar por qué salimos reconfortados, y no destruidos, después de presenciar una tragedia en el teatro.',
    etymologyTree: [
      { stage: 'Griego clásico', form: 'καθαρός (katharós)', meaning: 'puro, limpio, sin mezcla' },
      { stage: 'Griego filosófico', form: 'κάθαρσις (kátharsis)', meaning: 'purgación ritual o liberación estética' },
      { stage: 'Español', form: 'catarsis', meaning: 'liberación interior a través del arte o la emoción' },
    ],
    cognates: ['cátaro ("puro")', 'catártico'],
    literaryExample: {
      sentence: 'Frente a la violencia desnuda del Saturno de Goya, el espectador atraviesa una catarsis incómoda y lúcida.',
      source: 'Estética comparada',
    },
    relatedCardId: 'goya-saturno',
  },
  {
    id: 'kairos',
    word: 'Kairós',
    category: 'espanol_culto',
    partOfSpeech: 'sustantivo masculino',
    pronunciation: 'kai-rós',
    origin: 'griego',
    rootSummary: 'kairós ("instante oportuno, tiempo cualitativo")',
    definition:
      'El momento justo, irrepetible y cargado de sentido en el que algo decisivo puede ocurrir, en contraste con el tiempo medible del reloj.',
    nuance:
      'Los griegos distinguían entre «Chrónos» (el tiempo secuencial que pasa y devora) y «Kairós» (el instante oportuno que se atrapa al vuelo).',
    etymologyTree: [
      { stage: 'Griego homérico', form: 'καιρός (kairós)', meaning: 'punto exacto donde entra la flecha o la lanzadera del telar' },
      { stage: 'Griego clásico', form: 'καιρός', meaning: 'ocasión propicia, instante decisivo' },
      { stage: 'Español culto', form: 'kairós', meaning: 'tiempo cualitativo de oportunidad o revelación' },
    ],
    cognates: ['cronología (su opuesto en Chrónos)'],
    literaryExample: {
      sentence: 'El rayo de luz diagonal en Caravaggio pinta exactamente un kairós: el segundo irreversible de una llamada.',
      source: 'Historia del arte',
    },
    relatedCardId: 'caravaggio-san-mateo',
  },
  {
    id: 'epifania',
    word: 'Epifanía',
    category: 'espanol_culto',
    partOfSpeech: 'sustantivo femenino',
    pronunciation: 'e-pi-fa-ní-a',
    origin: 'griego',
    rootSummary: 'epí (sobre) + phaínein (mostrar, brillar)',
    definition:
      'Revelación súbita y luminosa del sentido profundo de algo cotidiano, como si un velo se corriera de golpe.',
    nuance:
      'James Joyce popularizó su sentido literario moderno: un gesto mínimo, una frase o un objeto banal se iluminan de pronto con claridad deslumbrante.',
    etymologyTree: [
      { stage: 'Griego antiguo', form: 'ἐπί (epí) + φαίνω (phaínō)', meaning: 'sobre + hacer visible, resplandecer' },
      { stage: 'Griego tardío', form: 'ἐπιφάνεια (epipháneia)', meaning: 'aparición, manifestación luminosa' },
      { stage: 'Español', form: 'epifanía', meaning: 'momento repentino de claridad o revelación' },
    ],
    cognates: ['fenómeno', 'diáfano', 'fantasma', 'énfasis', 'faro'],
    literaryExample: {
      sentence: 'Un micrograma de Carrera Andrade es una epifanía portátil: tres versos bastan para ver un caracol como nunca antes.',
      source: 'Ensayo poético',
    },
    relatedCardId: 'jorge-carrera-andrade-microgramas',
  },
  {
    id: 'sinestesia',
    word: 'Sinestesia',
    category: 'espanol_culto',
    partOfSpeech: 'sustantivo femenino',
    pronunciation: 'si-nes-té-sia',
    origin: 'griego',
    rootSummary: 'sýn (junto, con) + aísthēsis (sensación, percepción)',
    definition:
      'Cruce perceptivo o figura literaria que mezcla sensaciones pertenecientes a sentidos distintos (como atribuir color al viento o sabor a la música).',
    nuance:
      'Comparte raíz exacta con «estética» (aísthēsis): lo bello comienza siempre en la intensidad con que sentimos el mundo.',
    etymologyTree: [
      { stage: 'Griego clásico', form: 'σύν (sýn) + αἴσθησις (aísthēsis)', meaning: 'junto + percepción sensorial' },
      { stage: 'Neolatín científico', form: 'synaesthesia', meaning: 'sensación simultánea entre sentidos' },
      { stage: 'Español', form: 'sinestesia', meaning: 'fusión poética o neurológica de los sentidos' },
    ],
    cognates: ['estética', 'anestesia ("sin sensación")', 'cenestesia'],
    literaryExample: {
      sentence: 'Cuando Lorca escribe «Verde viento», la sinestesia vuelve visible el aire nocturno de Andalucía.',
      source: 'Retórica y poética',
    },
    relatedCardId: 'lorca-romancero',
  },
  {
    id: 'anagnorisis',
    word: 'Anagnórisis',
    category: 'espanol_culto',
    partOfSpeech: 'sustantivo femenino',
    pronunciation: 'a-nag-nó-ri-sis',
    origin: 'griego',
    rootSummary: 'aná (de nuevo, hacia arriba) + gnōrízein (conocer)',
    definition:
      'Instante decisivo de una obra en que un personaje descubre una verdad oculta sobre su propia identidad o destino, pasando de la ignorancia al conocimiento.',
    nuance:
      'El ejemplo arquetípico es Edipo al descubrir quién es realmente; en literatura moderna, suele ser un reconocimiento silencioso y devastador.',
    etymologyTree: [
      { stage: 'Raíz indoeuropea', form: '*gnō-', meaning: 'conocer, reconocer' },
      { stage: 'Griego clásico', form: 'ἀναγνώρισις (anagnṓrisis)', meaning: 'reconocimiento súbito en la tragedia' },
      { stage: 'Español', form: 'anagnórisis', meaning: 'descubrimiento transformador de una verdad oculta' },
    ],
    cognates: ['gnosis', 'diagnóstico', 'agnóstico', 'ignorar', 'conocer'],
    literaryExample: {
      sentence: 'En «Ante la ley» de Kafka, la anagnórisis llega en el último aliento: la puerta siempre estuvo abierta solo para él.',
      source: 'Teoría narrativa',
    },
    relatedCardId: 'kafka-ante-la-ley',
  },
  {
    id: 'ubicuidad',
    word: 'Ubicuidad',
    category: 'espanol_culto',
    partOfSpeech: 'sustantivo femenino',
    pronunciation: 'u-bi-cui-dád',
    origin: 'latin',
    rootSummary: 'ubīque ("en todas partes", de ubi = donde)',
    definition:
      'Cualidad de estar presente simultáneamente en todas partes o de parecer estar en muchos lugares a la vez.',
    nuance:
      'En literatura y filosofía sirve tanto para describir una presencia omnipresente como para señalar el fenómeno moderno de la hiperconectividad.',
    etymologyTree: [
      { stage: 'Latín clásico', form: 'ubi + -que → ubīque', meaning: 'donde + quiera → en todas partes' },
      { stage: 'Latín escolástico', form: 'ubiquitas', meaning: 'presencia simultánea universal' },
      { stage: 'Español', form: 'ubicuidad', meaning: 'capacidad o sensación de estar en todo lugar' },
    ],
    cognates: ['ubicuo', 'ubicar', 'ubicación'],
    literaryExample: {
      sentence: 'El Aleph en el sótano de la calle Garay concede al narrador una ubicuidad vertiginosa.',
      source: 'Lectura borgeana',
    },
    relatedCardId: 'borges-aleph',
  },
  {
    id: 'acedia',
    word: 'Acedia',
    category: 'espanol_culto',
    partOfSpeech: 'sustantivo femenino',
    pronunciation: 'a-cé-dia',
    origin: 'griego',
    rootSummary: 'a- (sin) + kēdos (cuidado, solicitud, interés)',
    definition:
      'Desgano espiritual profundo, hastío sin causa precisa y pérdida de cuidado por el propio existir.',
    nuance:
      'Llamada por los monjes del desierto «el demonio del mediodía», es más honda que la pereza física: es la tristeza frente a lo que exige compromiso o sentido.',
    etymologyTree: [
      { stage: 'Griego antiguo', form: 'ἀκηδία (akēdía)', meaning: 'falta de cuidado, torpor del alma' },
      { stage: 'Latín medieval', form: 'acedia', meaning: 'tedio espiritual y desaliento' },
      { stage: 'Español', form: 'acedia', meaning: 'apatía melancólica y desinterés vital' },
    ],
    cognates: ['epicedio ("canto fúnebre de duelo")'],
    literaryExample: {
      sentence: 'Frente a la acedia del burgués moderno, Nietzsche invoca el caos creador de la estrella danzante.',
      source: 'Historia de las ideas',
    },
    relatedCardId: 'nietzsche-zarathustra',
  },
  {
    id: 'soliloquio',
    word: 'Soliloquio',
    category: 'espanol_culto',
    partOfSpeech: 'sustantivo masculino',
    pronunciation: 'so-li-ló-quio',
    origin: 'latin',
    rootSummary: 'sōlus (solo) + loquī (hablar)',
    definition:
      'Discurso que una persona sostiene consigo misma en voz alta o en la intimidad de su conciencia, como si se desdoblara para escucharse.',
    nuance:
      'A diferencia del «monólogo» (que puede dirigirse a un público o a un interlocutor mudo), el soliloquio ocurre estrictamente a solas con la propia mente.',
    etymologyTree: [
      { stage: 'Latín tardío (San Agustín)', form: 'sōlus + loquī → sōliloquium', meaning: 'hablar a solas consigo mismo' },
      { stage: 'Español', form: 'soliloquio', meaning: 'reflexión íntima hablada en soledad' },
    ],
    cognates: ['elocuencia', 'coloquio', 'locuaz', 'ventrílocuo', 'circunloquio'],
    literaryExample: {
      sentence: '«Las olas» de Virginia Woolf entrelaza seis soliloquios que fluyen como corrientes de un mismo mar.',
      source: 'Estudios narrativos',
    },
    relatedCardId: 'woolf-las-olas',
  },
  {
    id: 'efimero',
    word: 'Efímero',
    category: 'espanol_culto',
    partOfSpeech: 'adjetivo',
    pronunciation: 'e-fí-me-ro',
    origin: 'griego',
    rootSummary: 'epí (durante) + hēméra (día)',
    definition:
      'Aquello que dura apenas un día o tiene una existencia brevísimo y pasajera.',
    nuance:
      'Originalmente describía insectos y flores que nacen al alba y mueren al anochecer; en poesía recuerda que la brevedad puede volver más precioso lo que amamos.',
    etymologyTree: [
      { stage: 'Griego antiguo', form: 'ἐπί (epí) + ἡμέρα (hēméra)', meaning: 'por espacio de + un solo día' },
      { stage: 'Griego clásico', form: 'ἐφήμερος (ephḗmeros)', meaning: 'que vive un día; mortal' },
      { stage: 'Español', form: 'efímero', meaning: 'fugaz, pasajero, breve' },
    ],
    cognates: ['efeméride', 'hemeroteca ("archivo de diarios")'],
    literaryExample: {
      sentence: 'Próspero recuerda que nuestros palacios y nuestra breve vida son tan efímeros como la materia de un sueño.',
      source: 'Lectura shakespeariana',
    },
    relatedCardId: 'shakespeare-tempestad',
  },
  {
    id: 'eudaimonia',
    word: 'Eudaimonía',
    category: 'espanol_culto',
    partOfSpeech: 'sustantivo femenino',
    pronunciation: 'eu-dai-mo-ní-a',
    origin: 'griego',
    rootSummary: 'eu- (bueno, bien) + daímōn (espíritu interior, destino)',
    definition:
      'Plenitud vital o florecimiento humano alcanzado al vivir con excelencia ética, propósito y lucidez.',
    nuance:
      'Suele traducirse mal como simple «felicidad» placentera; para Aristóteles es mucho más exigente: es el despliegue pleno de lo mejor que somos.',
    etymologyTree: [
      { stage: 'Griego clásico', form: 'εὖ (eu) + δαίμων (daímōn)', meaning: 'buen + espíritu guardián o vocación interior' },
      { stage: 'Filosofía griega', form: 'εὐδαιμονία (eudaimonía)', meaning: 'vida floreciente y lograda' },
      { stage: 'Español culto', form: 'eudaimonía / eudemonía', meaning: 'plenitud ética y existencial' },
    ],
    cognates: ['eufonía', 'eutanasia', 'eufemismo', 'demonio (de daímōn)'],
    literaryExample: {
      sentence: 'Salvar la propia circunstancia, como pide Ortega, es una forma contemporánea de aspirar a la eudaimonía.',
      source: 'Ética contemporánea',
    },
    relatedCardId: 'ortega-meditaciones-quijote',
  },
  {
    id: 'perspicacia',
    word: 'Perspicacia',
    category: 'espanol_culto',
    partOfSpeech: 'sustantivo femenino',
    pronunciation: 'pers-pi-cá-cia',
    origin: 'latin',
    rootSummary: 'per- (a través de) + specere (mirar, observar)',
    definition:
      'Agudeza intelectual y sutileza de la mirada capaz de penetrar más allá de las apariencias superficiales.',
    nuance:
      'Literalmente significa «mirar a través»: el perspicaz ve lo transparente allí donde otros solo ven un muro opaco.',
    etymologyTree: [
      { stage: 'Latín clásico', form: 'per- + specere → perspicax', meaning: 'mirar a través → de vista penetrante' },
      { stage: 'Español', form: 'perspicacia', meaning: 'penetración mental y agudeza crítica' },
    ],
    cognates: ['espejo', 'perspectiva', 'espectáculo', 'sospechar', 'introspección'],
    literaryExample: {
      sentence: 'Con irónica perspicacia, Pablo Palacio desnuda las rutinas morales escondidas tras una simple nota de crónica roja.',
      source: 'Crítica literaria ecuatoriana',
    },
    relatedCardId: 'pablo-palacio-antropofago',
  },
  {
    id: 'elocuencia',
    word: 'Elocuencia',
    category: 'espanol_culto',
    partOfSpeech: 'sustantivo femenino',
    pronunciation: 'e-lo-cuén-cia',
    origin: 'latin',
    rootSummary: 'ex- (hacia afuera) + loquī (hablar)',
    definition:
      'Facultad de hablar o escribir con claridad, vigor, belleza y poder de persuasión.',
    nuance:
      'La verdadera elocuencia no consiste en acumular adornos vacíos, sino en hallar la palabra exacta que ilumina y conmueve.',
    etymologyTree: [
      { stage: 'Latín clásico', form: 'ēloquī (de ex- + loquī)', meaning: 'expresar plenamente hacia afuera' },
      { stage: 'Latín retórico', form: 'ēloquentia', meaning: 'arte del bien decir' },
      { stage: 'Español', form: 'elocuencia', meaning: 'expresión clara, bella y persuasiva' },
    ],
    cognates: ['locución', 'soliloquio', 'interlocutor', 'grandilocuente'],
    literaryExample: {
      sentence: 'La elocuencia de Juan Montalvo convertía cada ensayo en un monumento de prosa castellana.',
      source: 'Historia literaria',
    },
    relatedCardId: 'juan-montalvo-siete-tratados',
  },
  {
    id: 'mimesis',
    word: 'Mímesis',
    category: 'espanol_culto',
    partOfSpeech: 'sustantivo femenino',
    pronunciation: 'mí-me-sis',
    origin: 'griego',
    rootSummary: 'mīmeîsthai ("imitar, representar")',
    definition:
      'Representación artística de la realidad; no copia mecánica, sino recreación simbólica que revela verdades humanas.',
    nuance:
      'Platón desconfiaba de la mímesis por considerarla "copia de una copia"; Aristóteles la reivindicó como una forma esencial de aprendizaje y placer intelectual.',
    etymologyTree: [
      { stage: 'Griego clásico', form: 'μῖμος (mîmos)', meaning: 'actor, imitador' },
      { stage: 'Griego filosófico', form: 'μίμησις (mímēsis)', meaning: 'representación creadora en el arte' },
      { stage: 'Español', form: 'mímesis', meaning: 'imitación o recreación estética de la realidad' },
    ],
    cognates: ['mimo', 'mimético', 'mimetismo', 'pantomima'],
    literaryExample: {
      sentence: 'En «Las Meninas», Velázquez lleva la mímesis hasta el vértigo: representa incluso el aire y el propio acto de representar.',
      source: 'Teoría del arte',
    },
    relatedCardId: 'velazquez-meninas',
  },
  {
    id: 'alambique',
    word: 'Alambique',
    category: 'espanol_culto',
    partOfSpeech: 'sustantivo masculino',
    pronunciation: 'a-lam-bí-que',
    origin: 'arabe',
    rootSummary: 'Árabe al-ʾinbīq ← Griego ámbix ("copa, vaso de destilación")',
    definition:
      'Aparato para destilar líquidos; en sentido figurado y literario, proceso de depurar una idea o un poema hasta quedarse solo con su esencia.',
    nuance:
      'Es una joya etimológica viajera: nació en el griego antiguo, viajó al árabe científico medieval con el artículo «al-» y entró al español como puente entre culturas.',
    etymologyTree: [
      { stage: 'Griego antiguo', form: 'ἄμβιξ (ámbix)', meaning: 'copa o tapa de vaso' },
      { stage: 'Árabe clásico', form: 'الإنبيق (al-ʾinbīq)', meaning: 'el destilador alquímico' },
      { stage: 'Español', form: 'alambique', meaning: 'destilador; depuración sutil del lenguaje' },
    ],
    cognates: ['alambicado ("rebuscado en exceso")', 'alquimia', 'alcohol'],
    literaryExample: {
      sentence: 'Quevedo pasó el castellano por un alambique conceptista hasta destilar dos palabras eternas: polvo enamorado.',
      source: 'Estilística barroca',
    },
    relatedCardId: 'quevedo-amor-constante',
  },
  {
    id: 'alborozo',
    word: 'Alborozo',
    category: 'espanol_culto',
    partOfSpeech: 'sustantivo masculino',
    pronunciation: 'al-bo-ró-zo',
    origin: 'arabe',
    rootSummary: 'Árabe hispánico al-burūz ("salida festiva, desfile de recibimiento")',
    definition:
      'Alegría viva, luminosa y expansiva que desborda en entusiasmo compartido.',
    nuance:
      'Tiene una sonoridad más jubilosa y poética que "alegría" o "emoción", evocando originalmente el salir a la calle para recibir a alguien querido.',
    etymologyTree: [
      { stage: 'Árabe clásico', form: 'بروز (burūz)', meaning: 'aparición, salida solemne al exterior' },
      { stage: 'Árabe andalusí', form: 'al-burūz', meaning: 'recibimiento festivo con música y júbilo' },
      { stage: 'Español', form: 'alborozo', meaning: 'placer extraordinario y regocijo vivo' },
    ],
    cognates: ['alborozar', 'alborozado'],
    literaryExample: {
      sentence: 'Whitman pronuncia con contagioso alborozo su derecho a contener multitudes.',
      source: 'Uso literario',
    },
    relatedCardId: 'whitman-canto-a-mi-mismo',
  },
  {
    id: 'pacha',
    word: 'Pacha',
    category: 'espanol_culto',
    partOfSpeech: 'sustantivo femenino',
    pronunciation: 'pá-cha',
    origin: 'quechua',
    rootSummary: 'Quechua y aimara pacha ("tiempo, espacio, mundo, época")',
    definition:
      'Categoría filosófica andina que une inseparablemente el tiempo y el espacio: el cosmos vivo entendido como tejido histórico y territorial.',
    nuance:
      'Antes de que la física moderna hablara de espacio-tiempo, el pensamiento andino ya concebía que lugar y época son una misma realidad indivisible.',
    etymologyTree: [
      { stage: 'Quechua / Aimara', form: 'pacha', meaning: 'tierra, universo, era, momento' },
      { stage: 'Compuestos andinos', form: 'Pachamama · Pachakutik', meaning: 'Madre Cosmos · vuelta o renovación del tiempo' },
    ],
    cognates: ['Pachamama', 'Pachakutik', 'Kay Pacha ("este mundo presente")'],
    literaryExample: {
      sentence: 'En la pintura de Joaquín Pinto y en la poesía de Dávila Andrade, los Andes no son un simple decorado sino pacha viva.',
      source: 'Pensamiento andino',
    },
    relatedCardId: 'pinto-indios-quito',
  },
  {
    id: 'verosimil',
    word: 'Verosímil',
    category: 'espanol_culto',
    partOfSpeech: 'adjetivo',
    pronunciation: 've-ro-sí-mil',
    origin: 'latin',
    rootSummary: 'vērus (verdadero) + similis (semejante)',
    definition:
      'Aquello que tiene apariencia de verdadero y resulta creíble dentro de las leyes internas de una obra o relato.',
    nuance:
      'En literatura lo verosímil importa más que lo real: un fantasma en «Pedro Páramo» es perfectamente verosímil porque obedece a la lógica poética de Comala.',
    etymologyTree: [
      { stage: 'Latín clásico', form: 'vērus + similis → vērīsimilis', meaning: 'semejante a la verdad' },
      { stage: 'Español', form: 'verosímil', meaning: 'creíble, coherente con la lógica del mundo narrado' },
    ],
    cognates: ['verdad', 'verificar', 'símil', 'similar', 'asimilar', 'inverosímil'],
    literaryExample: {
      sentence: 'Rulfo hace verosímil que los muertos conversen bajo la tierra de Comala con más nitidez que los vivos.',
      source: 'Poética narrativa',
    },
    relatedCardId: 'rulfo-pedro-paramo',
  },
  {
    id: 'weltanschauung',
    word: 'Weltanschauung',
    category: 'intraducible_de',
    partOfSpeech: 'sustantivo (alemán)',
    pronunciation: 'velt-án-shau-ung',
    origin: 'aleman',
    rootSummary: 'Welt (mundo) + Anschauung (contemplación, visión intuitiva)',
    definition:
      'Cosmovisión: la manera integral y profunda con que una persona, una época o una cultura contempla, interpreta y valora el mundo entero.',
    nuance:
      'Acuñada por Immanuel Kant y difundida por Humboldt y Dilthey, abarca no solo teorías racionales, sino también intuiciones estéticas, valores y sensibilidad histórica.',
    etymologyTree: [
      { stage: 'Alemán', form: 'Welt', meaning: 'mundo, universo humano' },
      { stage: 'Alemán filosófico', form: 'Anschauung (de schauen)', meaning: 'mirada atenta, contemplación intuitiva' },
      { stage: 'Compuesto', form: 'Weltanschauung', meaning: 'visión del mundo; cosmovisión' },
    ],
    cognates: ['Weltliteratur (literatura universal, Goethe)', 'Weltschmerz (dolor del mundo)'],
    literaryExample: {
      sentence: 'El ethos barroco de Bolívar Echeverría no es solo un estilo artístico, sino toda una Weltanschauung latinoamericana.',
      source: 'Filosofía comparada',
    },
    relatedCardId: 'bolivar-echeverria-barroco',
  },
  {
    id: 'sehnsucht',
    word: 'Sehnsucht',
    category: 'intraducible_de',
    partOfSpeech: 'sustantivo (alemán)',
    pronunciation: 'zén-zujt',
    origin: 'aleman',
    rootSummary: 'sehnen (anhelar profundamente) + Sucht (aflicción, impulso intenso)',
    definition:
      'Anhelo hondo, agridulce e indefinible hacia algo lejano, infinito o imposible de precisar del todo.',
    nuance:
      'Palabra clave del Romanticismo alemán: no es una nostalgia simple por un pasado concreto, sino una sed espiritual de horizonte y plenitud.',
    etymologyTree: [
      { stage: 'Alto alemán medio', form: 'senen + suht', meaning: 'languidecer de deseo + enfermedad o pasión' },
      { stage: 'Alemán romántico', form: 'Sehnsucht', meaning: 'nostalgia de lo infinito, anhelo profundo' },
    ],
    cognates: ['Fernweh ("nostalgia de lugares lejanos nunca visitados")', 'Heimweh ("nostalgia del hogar")'],
    literaryExample: {
      sentence: 'El viajero de espaldas frente al mar de nubes de Friedrich encarna en silencio la Sehnsucht romántica.',
      source: 'Estética alemana',
    },
    relatedCardId: 'friedrich-caminante',
  },
  {
    id: 'unheimlich',
    word: 'Unheimlich',
    category: 'intraducible_de',
    partOfSpeech: 'adjetivo (alemán)',
    pronunciation: 'un-háim-lij',
    origin: 'aleman',
    rootSummary: 'un- (no) + Heim (hogar, lo familiar)',
    definition:
      'Lo ominoso o siniestro: la inquietante sensación de extrañeza que surge precisamente dentro de lo más familiar y hogareño.',
    nuance:
      'Estudiado por Freud en su famoso ensayo de 1919, explica el escalofrío de Kafka o de los cuentos fantásticos de Cortázar: lo extraño no viene de otro planeta, sino de una grieta en nuestra propia casa.',
    etymologyTree: [
      { stage: 'Alemán', form: 'Heim → heimlich', meaning: 'hogar → íntimo, familiar, y también oculto' },
      { stage: 'Prefijo negativo', form: 'un- + heimlich', meaning: 'desfamiliarizado, inquietantemente extraño' },
    ],
    cognates: ['Heimat (patria íntima)', 'home (inglés)'],
    literaryExample: {
      sentence: 'El universo burocrático de Kafka resulta tan unheimlich porque se parece demasiado a una oficina cotidiana.',
      source: 'Teoría literaria',
    },
    relatedCardId: 'kafka-ante-la-ley',
  },
  {
    id: 'zeitgeist',
    word: 'Zeitgeist',
    category: 'intraducible_de',
    partOfSpeech: 'sustantivo (alemán)',
    pronunciation: 'tsáit-gaist',
    origin: 'aleman',
    rootSummary: 'Zeit (tiempo, época) + Geist (espíritu, mente)',
    definition:
      'El «espíritu de la época»: el clima intelectual, estético y moral invisible que moldea a una generación entera.',
    nuance:
      'Popularizado por Herder y Hegel, permite entender por qué artistas que nunca se conocieron —como Velázquez y Cervantes o Turner y Friedrich— exploran preguntas hermanas.',
    etymologyTree: [
      { stage: 'Alemán', form: 'Zeit + Geist', meaning: 'tiempo / era + espíritu / intelecto' },
      { stage: 'Uso universal', form: 'Zeitgeist', meaning: 'sensibilidad e ideas dominantes de un periodo histórico' },
    ],
    cognates: ['Geisteswissenschaften ("ciencias del espíritu / humanidades")', 'ghost (inglés)'],
    literaryExample: {
      sentence: 'El vapor oscuro que remolca al viejo velero en Turner condensa el Zeitgeist de la Revolución Industrial.',
      source: 'Historia cultural',
    },
    relatedCardId: 'turner-temeraire',
  },
  {
    id: 'bildung',
    word: 'Bildung',
    category: 'intraducible_de',
    partOfSpeech: 'sustantivo (alemán)',
    pronunciation: 'bíl-dung',
    origin: 'aleman',
    rootSummary: 'Bild (imagen, forma) + -ung (proceso de formación)',
    definition:
      'Autoformación espiritual, cultural y ética continua de una persona a través del arte, la filosofía, los viajes y la experiencia.',
    nuance:
      'No equivale a «entrenamiento» ni a acumular títulos técnicos: es esculpir la propia sensibilidad y libertad interior durante toda la vida. De ahí nace el género literario del «Bildungsroman».',
    etymologyTree: [
      { stage: 'Alto alemán antiguo', form: 'bilidi', meaning: 'imagen, figura, modelo interior' },
      { stage: 'Humanismo alemán (Humboldt / Goethe)', form: 'Bildung', meaning: 'cultivo integral del espíritu humano' },
    ],
    cognates: ['Bildungsroman ("novela de formación")', 'Vorbild ("modelo ejemplar")'],
    literaryExample: {
      sentence: 'AMAWTA nace como un espacio de Bildung cotidiana: leer, contemplar y afinar el lenguaje sin prisa utilitaria.',
      source: 'Humanismo clásico',
    },
    relatedCardId: 'goethe-fausto',
  },
  {
    id: 'serendipity',
    word: 'Serendipity (Serendipia)',
    category: 'intraducible_en',
    partOfSpeech: 'sustantivo (inglés)',
    pronunciation: 'se-ren-dí-pi-ti',
    origin: 'ingles',
    rootSummary: 'De Serendip (antiguo nombre persa de Sri Lanka), acuñada por Horace Walpole en 1754',
    definition:
      'Hallazgo valioso e inesperado que se produce por azar cuando se buscaba otra cosa, gracias a la atención y sagacidad de quien observa.',
    nuance:
      'Walpole la inventó inspirándose en el cuento persa «Los tres príncipes de Serendip», quienes descubrían verdades por accidente y perspicacia combinadas.',
    etymologyTree: [
      { stage: 'Persa / Sánscrito', form: 'Serendip (← Siṃhaladvīpa)', meaning: 'Isla de los leones (Sri Lanka)' },
      { stage: 'Inglés (Horace Walpole, 1754)', form: 'serendipity', meaning: 'don de hallar cosas preciosas no buscadas' },
      { stage: 'Español', form: 'serendipia', meaning: 'descubrimiento afortunado e inesperado' },
    ],
    cognates: ['serendipia', 'serendípico'],
    literaryExample: {
      sentence: 'El claro del bosque del que habla María Zambrano se parece a una serendipia espiritual: aparece cuando dejas de perseguirlo con ansiedad.',
      source: 'Ensayo filosófico',
    },
    relatedCardId: 'zambrano-claros-del-bosque',
  },
  {
    id: 'petrichor',
    word: 'Petrichor (Petricor)',
    category: 'intraducible_en',
    partOfSpeech: 'sustantivo (inglés ← griego)',
    pronunciation: 'pé-tri-kor',
    origin: 'ingles',
    rootSummary: 'Griego pétra (piedra) + īkhṓr (sangre etérea de los dioses)',
    definition:
      'El aroma cálido e inconfundible que brota de la tierra seca cuando caen las primeras gotas de lluvia.',
    nuance:
      'Acuñada en 1964 por dos científicos (Isabel Bear y Richard Thomas) con pura sensibilidad poética: imaginaron el olor de la lluvia sobre la piedra como la sangre invisible de los dioses antiguos.',
    etymologyTree: [
      { stage: 'Griego antiguo', form: 'πέτρα (pétra) + ἰχώρ (īkhṓr)', meaning: 'roca, piedra + fluido etéreo de los dioses' },
      { stage: 'Inglés (1964)', form: 'petrichor', meaning: 'aroma de la lluvia sobre el suelo árido' },
      { stage: 'Español', form: 'petricor', meaning: 'olor a tierra mojada' },
    ],
    cognates: ['petrificar', 'petróleo ("aceite de piedra")', 'icor'],
    literaryExample: {
      sentence: 'Pocas palabras unen ciencia y poesía con tanta delicadeza como petricor: la memoria olfativa de la primera lluvia.',
      source: 'Léxico poético',
    },
    relatedCardId: 'camus-verano-invencible',
  },
];
