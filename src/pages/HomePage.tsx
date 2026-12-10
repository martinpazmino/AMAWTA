import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Shuffle } from 'lucide-react';
import { useAllWorkCards } from '@/lib/useCards';
import type { Discipline } from '@/lib/schemas';
import { WorkFlipCard } from '@/components/WorkFlipCard';
import { cn } from '@/lib/utils';

type FilterMode = 'todas' | Discipline | 'ecuador' | 'mis_lecturas';

const FILTERS: { id: FilterMode; label: string }[] = [
  { id: 'todas', label: 'Todas' },
  { id: 'filosofia', label: 'Filosofía' },
  { id: 'poesia', label: 'Poesía' },
  { id: 'literatura', label: 'Literatura' },
  { id: 'arte', label: 'Arte visual' },
  { id: 'ecuador', label: 'Ecuador' },
  { id: 'mis_lecturas', label: 'Mis lecturas' },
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
  const { allCards, customCards, cardsById } = useAllWorkCards();

  const filteredCards = useMemo(() => {
    if (filter === 'todas') return allCards;
    if (filter === 'mis_lecturas') {
      const customIds = new Set(customCards.map((c) => c.id));
      return allCards.filter(
        (c) => customIds.has(c.id) || Boolean(c.readingBadge),
      );
    }
    if (filter === 'ecuador') {
      return allCards.filter((c) => c.region === 'ecuador');
    }
    return allCards.filter((c) => c.discipline === filter);
  }, [filter, allCards, customCards]);

  const requestedCardId = searchParams.get('card');
  const [currentIndex, setCurrentIndex] = useState<number>(() => {
    if (requestedCardId && cardsById[requestedCardId]) {
      const idx = allCards.findIndex((c) => c.id === requestedCardId);
      if (idx >= 0) return idx;
    }
    return getDailyStartIndex(allCards.length);
  });

  // Sync when URL ?card=... changes (from Constellation, Lexicon, or Library)
  useEffect(() => {
    if (!requestedCardId || !cardsById[requestedCardId]) return;
    setFilter('todas');
    const idx = allCards.findIndex((c) => c.id === requestedCardId);
    if (idx >= 0) setCurrentIndex(idx);
  }, [requestedCardId, allCards, cardsById]);

  const safeIndex =
    filteredCards.length > 0 ? currentIndex % filteredCards.length : 0;
  const activeCard = filteredCards[safeIndex] ?? allCards[0];

  const handleSelectCardById = (cardId: string) => {
    setFilter('todas');
    const idx = allCards.findIndex((c) => c.id === cardId);
    if (idx >= 0) {
      setCurrentIndex(idx);
      setSearchParams({ card: cardId }, { replace: true });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrev = () => {
    if (filteredCards.length === 0) return;
    const next =
      (safeIndex - 1 + filteredCards.length) % filteredCards.length;
    setCurrentIndex(next);
    setSearchParams({}, { replace: true });
  };

  const handleNext = () => {
    if (filteredCards.length === 0) return;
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
          {filteredCards.length > 0 ? `${safeIndex + 1} / ${filteredCards.length}` : '0 / 0'}
        </span>
      </div>

      {/* Centerpiece contemplative flip card */}
      {filteredCards.length === 0 ? (
        <div className="mx-auto max-w-3xl rounded-2xl border border-border bg-surface p-10 text-center">
          <p className="font-display text-2xl text-ink">
            Todavía no has añadido tus propias lecturas.
          </p>
          <p className="mt-1 font-serif text-sm text-ink-muted">
            Usa el botón <strong>+ Añadir obra</strong> arriba para registrar un libro, poema o pintura y generar su contexto.
          </p>
        </div>
      ) : (
        <WorkFlipCard card={activeCard} onSelectCard={handleSelectCardById} />
      )}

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
