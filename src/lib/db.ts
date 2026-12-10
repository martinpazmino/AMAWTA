import Dexie, { type Table } from 'dexie';
import type { WorkCard } from './schemas';

export type ReadingStatus = 'leyendo' | 'leido' | 'por_leer';

export interface CustomWorkRecord extends WorkCard {
  readingStatus: ReadingStatus;
  createdAt: number;
  isCustom: true;
}

export interface CardUserState {
  cardId: string;
  favorited: boolean;
  note: string;
  revisitAt?: number;
  seenCount: number;
  lastSeenAt: number;
}

export interface LexiconUserState {
  entryId: string;
  favorited: boolean;
  familiar: boolean;
  lastReviewedAt?: number;
}

class AmawtaDB extends Dexie {
  cardStates!: Table<CardUserState, string>;
  lexiconStates!: Table<LexiconUserState, string>;
  customCards!: Table<CustomWorkRecord, string>;

  constructor() {
    super('amawta-db');
    this.version(1).stores({
      cardStates: 'cardId, favorited, revisitAt, lastSeenAt',
      lexiconStates: 'entryId, favorited, familiar, lastReviewedAt',
    });
    this.version(2).stores({
      cardStates: 'cardId, favorited, revisitAt, lastSeenAt',
      lexiconStates: 'entryId, favorited, familiar, lastReviewedAt',
      customCards: 'id, discipline, region, readingStatus, createdAt',
    });
  }
}

export const db = new AmawtaDB();

export async function getCardState(cardId: string): Promise<CardUserState> {
  const existing = await db.cardStates.get(cardId);
  if (existing) return existing;
  return {
    cardId,
    favorited: false,
    note: '',
    seenCount: 0,
    lastSeenAt: 0,
  };
}

export async function toggleCardFavorite(cardId: string): Promise<boolean> {
  const current = await getCardState(cardId);
  const next = !current.favorited;
  await db.cardStates.put({
    ...current,
    favorited: next,
    lastSeenAt: Date.now(),
  });
  return next;
}

export async function saveCardNote(cardId: string, note: string): Promise<void> {
  const current = await getCardState(cardId);
  await db.cardStates.put({
    ...current,
    note,
    lastSeenAt: Date.now(),
  });
}

export async function markCardRevisit(
  cardId: string,
  daysFromNow: number | null,
): Promise<void> {
  const current = await getCardState(cardId);
  const revisitAt =
    daysFromNow === null ? undefined : Date.now() + daysFromNow * 86_400_000;
  await db.cardStates.put({
    ...current,
    revisitAt,
    seenCount: current.seenCount + 1,
    lastSeenAt: Date.now(),
  });
}

export async function recordCardSeen(cardId: string): Promise<void> {
  const current = await getCardState(cardId);
  await db.cardStates.put({
    ...current,
    seenCount: current.seenCount + 1,
    lastSeenAt: Date.now(),
  });
}

export async function toggleLexiconFavorite(entryId: string): Promise<boolean> {
  const current = (await db.lexiconStates.get(entryId)) ?? {
    entryId,
    favorited: false,
    familiar: false,
  };
  const next = !current.favorited;
  await db.lexiconStates.put({
    ...current,
    favorited: next,
    lastReviewedAt: Date.now(),
  });
  return next;
}

export async function toggleLexiconFamiliar(entryId: string): Promise<boolean> {
  const current = (await db.lexiconStates.get(entryId)) ?? {
    entryId,
    favorited: false,
    familiar: false,
  };
  const next = !current.familiar;
  await db.lexiconStates.put({
    ...current,
    familiar: next,
    lastReviewedAt: Date.now(),
  });
  return next;
}

export async function addCustomCard(record: CustomWorkRecord): Promise<void> {
  await db.customCards.put(record);
}

export async function deleteCustomCard(id: string): Promise<void> {
  await db.customCards.delete(id);
}

export async function getAllCustomCards(): Promise<CustomWorkRecord[]> {
  return db.customCards.orderBy('createdAt').reverse().toArray();
}
