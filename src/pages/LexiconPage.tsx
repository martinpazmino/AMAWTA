import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowDown,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Eye,
  GitBranch,
  Search,
  Shuffle,
  Sparkles,
} from 'lucide-react';
import { LEXICON_ENTRIES } from '@/data/lexicon';
import { WORK_CARDS_BY_ID } from '@/data/cards';
import type { EtymologyOrigin, LexiconEntry } from '@/lib/schemas';
import {
  db,
  toggleLexiconFamiliar,
  toggleLexiconFavorite,
  type LexiconUserState,
} from '@/lib/db';
import { cn, ORIGIN_LABELS } from '@/lib/utils';

type CategoryFilter =
  | 'todas'
  | 'espanol_culto'
  | 'intraducible_de'
  | 'intraducible_en'
  | 'guardadas';

type ViewMode = 'explorar' | 'practica';

const CATEGORY_TABS: { id: CategoryFilter; label: string }[] = [
  { id: 'todas', label: 'Todas (30)' },
  { id: 'espanol_culto', label: 'Español culto' },
  { id: 'intraducible_de', label: 'Alemán intraducible' },
  { id: 'intraducible_en', label: 'Inglés intraducible' },
  { id: 'guardadas', label: 'Guardadas' },
];

const ORIGINS: ('todos' | EtymologyOrigin)[] = [
  'todos',
  'griego',
  'latin',
  'arabe',
  'quechua',
  'aleman',
  'ingles',
];

