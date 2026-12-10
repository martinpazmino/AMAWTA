import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Shuffle } from 'lucide-react';
import { WORK_CARDS, WORK_CARDS_BY_ID } from '@/data/cards';
import type { Discipline } from '@/lib/schemas';
import { WorkFlipCard } from '@/components/WorkFlipCard';
import { cn } from '@/lib/utils';

type FilterMode = 'todas' | Discipline | 'ecuador';

const FILTERS: { id: FilterMode; label: string }[] = [
  { id: 'todas', label: 'Todas' },
  { id: 'filosofia', label: 'Filosofía' },
  { id: 'poesia', label: 'Poesía' },
  { id: 'literatura', label: 'Literatura' },
  { id: 'arte', label: 'Arte visual' },
  { id: 'ecuador', label: 'Ecuador' },
];

/** Deterministic "card of the day" index based on calendar date */
function getDailyStartIndex(length: number): number {
  const now = new Date();
  const seed =
    now.getFullYear() * 1000 + now.getMonth() * 40 + now.getDate();
  return seed % length;
}

export function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filter, setFilter] = useState<FilterMode>('todas');

  const filteredCards = useMemo(() => {
    if (filter === 'todas') return WORK_CARDS;
    if (filter === 'ecuador') {
      return WORK_CARDS.filter((c) => c.region === 'ecuador');
    }
    return WORK_CARDS.filter((c) => c.discipline === filter);
  }, [filter]);

  const requestedCardId = searchParams.get('card');
  const [currentIndex, setCurrentIndex] = useState<number>(() => {
    if (requestedCardId && WORK_CARDS_BY_ID[requestedCardId]) {
      const idx = WORK_CARDS.findIndex((c) => c.id === requestedCardId);
      if (idx >= 0) return idx;
    }
    return getDailyStartIndex(WORK_CARDS.length);
  });

  // Sync when URL ?card=... changes (from Constellation, Lexicon, or Library)
  useEffect(() => {
    if (!requestedCardId || !WORK_CARDS_BY_ID[requestedCardId]) return;
    setFilter('todas');
    const idx = WORK_CARDS.findIndex((c) => c.id === requestedCardId);
    if (idx >= 0) setCurrentIndex(idx);
  }, [requestedCardId]);

  const safeIndex =
    filteredCards.length > 0 ? currentIndex % filteredCards.length : 0;
  const activeCard = filteredCards[safeIndex] ?? WORK_CARDS[0];

  const handleSelectCardById = (cardId: string) => {
    setFilter('todas');
    const idx = WORK_CARDS.findIndex((c) => c.id === cardId);
    if (idx >= 0) {
      setCurrentIndex(idx);
      setSearchParams({ card: cardId }, { replace: true });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrev = () => {
    const next =
      (safeIndex - 1 + filteredCards.length) % filteredCards.length;
    setCurrentIndex(next);
    setSearchParams({}, { replace: true });
  };

  const handleNext = () => {
    const next = (safeIndex + 1) % filteredCards.length;
    setCurrentIndex(next);
    setSearchParams({}, { replace: true });
  };

  const handleRandom = () => {
    if (filteredCards.length <= 1) return;
    let next = safeIndex;
    while (next === safeIndex) {
      next = Math.floor(Math.random() * filteredCards.length);
    }
    setCurrentIndex(next);
    setSearchParams({}, { replace: true });
  };

  // Left / Right arrow keys to browse cards smoothly
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'TEXTAREA' || target.tagName === 'INPUT')
      ) {
        return;
      }
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <section className="space-y-6">
      {/* Subtle realm filter strip */}
      <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {FILTERS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setFilter(item.id);
                setCurrentIndex(0);
                setSearchParams({}, { replace: true });
              }}
              className={cn(
                'rounded-full px-3 py-1 font-sans text-xs font-medium transition-all',
                filter === item.id
                  ? 'bg-accent-terracotta text-paper shadow-sm'
                  : 'border border-border bg-surface text-ink-muted hover:text-ink',
              )}
            >
              {item.label}
            </button>
          ))}
        </div>

        <span className="font-sans text-xs tabular-nums text-ink-subtle">
          {safeIndex + 1} / {filteredCards.length}
        </span>
      </div>

      {/* Centerpiece contemplative flip card */}
      <WorkFlipCard card={activeCard} onSelectCard={handleSelectCardById} />

      {/* Prev / Random / Next navigation bar */}
      <div className="mx-auto flex max-w-3xl items-center justify-between pt-2">
        <button
          type="button"
          onClick={handlePrev}
          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-4 py-2 font-sans text-xs font-medium text-ink-muted transition-colors hover:border-ink/30 hover:text-ink"
        >
          <ChevronLeft className="h-4 w-4" />
          Anterior
        </button>

        <button
          type="button"
          onClick={handleRandom}
          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-4 py-2 font-sans text-xs font-medium text-ink-muted transition-colors hover:border-accent-gold/60 hover:text-ink"
        >
          <Shuffle className="h-3.5 w-3.5 text-accent-gold" />
          Azar contemplativo
        </button>

        <button
          type="button"
          onClick={handleNext}
          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-4 py-2 font-sans text-xs font-medium text-ink-muted transition-colors hover:border-ink/30 hover:text-ink"
        >
          Siguiente
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
