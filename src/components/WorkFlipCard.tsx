import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Bookmark,
  BookOpenText,
  Clock,
  Landmark,
  Languages,
  Network,
  PenLine,
  RotateCw,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { WorkCard } from '@/lib/schemas';
import { useAllWorkCards } from '@/lib/useCards';
import {
  getCardState,
  markCardRevisit,
  recordCardSeen,
  saveCardNote,
  toggleCardFavorite,
  type CardUserState,
} from '@/lib/db';
import { speakText, stopSpeaking } from '@/lib/speech';
import {
  cn,
  DISCIPLINE_META,
  LANGUAGE_LABELS,
  REGION_LABELS,
  RELATION_LABELS,
} from '@/lib/utils';
import { ArtworkFrame } from './ArtworkFrame';

type BackTab = 'explicacion' | 'figuras' | 'autor' | 'intertextualidad';
type BilingualMode = 'bilingue' | 'original' | 'espanol';

interface WorkFlipCardProps {
  card: WorkCard;
  onSelectCard: (cardId: string) => void;
}

export function WorkFlipCard({ card, onSelectCard }: WorkFlipCardProps) {
  const { cardsById } = useAllWorkCards();
  const [flipped, setFlipped] = useState(false);
  const [activeTab, setActiveTab] = useState<BackTab>('explicacion');
  const [bilingualMode, setBilingualMode] = useState<BilingualMode>('bilingue');
  const [userState, setUserState] = useState<CardUserState | null>(null);
  const [noteOpen, setNoteOpen] = useState(false);
  const [noteDraft, setNoteDraft] = useState('');
  const [noteSavedToast, setNoteSavedToast] = useState(false);
  const [revisitToast, setRevisitToast] = useState(false);
  const [speaking, setSpeaking] = useState(false);

  const hasTranslation = Boolean(card.translationEs);
  const disciplineMeta = DISCIPLINE_META[card.discipline];

  useEffect(() => {
    setFlipped(false);
    setActiveTab('explicacion');
    setBilingualMode('bilingue');
    setNoteOpen(false);
    setRevisitToast(false);
    stopSpeaking();
    setSpeaking(false);

    let active = true;
    getCardState(card.id).then((st) => {
      if (!active) return;
      setUserState(st);
      setNoteDraft(st.note);
    });
    recordCardSeen(card.id);

    return () => {
      active = false;
      stopSpeaking();
    };
  }, [card.id]);

  // Keyboard shortcut: Space to flip when not typing in textarea
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'TEXTAREA' || target.tagName === 'INPUT')
      ) {
        return;
      }
      if (e.code === 'Space') {
        e.preventDefault();
        setFlipped((f) => !f);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleToggleFavorite = async () => {
    const next = await toggleCardFavorite(card.id);
    setUserState((prev) => (prev ? { ...prev, favorited: next } : prev));
  };

  const handleSaveNote = async () => {
    await saveCardNote(card.id, noteDraft.trim());
    setUserState((prev) => (prev ? { ...prev, note: noteDraft.trim() } : prev));
    setNoteSavedToast(true);
    window.setTimeout(() => setNoteSavedToast(false), 1800);
  };

  const handleRevisit = async () => {
    await markCardRevisit(card.id, 3);
    setRevisitToast(true);
    window.setTimeout(() => setRevisitToast(false), 2200);
  };

  const handleSpeak = () => {
    if (speaking) {
      stopSpeaking();
      setSpeaking(false);
      return;
    }
    const textToRead =
      hasTranslation && bilingualMode === 'espanol'
        ? card.translationEs!
        : card.quote;
    const langToRead =
      hasTranslation && bilingualMode === 'espanol' ? 'es' : card.language;
    const ok = speakText(textToRead, langToRead, () => setSpeaking(false));
    if (ok) setSpeaking(true);
  };

  const backTabs: { id: BackTab; label: string; icon: typeof BookOpenText; count?: number }[] = [
    { id: 'explicacion', label: 'Explicación', icon: BookOpenText },
    {
      id: 'figuras',
      label: card.discipline === 'arte' ? 'Recursos visuales' : 'Figuras literarias',
      icon: Sparkles,
      count: card.devices.length,
    },
    { id: 'autor', label: 'Autor y contexto', icon: Landmark },
    {
      id: 'intertextualidad',
      label: 'Intertextualidad',
      icon: Network,
      count: card.intertextuality.length,
    },
  ];

  return (
    <div className="mx-auto w-full max-w-3xl">
      {/* Main folio card with smooth editorial flip */}
      <AnimatePresence mode="wait" initial={false}>
        {!flipped ? (
          <motion.article
            key={`front-${card.id}`}
            initial={{ opacity: 0, rotateY: -10, scale: 0.985 }}
            animate={{ opacity: 1, rotateY: 0, scale: 1 }}
            exit={{ opacity: 0, rotateY: 10, scale: 0.985 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="folio-frame rounded-2xl border border-border bg-surface p-6 shadow-folio dark:shadow-folio-dark sm:p-10 md:p-12"
          >
            {/* Top metadata bar */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={cn(
                    'rounded-full border px-2.5 py-0.5 font-sans text-[11px] font-medium uppercase tracking-wider',
                    disciplineMeta.colorClass,
                  )}
                >
                  {disciplineMeta.label}
                </span>
                <span className="font-sans text-xs text-ink-muted">
                  {REGION_LABELS[card.region]}
                </span>
                {card.readingBadge && (
                  <span className="rounded-full bg-accent-gold/15 px-2.5 py-0.5 font-sans text-[11px] font-medium text-accent-gold">
                    {card.readingBadge === 'leyendo'
                      ? 'Leyendo ahora'
                      : card.readingBadge === 'leido'
                        ? 'Leído'
                        : 'De mis notas'}
                  </span>
                )}
                {card.language !== 'es' && (
                  <span className="rounded-full bg-elevated px-2.5 py-0.5 font-sans text-[11px] text-ink-muted">
                    {card.originalLanguageLabel ?? LANGUAGE_LABELS[card.language]}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-1.5">
                {hasTranslation && (
                  <button
                    type="button"
                    onClick={() =>
                      setBilingualMode((m) =>
                        m === 'bilingue'
                          ? 'original'
                          : m === 'original'
                            ? 'espanol'
                            : 'bilingue',
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-full border border-border bg-paper/70 px-2.5 py-1 font-sans text-[11px] font-medium text-ink-muted transition-colors hover:border-accent-gold/50 hover:text-ink"
                    title="Cambiar vista original / traducción"
                  >
                    <Languages className="h-3.5 w-3.5 text-accent-gold" />
                    {bilingualMode === 'bilingue'
                      ? 'Original + ES'
                      : bilingualMode === 'original'
                        ? 'Solo original'
                        : 'Solo español'}
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleSpeak}
                  aria-label={speaking ? 'Detener lectura en voz alta' : 'Escuchar cita'}
                  className={cn(
                    'flex h-8 w-8 items-center justify-center rounded-full border border-border transition-colors',
                    speaking
                      ? 'border-accent-terracotta bg-accent-terracotta/10 text-accent-terracotta'
                      : 'bg-paper/70 text-ink-muted hover:text-ink',
                  )}
                  title="Escuchar en voz alta"
                >
                  {speaking ? (
                    <VolumeX className="h-3.5 w-3.5" />
                  ) : (
                    <Volume2 className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            </div>

            {/* Artwork visual if 'arte' */}
            {card.discipline === 'arte' && <ArtworkFrame card={card} />}

            {/* Main quote / poem */}
            <div className="my-4 sm:my-6">
              {(!hasTranslation || bilingualMode !== 'espanol') && (
                <blockquote
                  className={cn(
                    'whitespace-pre-line font-display text-ink leading-[1.32]',
                    card.discipline === 'arte'
                      ? 'text-xl italic sm:text-2xl'
                      : card.quote.length > 220
                        ? 'text-2xl sm:text-[1.75rem]'
                        : 'text-[1.7rem] sm:text-[2.15rem]',
                  )}
                >
                  <span className="mr-1 font-display text-3xl text-accent-terracotta/50 select-none">
                    «
                  </span>
                  {card.quote}
                  <span className="ml-1 font-display text-3xl text-accent-terracotta/50 select-none">
                    »
                  </span>
                </blockquote>
              )}

              {hasTranslation && bilingualMode !== 'original' && (
                <p
                  className={cn(
                    'whitespace-pre-line font-serif text-ink-muted leading-relaxed',
                    bilingualMode === 'bilingue'
                      ? 'mt-4 border-l-2 border-accent-gold/40 pl-4 text-base italic sm:text-lg'
                      : 'font-display text-2xl sm:text-[1.95rem] text-ink leading-[1.35]',
                  )}
                >
                  {card.translationEs}
                </p>
              )}
            </div>

            {/* Ornament & Attribution */}
            <div className="ornament-rule my-6 text-accent-gold/70">
              <span className="font-display text-sm">✦</span>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h1 className="font-display text-xl font-semibold text-ink sm:text-2xl">
                  {card.author}
                </h1>
                <p className="mt-0.5 font-serif text-sm italic text-ink-muted">
                  {card.title}{' '}
                  <span className="not-italic text-ink-subtle">({card.year})</span>
                </p>
                <p className="mt-1 font-sans text-[11px] uppercase tracking-wider text-ink-subtle">
                  {card.movement}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setFlipped(true)}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-2.5 font-sans text-xs font-medium tracking-wide text-paper transition-all hover:bg-accent-terracotta"
              >
                <RotateCw className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-90" />
                Voltear y descubrir
              </button>
            </div>
          </motion.article>
        ) : (
          <motion.article
            key={`back-${card.id}`}
            initial={{ opacity: 0, rotateY: 10, scale: 0.985 }}
            animate={{ opacity: 1, rotateY: 0, scale: 1 }}
            exit={{ opacity: 0, rotateY: -10, scale: 0.985 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="folio-frame rounded-2xl border border-border bg-surface p-6 shadow-folio dark:shadow-folio-dark sm:p-9"
          >
            {/* Back header */}
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border pb-4">
              <div>
                <p className="font-sans text-[11px] uppercase tracking-[0.16em] text-accent-terracotta">
                  Reverso · {disciplineMeta.label}
                </p>
                <h2 className="mt-0.5 font-display text-2xl font-semibold text-ink">
                  {card.title}
                </h2>
                <p className="font-serif text-sm text-ink-muted">
                  {card.author} ({card.authorLifespan}) · {card.year}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setFlipped(false)}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-paper/70 px-3.5 py-1.5 font-sans text-xs font-medium text-ink-muted transition-colors hover:border-accent-terracotta/50 hover:text-ink"
              >
                <RotateCw className="h-3.5 w-3.5" />
                Ver frente
              </button>
            </div>

            {/* Layered tabs */}
            <div
              role="tablist"
              aria-label="Capas de lectura"
              className="mt-4 flex flex-wrap gap-1.5 border-b border-border/70 pb-4"
            >
              {backTabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    aria-selected={isActive}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      'inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-sans text-xs font-medium transition-all',
                      isActive
                        ? 'bg-ink text-paper'
                        : 'bg-elevated/70 text-ink-muted hover:bg-elevated hover:text-ink',
                    )}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{tab.label}</span>
                    {typeof tab.count === 'number' && tab.count > 0 && (
                      <span
                        className={cn(
                          'ml-0.5 rounded-full px-1.5 py-0.2 text-[10px]',
                          isActive
                            ? 'bg-paper/20 text-paper'
                            : 'bg-paper text-ink-subtle',
                        )}
                      >
                        {tab.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Tab panels */}
            <div className="mt-5 min-h-[220px]">
              {activeTab === 'explicacion' && (
                <div className="space-y-4">
                  <p className="font-serif text-[1.05rem] leading-[1.8] text-ink">
                    {card.explanation}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {card.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-border bg-paper/70 px-2.5 py-0.5 font-sans text-[11px] text-ink-muted"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'figuras' && (
                <div className="space-y-3.5">
                  {card.devices.length === 0 ? (
                    <p className="font-serif text-sm italic text-ink-muted">
                      Esta tarjeta se centra en su idea conceptual más que en figuras retóricas específicas.
                    </p>
                  ) : (
                    card.devices.map((device, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl border border-border bg-paper/60 p-4"
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-accent-terracotta">
                            {device.name}
                          </h3>
                        </div>
                        <p className="mt-1.5 border-l-2 border-accent-gold/60 pl-3 font-display text-lg italic text-ink">
                          «{device.excerpt}»
                        </p>
                        <p className="mt-2 font-serif text-sm leading-relaxed text-ink-muted">
                          {device.explanation}
                        </p>
                      </div>
                    ))
                  )}
                </div>
              )}

              {activeTab === 'autor' && (
                <div className="space-y-5">
                  <div>
                    <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.15em] text-accent-gold">
                      Sobre {card.author}
                    </h3>
                    <p className="mt-1.5 font-serif text-[1rem] leading-[1.75] text-ink">
                      {card.authorBio}
                    </p>
                  </div>
                  <div className="border-t border-border/70 pt-4">
                    <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.15em] text-accent-sage">
                      Contexto histórico y cultural
                    </h3>
                    <p className="mt-1.5 font-serif text-[1rem] leading-[1.75] text-ink-muted">
                      {card.historicalContext}
                    </p>
                  </div>
                </div>
              )}

              {activeTab === 'intertextualidad' && (
                <div className="space-y-3">
                  <p className="font-sans text-xs text-ink-muted">
                    Explora cómo esta obra conversa con otras voces de AMAWTA. Haz clic para saltar a cualquiera de ellas:
                  </p>
                  {card.intertextuality.map((link) => {
                    const target = cardsById[link.targetId];
                    if (!target) return null;
                    return (
                      <button
                        key={link.targetId}
                        type="button"
                        onClick={() => onSelectCard(target.id)}
                        className="group flex w-full items-start justify-between gap-3 rounded-xl border border-border bg-paper/65 p-4 text-left transition-all hover:border-accent-terracotta/50 hover:bg-elevated/70"
                      >
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-full bg-accent-gold/15 px-2 py-0.5 font-sans text-[10px] font-semibold uppercase tracking-wider text-accent-gold">
                              {RELATION_LABELS[link.relation]}
                            </span>
                            <span className="font-display text-lg font-semibold text-ink group-hover:text-accent-terracotta">
                              {target.author}
                            </span>
                            <span className="font-serif text-xs italic text-ink-subtle">
                              — {target.title}
                            </span>
                          </div>
                          <p className="font-serif text-sm leading-relaxed text-ink-muted">
                            {link.note}
                          </p>
                        </div>
                        <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-ink-subtle transition-transform group-hover:translate-x-0.5 group-hover:text-accent-terracotta" />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </motion.article>
        )}
      </AnimatePresence>

      {/* Organic reader toolbar below the card */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 px-1">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleToggleFavorite}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-sans text-xs font-medium transition-colors',
              userState?.favorited
                ? 'border-accent-terracotta bg-accent-terracotta/12 text-accent-terracotta'
                : 'border-border bg-surface text-ink-muted hover:text-ink',
            )}
          >
            <Bookmark
              className={cn(
                'h-3.5 w-3.5',
                userState?.favorited && 'fill-current',
              )}
            />
            {userState?.favorited ? 'En tu Florilegio' : 'Guardar en Florilegio'}
          </button>

          <button
            type="button"
            onClick={() => setNoteOpen((o) => !o)}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-sans text-xs font-medium transition-colors',
              noteOpen || userState?.note
                ? 'border-accent-gold/60 bg-accent-gold/10 text-accent-gold'
                : 'border-border bg-surface text-ink-muted hover:text-ink',
            )}
          >
            <PenLine className="h-3.5 w-3.5" />
            {userState?.note ? 'Ver nota al margen' : 'Nota al margen'}
          </button>

          <button
            type="button"
            onClick={handleRevisit}
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3.5 py-1.5 font-sans text-xs font-medium text-ink-muted transition-colors hover:border-accent-sage/50 hover:text-ink"
          >
            <Clock className="h-3.5 w-3.5" />
            {revisitToast ? 'Reaparecerá en unos días ✓' : 'Volver a ver'}
          </button>
        </div>

        <span className="hidden font-sans text-[11px] text-ink-subtle sm:inline">
          Espacio para voltear
        </span>
      </div>

      {/* Collapsible personal margin note */}
      <AnimatePresence>
        {noteOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="mt-3 rounded-xl border border-border bg-surface p-4">
              <label
                htmlFor="margin-note"
                className="block font-sans text-[11px] font-semibold uppercase tracking-wider text-ink-muted"
              >
                Tu nota personal al margen (guardada en este dispositivo)
              </label>
              <textarea
                id="margin-note"
                rows={3}
                value={noteDraft}
                onChange={(e) => setNoteDraft(e.target.value)}
                placeholder="¿Qué te resonó de esta cita, verso o pintura? ¿Con qué idea personal la conectas?"
                className="mt-2 w-full rounded-lg border border-border bg-paper px-3 py-2 font-serif text-sm text-ink placeholder:text-ink-subtle focus:border-accent-terracotta/60 focus:outline-none"
              />
              <div className="mt-2 flex items-center justify-end gap-2">
                {noteSavedToast && (
                  <span className="font-sans text-xs text-accent-sage">
                    Nota guardada ✓
                  </span>
                )}
                <button
                  type="button"
                  onClick={handleSaveNote}
                  className="rounded-full bg-ink px-4 py-1.5 font-sans text-xs font-medium text-paper transition-colors hover:bg-accent-terracotta"
                >
                  Guardar nota
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
