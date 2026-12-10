import { z } from 'zod';

export const DisciplineSchema = z.enum([
  'filosofia',
  'poesia',
  'literatura',
  'arte',
]);

export type Discipline = z.infer<typeof DisciplineSchema>;

export const LanguageSchema = z.enum(['es', 'de', 'en', 'clasico']);
export type CardLanguage = z.infer<typeof LanguageSchema>;

export const RegionSchema = z.enum([
  'ecuador',
  'latinoamerica',
  'espana',
  'alemania',
  'anglosajon',
  'universal',
]);
export type CardRegion = z.infer<typeof RegionSchema>;

export const LiteraryDeviceSchema = z.object({
  name: z.string().min(2),
  excerpt: z.string().min(2),
  explanation: z.string().min(10),
});
export type LiteraryDevice = z.infer<typeof LiteraryDeviceSchema>;

export const IntertextRelationSchema = z.enum([
  'influye_en',
  'dialoga_con',
  'responde_a',
  'contrasta_con',
]);
export type IntertextRelation = z.infer<typeof IntertextRelationSchema>;

export const IntertextLinkSchema = z.object({
  targetId: z.string().min(2),
  relation: IntertextRelationSchema,
  note: z.string().min(8),
});
export type IntertextLink = z.infer<typeof IntertextLinkSchema>;

export const ArtworkMetaSchema = z.object({
  imageUrl: z.string().url(),
  museum: z.string().min(2),
  medium: z.string().min(2),
  palette: z.array(z.string()).min(2).max(5),
});

export const WorkCardSchema = z.object({
  id: z.string().min(2),
  discipline: DisciplineSchema,
  language: LanguageSchema,
  originalLanguageLabel: z.string().optional(),
  region: RegionSchema,
  title: z.string().min(2),
  author: z.string().min(2),
  authorLifespan: z.string().min(4),
  year: z.string().min(2),
  movement: z.string().min(2),
  /** Original text (in ES, DE, or EN). For universal classics, the Spanish translation goes here. */
  quote: z.string().min(8),
  /** Spanish translation when language is 'de' or 'en' */
  translationEs: z.string().optional(),
  /** Only for 'arte' discipline cards */
  artwork: ArtworkMetaSchema.optional(),
  /** Back of card — Layer 1: clear, deep explanation */
  explanation: z.string().min(40),
  /** Back of card — Layer 2: literary devices or aesthetic/visual techniques */
  devices: z.array(LiteraryDeviceSchema),
  /** Back of card — Layer 3: author portrait + historical context */
  authorBio: z.string().min(40),
  historicalContext: z.string().min(40),
  /** Back of card — Layer 4: intertextuality links to other cards */
  intertextuality: z.array(IntertextLinkSchema),
  tags: z.array(z.string()).min(1),
  readingBadge: z.enum(['leyendo', 'leido', 'nota_personal']).optional(),
});

export type WorkCard = z.infer<typeof WorkCardSchema>;

export const EtymologyOriginSchema = z.enum([
  'griego',
  'latin',
  'arabe',
  'quechua',
  'aleman',
  'ingles',
]);
export type EtymologyOrigin = z.infer<typeof EtymologyOriginSchema>;

export const EtymologyStepSchema = z.object({
  stage: z.string().min(2),
  form: z.string().min(1),
  meaning: z.string().min(2),
});
export type EtymologyStep = z.infer<typeof EtymologyStepSchema>;

export const LexiconEntrySchema = z.object({
  id: z.string().min(2),
  word: z.string().min(2),
  category: z.enum(['espanol_culto', 'intraducible_de', 'intraducible_en']),
  partOfSpeech: z.string().min(2),
  pronunciation: z.string().optional(),
  origin: EtymologyOriginSchema,
  rootSummary: z.string().min(4),
  definition: z.string().min(15),
  nuance: z.string().min(20),
  etymologyTree: z.array(EtymologyStepSchema).min(2),
  cognates: z.array(z.string()).min(1),
  literaryExample: z.object({
    sentence: z.string().min(10),
    source: z.string().min(2),
  }),
  relatedCardId: z.string().optional(),
});

export type LexiconEntry = z.infer<typeof LexiconEntrySchema>;