export function LexiconPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<ViewMode>('explorar');
  const [category, setCategory] = useState<CategoryFilter>('todas');
  const [origin, setOrigin] = useState<'todos' | EtymologyOrigin>('todos');
  const [query, setQuery] = useState('');
  const [states, setStates] = useState<Record<string, LexiconUserState>>({});
  const [selectedId, setSelectedId] = useState<string>(LEXICON_ENTRIES[0].id);

  // Gentle practice state
  const [practiceIdx, setPracticeIdx] = useState(0);
  const [practiceRevealed, setPracticeRevealed] = useState(false);

  useEffect(() => {
    db.lexiconStates.toArray().then((rows) => {
      setStates(Object.fromEntries(rows.map((r) => [r.entryId, r])));
    });
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return LEXICON_ENTRIES.filter((entry) => {
      if (category === 'guardadas' && !states[entry.id]?.favorited) {
        return false;
      }
      if (
        category !== 'todas' &&
        category !== 'guardadas' &&
        entry.category !== category
      ) {
        return false;
      }
      if (origin !== 'todos' && entry.origin !== origin) return false;
      if (q) {
        const hay =
          `${entry.word} ${entry.definition} ${entry.rootSummary} ${entry.cognates.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [category, origin, query, states]);

  const selectedEntry: LexiconEntry | undefined =
    filtered.find((e) => e.id === selectedId) ?? filtered[0];

  const practiceEntry =
    filtered.length > 0 ? filtered[practiceIdx % filtered.length] : undefined;

  const handleToggleFavorite = async (id: string) => {
    const next = await toggleLexiconFavorite(id);
    setStates((prev) => ({
      ...prev,
      [id]: {
        entryId: id,
        familiar: prev[id]?.familiar ?? false,
        favorited: next,
      },
    }));
  };

  const handleToggleFamiliar = async (id: string) => {
    const next = await toggleLexiconFamiliar(id);
    setStates((prev) => ({
      ...prev,
      [id]: {
        entryId: id,
        favorited: prev[id]?.favorited ?? false,
        familiar: next,
      },
    }));
  };

  const familiarCount = Object.values(states).filter((s) => s.familiar).length;

  return (
    <section className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-accent-terracotta">
            Laboratorio de la palabra
          </p>
          <h1 className="mt-1 font-display text-3xl font-semibold text-ink sm:text-4xl">
            Léxico y Etimologías
          </h1>
          <p className="mt-1 max-w-xl font-serif text-sm text-ink-muted sm:text-base">
            Afina tu vocabulario rastreando el viaje secreto de cada palabra desde sus raíces griegas, latinas, árabes, quechuas, alemanas e inglesas.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-full border border-border bg-surface p-1">
            <button
              type="button"
              onClick={() => setMode('explorar')}
              className={cn(
                'rounded-full px-3.5 py-1.5 font-sans text-xs font-medium transition-colors',
                mode === 'explorar'
                  ? 'bg-ink text-paper'
                  : 'text-ink-muted hover:text-ink',
              )}
            >
              Explorar fichas
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('practica');
                setPracticeRevealed(false);
              }}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-sans text-xs font-medium transition-colors',
                mode === 'practica'
                  ? 'bg-ink text-paper'
                  : 'text-ink-muted hover:text-ink',
              )}
            >
              <Sparkles className="h-3.5 w-3.5" />
              Repaso suave
            </button>
          </div>
        </div>
      </div>

      {/* Filters + Search */}
      <div className="space-y-3 rounded-2xl border border-border bg-surface p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {CATEGORY_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCategory(tab.id)}
                className={cn(
                  'rounded-full px-3 py-1 font-sans text-xs font-medium transition-colors',
                  category === tab.id
                    ? 'bg-accent-terracotta text-paper'
                    : 'bg-paper text-ink-muted hover:text-ink',
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <span className="font-sans text-xs text-ink-subtle">
            Incorporadas a tu léxico:{' '}
            <strong className="text-ink">{familiarCount}</strong> /{' '}
            {LEXICON_ENTRIES.length}
          </span>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-sans text-[11px] uppercase tracking-wider text-ink-subtle">
              Raíz:
            </span>
            {ORIGINS.map((o) => (
              <button
                key={o}
                type="button"
                onClick={() => setOrigin(o)}
                className={cn(
                  'rounded-full border px-2.5 py-0.5 font-sans text-[11px] transition-colors',
                  origin === o
                    ? 'border-accent-gold bg-accent-gold/15 text-accent-gold font-medium'
                    : 'border-border bg-paper/60 text-ink-muted hover:text-ink',
                )}
              >
                {o === 'todos' ? 'Todas' : ORIGIN_LABELS[o]}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-60">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-subtle" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar palabra o raíz..."
              className="w-full rounded-full border border-border bg-paper py-1.5 pl-8 pr-3 font-sans text-xs text-ink placeholder:text-ink-subtle focus:border-accent-terracotta/60 focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Content */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-border bg-surface p-10 text-center">
          <p className="font-display text-xl text-ink">
            No hay palabras con ese filtro todavía.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory('todas');
              setOrigin('todos');
              setQuery('');
            }}
            className="mt-3 rounded-full border border-border px-4 py-1.5 font-sans text-xs text-ink-muted hover:text-ink"
          >
            Mostrar todo el léxico
          </button>
        </div>
      ) : mode === 'explorar' ? (
        <div className="grid gap-6 lg:grid-cols-[290px_1fr]">
          {/* Word index list */}
          <div className="max-h-[640px] space-y-1.5 overflow-y-auto pr-1">
            {filtered.map((entry) => {
              const isSelected = selectedEntry?.id === entry.id;
              const st = states[entry.id];
              return (
                <button
                  key={entry.id}
                  type="button"
                  onClick={() => setSelectedId(entry.id)}
                  className={cn(
                    'flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition-all',
                    isSelected
                      ? 'border-accent-terracotta/50 bg-surface shadow-sm'
                      : 'border-transparent bg-surface/50 hover:border-border hover:bg-surface',
                  )}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-display text-lg font-semibold text-ink">
                        {entry.word}
                      </span>
                      {st?.familiar && (
                        <CheckCircle2 className="h-3.5 w-3.5 text-accent-sage" />
                      )}
                    </div>
                    <p className="font-sans text-[11px] text-ink-subtle">
                      {ORIGIN_LABELS[entry.origin]}
                    </p>
                  </div>
                  {st?.favorited && (
                    <Bookmark className="h-3.5 w-3.5 fill-accent-terracotta text-accent-terracotta" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Selected word rich etymology sheet */}
          {selectedEntry && (
            <article className="folio-frame rounded-2xl border border-border bg-surface p-6 shadow-folio dark:shadow-folio-dark sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border pb-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-accent-sage/15 px-2.5 py-0.5 font-sans text-[11px] font-medium text-accent-sage">
                      {ORIGIN_LABELS[selectedEntry.origin]}
                    </span>
                    <span className="font-sans text-xs italic text-ink-subtle">
                      {selectedEntry.partOfSpeech}
                    </span>
                    {selectedEntry.pronunciation && (
                      <span className="font-sans text-xs text-ink-subtle">
                        /{selectedEntry.pronunciation}/
                      </span>
                    )}
                  </div>
                  <h2 className="mt-2 font-display text-4xl font-semibold text-ink">
                    {selectedEntry.word}
                  </h2>
                  <p className="mt-1 font-sans text-xs font-medium text-accent-gold">
                    {selectedEntry.rootSummary}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleToggleFavorite(selectedEntry.id)}
                    className={cn(
                      'inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-sans text-xs font-medium transition-colors',
                      states[selectedEntry.id]?.favorited
                        ? 'border-accent-terracotta bg-accent-terracotta/12 text-accent-terracotta'
                        : 'border-border bg-paper text-ink-muted hover:text-ink',
                    )}
                  >
                    <Bookmark
                      className={cn(
                        'h-3.5 w-3.5',
                        states[selectedEntry.id]?.favorited && 'fill-current',
                      )}
                    />
                    Guardar
                  </button>
                  <button
                    type="button"
                    onClick={() => handleToggleFamiliar(selectedEntry.id)}
                    className={cn(
                      'inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-sans text-xs font-medium transition-colors',
                      states[selectedEntry.id]?.familiar
                        ? 'border-accent-sage bg-accent-sage/15 text-accent-sage'
                        : 'border-border bg-paper text-ink-muted hover:text-ink',
                    )}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {states[selectedEntry.id]?.familiar ? 'Ya es mía' : 'Dominar'}
                  </button>
                </div>
              </div>

              {/* Definition & Nuance */}
              <div className="mt-5 space-y-3">
                <p className="font-serif text-lg leading-relaxed text-ink">
                  {selectedEntry.definition}
                </p>
                <p className="font-serif text-sm leading-relaxed text-ink-muted">
                  {selectedEntry.nuance}
                </p>
              </div>

              {/* Visual Etymology Tree */}
              <div className="mt-6 rounded-xl border border-border bg-paper/70 p-4 sm:p-5">
                <div className="mb-3 flex items-center gap-2">
                  <GitBranch className="h-4 w-4 text-accent-terracotta" />
                  <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.15em] text-ink-muted">
                    Árbol etimológico
                  </h3>
                </div>
                <div className="space-y-2">
                  {selectedEntry.etymologyTree.map((step, i) => (
                    <div key={i}>
                      <div className="flex flex-col gap-1 rounded-lg border border-border/80 bg-surface px-3.5 py-2.5 sm:flex-row sm:items-baseline sm:justify-between">
                        <div>
                          <span className="font-sans text-[10px] font-semibold uppercase tracking-wider text-accent-gold">
                            {step.stage}
                          </span>
                          <p className="font-display text-lg font-semibold text-ink">
                            {step.form}
                          </p>
                        </div>
                        <p className="font-serif text-sm italic text-ink-muted">
                          «{step.meaning}»
                        </p>
                      </div>
                      {i < selectedEntry.etymologyTree.length - 1 && (
                        <div className="flex justify-center py-0.5 text-ink-subtle">
                          <ArrowDown className="h-3.5 w-3.5" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Cognates family */}
              <div className="mt-5">
                <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.15em] text-ink-subtle">
                  Familia de palabras (cognados)
                </h3>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {selectedEntry.cognates.map((c) => (
                    <span
                      key={c}
                      className="rounded-full border border-border bg-paper px-3 py-1 font-sans text-xs text-ink-muted"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              {/* Literary Example */}
              <div className="mt-6 border-l-2 border-accent-terracotta/60 pl-4">
                <p className="font-serif text-base italic leading-relaxed text-ink">
                  «{selectedEntry.literaryExample.sentence}»
                </p>
                <p className="mt-1 font-sans text-xs text-ink-subtle">
                  — {selectedEntry.literaryExample.source}
                </p>
              </div>

              {/* Link to related literary/philosophy card */}
              {selectedEntry.relatedCardId &&
                WORK_CARDS_BY_ID[selectedEntry.relatedCardId] && (
                  <div className="mt-6 border-t border-border pt-4">
                    <button
                      type="button"
                      onClick={() =>
                        navigate(`/?card=${selectedEntry.relatedCardId}`)
                      }
                      className="group inline-flex items-center gap-2 font-sans text-xs font-medium text-accent-terracotta hover:underline"
                    >
                      <span>
                        Ver en contexto con{' '}
                        <strong>
                          {WORK_CARDS_BY_ID[selectedEntry.relatedCardId].author}
                        </strong>{' '}
                        (
                        {WORK_CARDS_BY_ID[selectedEntry.relatedCardId].title})
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </div>
                )}
            </article>
          )}
        </div>
      ) : (
        /* Gentle contemplative review mode */
        practiceEntry && (
          <div className="mx-auto max-w-2xl space-y-4">
            <article className="folio-frame rounded-2xl border border-border bg-surface p-8 text-center shadow-folio dark:shadow-folio-dark sm:p-10">
              <span className="rounded-full bg-accent-sage/15 px-3 py-0.5 font-sans text-[11px] font-medium text-accent-sage">
                {ORIGIN_LABELS[practiceEntry.origin]} · {practiceEntry.rootSummary}
              </span>
              <p className="mt-5 font-serif text-xl leading-relaxed text-ink sm:text-2xl">
                {practiceEntry.definition}
              </p>

              {!practiceRevealed ? (
                <button
                  type="button"
                  onClick={() => setPracticeRevealed(true)}
                  className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-2.5 font-sans text-xs font-medium text-paper transition-colors hover:bg-accent-terracotta"
                >
                  <Eye className="h-3.5 w-3.5" />
                  Revelar palabra y etimología
                </button>
              ) : (
                <div className="mt-6 space-y-4 border-t border-border pt-6 text-left">
                  <div className="text-center">
                    <h2 className="font-display text-4xl font-semibold text-accent-terracotta">
                      {practiceEntry.word}
                    </h2>
                    {practiceEntry.pronunciation && (
                      <p className="mt-0.5 font-sans text-xs text-ink-subtle">
                        /{practiceEntry.pronunciation}/
                      </p>
                    )}
                  </div>
                  <p className="font-serif text-sm leading-relaxed text-ink-muted">
                    {practiceEntry.nuance}
                  </p>
                  <p className="border-l-2 border-accent-gold/60 pl-3 font-serif text-sm italic text-ink">
                    «{practiceEntry.literaryExample.sentence}»
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => handleToggleFamiliar(practiceEntry.id)}
                      className={cn(
                        'inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 font-sans text-xs font-medium transition-colors',
                        states[practiceEntry.id]?.familiar
                          ? 'border-accent-sage bg-accent-sage/15 text-accent-sage'
                          : 'border-border bg-paper text-ink-muted hover:text-ink',
                      )}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {states[practiceEntry.id]?.familiar
                        ? 'Ya es mía ✓'
                        : 'Marcar como mía'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setPracticeIdx((i) => (i + 1) % filtered.length);
                        setPracticeRevealed(false);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-1.5 font-sans text-xs font-medium text-paper hover:bg-accent-terracotta"
                    >
                      Siguiente palabra
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </article>

            <div className="flex justify-center">
              <button
                type="button"
                onClick={() => {
                  setPracticeIdx(Math.floor(Math.random() * filtered.length));
                  setPracticeRevealed(false);
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-4 py-1.5 font-sans text-xs text-ink-muted hover:text-ink"
              >
                <Shuffle className="h-3.5 w-3.5 text-accent-gold" />
                Otra palabra al azar
              </button>
            </div>
          </div>
        )
      )}
    </section>
  );
}
