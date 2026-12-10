import type { WorkCard } from '@/lib/schemas';
import { ECUADOR_LATAM_CARDS } from './ecuador-latam';
import { ESPANA_CARDS } from './espana';
import { ALEMAN_INGLES_CLASICOS_CARDS } from './aleman-ingles-clasicos';
import { ARTE_CARDS } from './arte';
import { EXTRAS_CARDS } from './extras';

export const WORK_CARDS: WorkCard[] = [
  ...ECUADOR_LATAM_CARDS,
  ...ESPANA_CARDS,
  ...ALEMAN_INGLES_CLASICOS_CARDS,
  ...ARTE_CARDS,
  ...EXTRAS_CARDS,
];

export const WORK_CARDS_BY_ID: Record<string, WorkCard> = Object.fromEntries(
  WORK_CARDS.map((card) => [card.id, card]),
);
