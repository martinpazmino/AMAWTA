import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight, Bookmark, PenLine, Search, Trash2 } from 'lucide-react';
import type { CardRegion, Discipline } from '@/lib/schemas';
import { db, type CardUserState, type ReadingStatus } from '@/lib/db';
import { useAllWorkCards } from '@/lib/useCards';
import { cn, DISCIPLINE_META, REGION_LABELS } from '@/lib/utils';

const STATUS_LABELS: Record<ReadingStatus | 'nota_personal', string> = {
  leyendo: 'Leyendo',
  leido: 'Leído',
  por_leer: 'Por leer',
  nota_personal: 'Mis notas',
};

export function LibraryPage() {
  const navigate = useNavigate();
  const { allCards, customCards, customById, removeCustomCard } = useAllWorkCards();
  const [tab, setTab] = useState<'todas' | 'florilegio' | 'mis_lecturas'>('todas');
  const [discipline, setDiscipline] = useState<'todas' | Discipline>('todas');
  const [region, setRegion] = useState<'todas' | CardRegion>('todas');
  const [query, setQuery] = useState('');
  const [states, setStates] = useState<Record<string, CardUserState>>({});

  useEffect(() => {
    db.cardStates.toArray().then((rows) => {
      setStates(Object.fromEntries(rows.map((r) => [r.cardId, r])));
    });
  }, []);

  const florilegioCount = Object.values(states).filter(
    (s) => s.favorited || s.note.trim().length > 0,
  ).length;

  const personalCards = useMemo(() => {
    const customIds = new Set(customCards.map((c) => c.id));
    return allCards.filter(
      (c) => customIds.has(c.id) || Boolean(c.readingBadge),
    );
  }, [allCards, customCards]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const source = tab === 'mis_lecturas' ? personalCards : allCards;
    return source.filter((card) => {
      if (tab === 'florilegio') {
        const st = states[card.id];
        if (!st || (!st.favorited && !st.note.trim())) return false;
      }
      if (discipline !== 'todas' && card.discipline !== discipline) return false;
      if (region !== 'todas' && card.region !== region) return false;
      if (q) {
        const hay =
          `${card.author} ${card.title} ${card.quote} ${card.movement} ${card.tags.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [tab, discipline, region, query, states, allCards, personalCards]);

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-accent-terracotta">
            Archivo y cuaderno personal
          </p>
          <h1 className="mt-1 font-display text-3xl font-semibold text-ink sm:text-4xl">
            Biblioteca y Florilegio
          </h1>
          <p className="mt-1 font-serif text-sm text-ink-muted">
            Explora todas las obras curadas o vuelve a tus citas guardadas y notas al margen.
          </p>
        </div>

        <div className="inline-flex rounded-full border border-border bg-surface p-1">
          <button
            type="button"
            onClick={() => setTab('todas')}
            className={cn(
              'rounded-full px-3.5 py-1.5 font-sans text-xs font-medium transition-colors',
              tab === 'todas'
                ? 'bg-ink text-paper'
                : 'text-ink-muted hover:text-ink',
            )}
          >
            Biblioteca ({allCards.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('mis_lecturas')}
            className={cn(
              'rounded-full px-3.5 py-1.5 font-sans text-xs font-medium transition-colors',
              tab === 'mis_lecturas'
                ? 'bg-ink text-paper'
                : 'text-ink-muted hover:text-ink',
            )}
          >
            Mis lecturas ({personalCards.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('florilegio')}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-sans text-xs font-medium transition-colors',
              tab === 'florilegio'
                ? 'bg-ink text-paper'
                : 'text-ink-muted hover:text-ink',
            )}
          >
            <Bookmark className="h-3.5 w-3.5" />
            Mi Florilegio ({florilegioCount})
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="space-y-3 rounded-2xl border border-border bg-surface p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {(['todas', 'filosofia', 'poesia', 'literatura', 'arte'] as const).map(
              (d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDiscipline(d)}
                  className={cn(
                    'rounded-full px-3 py-1 font-sans text-xs font-medium transition-colors',
                    discipline === d
                      ? 'bg-accent-terracotta text-paper'
                      : 'bg-paper text-ink-muted hover:text-ink',
                  )}
                >
                  {d === 'todas' ? 'Todas' : DISCIPLINE_META[d].label}
                </button>
              ),
            )}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-subtle" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar autor, obra o tema..."
              className="w-full rounded-full border border-border bg-paper py-1.5 pl-8 pr-3 font-sans text-xs text-ink placeholder:text-ink-subtle focus:border-accent-terracotta/60 focus:outline-none"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="font-sans text-[11px] uppercase tracking-wider text-ink-subtle">
            Región:
          </span>
          {(
            [
              'todas',
              'ecuador',
              'latinoamerica',
              'espana',
              'alemania',
              'anglosajon',
              'universal',
            ] as const
          ).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRegion(r)}
              className={cn(
                'rounded-full border px-2.5 py-0.5 font-sans text-[11px] transition-colors',
                region === r
                  ? 'border-accent-gold bg-accent-gold/15 text-accent-gold font-medium'
                  : 'border-border bg-paper/60 text-ink-muted hover:text-ink',
              )}
            >
              {r === 'todas' ? 'Todas' : REGION_LABELS[r]}
            </button>
          ))}
        </div>
      </div>

      {/* Cards Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-border bg-surface p-12 text-center">
          <p className="font-display text-2xl text-ink">
            {tab === 'florilegio'
              ? 'Tu Florilegio aún está esperando su primera cita.'
              : 'No se encontraron obras con esos filtros.'}
          </p>
          <p className="mt-1 font-serif text-sm text-ink-muted">
            {tab === 'florilegio'
              ? 'Guarda cualquier tarjeta o escribe una nota al margen desde la pantalla de Lectura.'
              : 'Prueba combinando otra disciplina o región.'}
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((card) => {
            const meta = DISCIPLINE_META[card.discipline];
            const st = states[card.id];
            const customMeta = customById[card.id];
            const badgeKey = customMeta?.readingStatus ?? card.readingBadge;
            return (
              <div
                key={card.id}
                role="button"
                tabIndex={0}
                onClick={() => navigate(`/?card=${card.id}`)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    navigate(`/?card=${card.id}`);
                  }
                }}
                className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-border bg-surface p-5 text-left transition-all hover:-translate-y-0.5 hover:border-accent-terracotta/50 hover:shadow-folio dark:hover:shadow-folio-dark"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={cn(
                          'rounded-full border px-2 py-0.5 font-sans text-[10px] font-medium uppercase tracking-wider',
                          meta.colorClass,
                        )}
                      >
                        {meta.label}
                      </span>
                      {badgeKey && (
                        <span className="rounded-full bg-accent-gold/15 px-2 py-0.5 font-sans text-[10px] font-medium text-accent-gold">
                          {STATUS_LABELS[badgeKey]}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-1.5 text-ink-subtle">
                      {customMeta && (
                        <button
                          type="button"
                          aria-label="Eliminar lectura personal"
                          onClick={(e) => {
                            e.stopPropagation();
                            void removeCustomCard(card.id);
                          }}
                          className="rounded-full p-1 text-ink-subtle hover:bg-elevated hover:text-accent-terracotta"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                      {st?.note && <PenLine className="h-3.5 w-3.5 text-accent-gold" />}
                      {st?.favorited && (
                        <Bookmark className="h-3.5 w-3.5 fill-accent-terracotta text-accent-terracotta" />
                      )}
                      <span className="font-sans text-[10px]">
                        {REGION_LABELS[card.region]}
                      </span>
                    </div>
                  </div>

                  <p className="mt-3 font-display text-lg italic leading-snug text-ink line-clamp-3">
                    «{card.quote}»
                  </p>

                  {st?.note && (
                    <p className="mt-2.5 rounded-lg bg-paper px-2.5 py-1.5 font-serif text-xs text-ink-muted line-clamp-2">
                      Nota: {st.note}
                    </p>
                  )}
                </div>

                <div className="mt-4 flex items-end justify-between border-t border-border/70 pt-3">
                  <div>
                    <p className="font-display text-base font-semibold text-ink group-hover:text-accent-terracotta">
                      {card.author}
                    </p>
                    <p className="font-serif text-xs italic text-ink-muted">
                      {card.title}
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-subtle transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-terracotta" />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
