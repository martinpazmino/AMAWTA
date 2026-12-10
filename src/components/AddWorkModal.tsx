import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { BookPlus, Loader2, Sparkles, X } from 'lucide-react';
import type {
  CardLanguage,
  CardRegion,
  Discipline,
  IntertextLink,
  LiteraryDevice,
} from '@/lib/schemas';
import type { CustomWorkRecord, ReadingStatus } from '@/lib/db';
import { useAllWorkCards } from '@/lib/useCards';
import { cn, DISCIPLINE_META, REGION_LABELS } from '@/lib/utils';

interface AddWorkModalProps {
  open: boolean;
  onClose: () => void;
}

const STATUS_OPTIONS: { id: ReadingStatus; label: string }[] = [
  { id: 'leyendo', label: 'Leyendo ahora' },
  { id: 'leido', label: 'Ya lo leí' },
  { id: 'por_leer', label: 'Por leer' },
];

function slugify(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 42);
}

export function AddWorkModal({ open, onClose }: AddWorkModalProps) {
  const navigate = useNavigate();
  const { allCards, cardsById, saveCustomCard } = useAllWorkCards();

  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [readingStatus, setReadingStatus] = useState<ReadingStatus>('leido');
  const [discipline, setDiscipline] = useState<Discipline>('literatura');
  const [region, setRegion] = useState<CardRegion>('latinoamerica');
  const [language, setLanguage] = useState<CardLanguage>('es');
  const [year, setYear] = useState('');
  const [authorLifespan, setAuthorLifespan] = useState('');
  const [movement, setMovement] = useState('');
  const [quote, setQuote] = useState('');
  const [translationEs, setTranslationEs] = useState('');
  const [explanation, setExplanation] = useState('');
  const [authorBio, setAuthorBio] = useState('');
  const [historicalContext, setHistoricalContext] = useState('');
  const [devices, setDevices] = useState<LiteraryDevice[]>([]);
  const [intertextuality, setIntertextuality] = useState<IntertextLink[]>([]);
  const [tagsText, setTagsText] = useState('');

  const [enriching, setEnriching] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showAdvanced, setShowAdvanced] = useState(false);

  const resetForm = () => {
    setTitle('');
    setAuthor('');
    setReadingStatus('leido');
    setDiscipline('literatura');
    setRegion('latinoamerica');
    setLanguage('es');
    setYear('');
    setAuthorLifespan('');
    setMovement('');
    setQuote('');
    setTranslationEs('');
    setExplanation('');
    setAuthorBio('');
    setHistoricalContext('');
    setDevices([]);
    setIntertextuality([]);
    setTagsText('');
    setError(null);
    setShowAdvanced(false);
  };

  const handleEnrichWithAI = async () => {
    if (!title.trim() || !author.trim()) {
      setError('Escribe primero el título de la obra y el autor.');
      return;
    }
    setError(null);
    setEnriching(true);
    try {
      const res = await fetch('/api/enrich-work', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: title.trim(),
          author: author.trim(),
          quote: quote.trim() || undefined,
          discipline,
          region,
          existingCatalog: allCards.map((c) => ({
            id: c.id,
            author: c.author,
            title: c.title,
          })),
        }),
      });
      const data = (await res.json()) as {
        card?: Partial<CustomWorkRecord>;
        error?: string;
      };
      if (!res.ok || !data.card) {
        setError(
          data.error ??
            'No se pudo conectar con la IA. Puedes completar el contexto manualmente abajo.',
        );
        setShowAdvanced(true);
        return;
      }

      const c = data.card;
      if (c.discipline) setDiscipline(c.discipline);
      if (c.region) setRegion(c.region);
      if (c.language) setLanguage(c.language);
      if (c.year) setYear(c.year);
      if (c.authorLifespan) setAuthorLifespan(c.authorLifespan);
      if (c.movement) setMovement(c.movement);
      if (c.quote && !quote.trim()) setQuote(c.quote);
      if (c.translationEs) setTranslationEs(c.translationEs);
      if (c.explanation) setExplanation(c.explanation);
      if (c.authorBio) setAuthorBio(c.authorBio);
      if (c.historicalContext) setHistoricalContext(c.historicalContext);
      if (Array.isArray(c.devices)) setDevices(c.devices);
      if (Array.isArray(c.intertextuality)) {
        setIntertextuality(
          c.intertextuality.filter((l) => Boolean(cardsById[l.targetId])),
        );
      }
      if (Array.isArray(c.tags)) setTagsText(c.tags.join(', '));
      setShowAdvanced(true);
    } catch {
      setError(
        'En desarrollo local sin Vercel Functions (/api/enrich-work) no responde. Despliega en Vercel con GEMINI_API_KEY o completa los campos manualmente.',
      );
      setShowAdvanced(true);
    } finally {
      setEnriching(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !author.trim()) {
      setError('Indica al menos el título y el autor.');
      return;
    }

    setSaving(true);
    setError(null);
    try {
      const id = `mi-${slugify(`${author}-${title}`)}-${Date.now().toString(36).slice(-4)}`;
      const parsedTags = tagsText
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean);

      const record: CustomWorkRecord = {
        id,
        isCustom: true,
        createdAt: Date.now(),
        readingStatus,
        discipline,
        language,
        region,
        title: title.trim(),
        author: author.trim(),
        authorLifespan: authorLifespan.trim() || 'Lectura personal',
        year: year.trim() || 's/f',
        movement: movement.trim() || 'Mi biblioteca de lecturas',
        quote:
          quote.trim() ||
          `Lectura personal de «${title.trim()}» de ${author.trim()}.`,
        translationEs: translationEs.trim() || undefined,
        explanation:
          explanation.trim() ||
          `Obra añadida a tu biblioteca personal de AMAWTA (${STATUS_OPTIONS.find((s) => s.id === readingStatus)?.label}). Puedes enriquecer su contexto con IA o editar tus notas al margen en cualquier momento.`,
        devices,
        authorBio:
          authorBio.trim() ||
          `${author.trim()}, autor de «${title.trim()}».`,
        historicalContext:
          historicalContext.trim() ||
          'Contexto pendiente de completar o generar con IA.',
        intertextuality,
        tags:
          parsedTags.length > 0
            ? parsedTags
            : ['Mi lectura', DISCIPLINE_META[discipline].label],
      };

      await saveCustomCard(record);
      resetForm();
      onClose();
      navigate(`/?card=${record.id}`);
    } finally {
      setSaving(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border bg-surface p-6 shadow-folio dark:shadow-folio-dark sm:p-8"
          >
            <div className="flex items-start justify-between gap-3 border-b border-border pb-4">
              <div>
                <p className="font-sans text-[11px] uppercase tracking-[0.18em] text-accent-terracotta">
                  Tu biblioteca viva
                </p>
                <h2 className="mt-0.5 font-display text-2xl font-semibold text-ink sm:text-3xl">
                  Añadir libro, poema u obra
                </h2>
                <p className="mt-1 font-serif text-xs text-ink-muted sm:text-sm">
                  Anota lo que lees o leíste; AMAWTA puede generar automáticamente su contexto histórico, figuras literarias e intertextualidad.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar"
                className="rounded-full p-1.5 text-ink-subtle hover:bg-elevated hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-5 space-y-4">
              {/* Reading Status */}
              <div className="flex flex-wrap gap-1.5">
                {STATUS_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setReadingStatus(opt.id)}
                    className={cn(
                      'rounded-full px-3 py-1 font-sans text-xs font-medium transition-colors',
                      readingStatus === opt.id
                        ? 'bg-ink text-paper'
                        : 'border border-border bg-paper text-ink-muted hover:text-ink',
                    )}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              {/* Core inputs */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="block font-sans text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                    Título de la obra *
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Ej. El túnel, Crimen y castigo..."
                    className="mt-1 w-full rounded-xl border border-border bg-paper px-3.5 py-2 font-serif text-sm text-ink placeholder:text-ink-subtle focus:border-accent-terracotta/60 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-sans text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                    Autor *
                  </label>
                  <input
                    type="text"
                    required
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder="Ej. Ernesto Sabato, Dostoievski..."
                    className="mt-1 w-full rounded-xl border border-border bg-paper px-3.5 py-2 font-serif text-sm text-ink placeholder:text-ink-subtle focus:border-accent-terracotta/60 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="block font-sans text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                    Disciplina
                  </label>
                  <select
                    value={discipline}
                    onChange={(e) => setDiscipline(e.target.value as Discipline)}
                    className="mt-1 w-full rounded-xl border border-border bg-paper px-3 py-2 font-sans text-xs text-ink focus:border-accent-terracotta/60 focus:outline-none"
                  >
                    {(Object.keys(DISCIPLINE_META) as Discipline[]).map((d) => (
                      <option key={d} value={d}>
                        {DISCIPLINE_META[d].label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-sans text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                    Región / Tradición
                  </label>
                  <select
                    value={region}
                    onChange={(e) => setRegion(e.target.value as CardRegion)}
                    className="mt-1 w-full rounded-xl border border-border bg-paper px-3 py-2 font-sans text-xs text-ink focus:border-accent-terracotta/60 focus:outline-none"
                  >
                    {(Object.keys(REGION_LABELS) as CardRegion[]).map((r) => (
                      <option key={r} value={r}>
                        {REGION_LABELS[r]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-sans text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                  Cita o extracto que te marcó (opcional)
                </label>
                <textarea
                  rows={2}
                  value={quote}
                  onChange={(e) => setQuote(e.target.value)}
                  placeholder="Si lo dejas vacío, la IA propondrá una cita emblemática de la obra..."
                  className="mt-1 w-full rounded-xl border border-border bg-paper px-3.5 py-2 font-serif text-sm text-ink placeholder:text-ink-subtle focus:border-accent-terracotta/60 focus:outline-none"
                />
              </div>

              {/* AI Enrichment Button */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-accent-gold/30 bg-accent-gold/10 p-3.5">
                <div className="max-w-md">
                  <p className="font-sans text-xs font-semibold text-ink">
                    Enriquecer automáticamente con IA
                  </p>
                  <p className="font-serif text-xs text-ink-muted">
                    Completa explicación, figuras literarias, autor, contexto histórico y conexiones con tus otras tarjetas.
                  </p>
                </div>
                <button
                  type="button"
                  disabled={enriching}
                  onClick={handleEnrichWithAI}
                  className="inline-flex items-center gap-1.5 rounded-full bg-accent-terracotta px-4 py-2 font-sans text-xs font-medium text-paper transition-opacity hover:opacity-90 disabled:opacity-60"
                >
                  {enriching ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Sparkles className="h-3.5 w-3.5" />
                  )}
                  {enriching ? 'Consultando...' : 'Generar contexto'}
                </button>
              </div>

              {error && (
                <p className="rounded-xl border border-accent-terracotta/40 bg-accent-terracotta/10 px-3.5 py-2.5 font-sans text-xs text-accent-terracotta">
                  {error}
                </p>
              )}

              {/* Toggle manual / enriched details */}
              <button
                type="button"
                onClick={() => setShowAdvanced((s) => !s)}
                className="font-sans text-xs font-medium text-ink-muted underline-offset-2 hover:text-ink hover:underline"
              >
                {showAdvanced
                  ? 'Ocultar campos de contexto'
                  : 'Ver o editar contexto manualmente (explicación, autor, historia)'}
              </button>

              {showAdvanced && (
                <div className="space-y-3 border-t border-border pt-3">
                  <div className="grid gap-3 sm:grid-cols-3">
                    <input
                      type="text"
                      value={year}
                      onChange={(e) => setYear(e.target.value)}
                      placeholder="Año (ej. 1948)"
                      className="rounded-xl border border-border bg-paper px-3 py-1.5 font-sans text-xs text-ink"
                    />
                    <input
                      type="text"
                      value={movement}
                      onChange={(e) => setMovement(e.target.value)}
                      placeholder="Movimiento / corriente"
                      className="rounded-xl border border-border bg-paper px-3 py-1.5 font-sans text-xs text-ink sm:col-span-2"
                    />
                  </div>
                  <textarea
                    rows={3}
                    value={explanation}
                    onChange={(e) => setExplanation(e.target.value)}
                    placeholder="Explicación de la cita u obra..."
                    className="w-full rounded-xl border border-border bg-paper px-3.5 py-2 font-serif text-sm text-ink"
                  />
                  <textarea
                    rows={2}
                    value={authorBio}
                    onChange={(e) => setAuthorBio(e.target.value)}
                    placeholder="Sobre el autor..."
                    className="w-full rounded-xl border border-border bg-paper px-3.5 py-2 font-serif text-sm text-ink"
                  />
                  <textarea
                    rows={2}
                    value={historicalContext}
                    onChange={(e) => setHistoricalContext(e.target.value)}
                    placeholder="Contexto histórico y cultural..."
                    className="w-full rounded-xl border border-border bg-paper px-3.5 py-2 font-serif text-sm text-ink"
                  />
                  {intertextuality.length > 0 && (
                    <p className="font-sans text-[11px] text-accent-sage">
                      ✓ {intertextuality.length} conexión(es) intertextual(es) listas para la Constelación.
                    </p>
                  )}
                </div>
              )}

              <div className="flex items-center justify-end gap-2 border-t border-border pt-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full border border-border px-4 py-2 font-sans text-xs font-medium text-ink-muted hover:text-ink"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-2 font-sans text-xs font-medium text-paper transition-colors hover:bg-accent-terracotta disabled:opacity-60"
                >
                  <BookPlus className="h-3.5 w-3.5" />
                  {saving ? 'Guardando...' : 'Guardar en AMAWTA'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
