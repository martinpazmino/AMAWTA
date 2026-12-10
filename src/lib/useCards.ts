import { useEffect, useMemo } from 'react';
import { create } from 'zustand';
import { WORK_CARDS } from '@/data/cards';
import {
  addCustomCard,
  deleteCustomCard,
  getAllCustomCards,
  type CustomWorkRecord,
} from './db';
import type { WorkCard } from './schemas';

interface CustomCardsStore {
  customCards: CustomWorkRecord[];
  loaded: boolean;
  load: () => Promise<void>;
  save: (record: CustomWorkRecord) => Promise<void>;
  remove: (id: string) => Promise<void>;
}

export const useCustomCardsStore = create<CustomCardsStore>((set, get) => ({
  customCards: [],
  loaded: false,
  load: async () => {
    if (get().loaded) return;
    const rows = await getAllCustomCards();
    set({ customCards: rows, loaded: true });
  },
  save: async (record) => {
    await addCustomCard(record);
    const rows = await getAllCustomCards();
    set({ customCards: rows, loaded: true });
  },
  remove: async (id) => {
    await deleteCustomCard(id);
    const rows = await getAllCustomCards();
    set({ customCards: rows, loaded: true });
  },
}));

export function useAllWorkCards() {
  const { customCards, loaded, load, save, remove } = useCustomCardsStore();

  useEffect(() => {
    if (!loaded) {
      void load();
    }
  }, [loaded, load]);

  const allCards: WorkCard[] = useMemo(
    () => [...customCards, ...WORK_CARDS],
    [customCards],
  );

  const cardsById: Record<string, WorkCard> = useMemo(
    () => Object.fromEntries(allCards.map((c) => [c.id, c])),
    [allCards],
  );

  const customById: Record<string, CustomWorkRecord> = useMemo(
    () => Object.fromEntries(customCards.map((c) => [c.id, c])),
    [customCards],
  );

  return {
    allCards,
    customCards,
    cardsById,
    customById,
    saveCustomCard: save,
    removeCustomCard: remove,
  };
}
