import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Background,
  Controls,
  Handle,
  MarkerType,
  Position,
  ReactFlow,
  type Edge,
  type Node,
  type NodeProps,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { ArrowRight, X } from 'lucide-react';
import { useAllWorkCards } from '@/lib/useCards';
import type { CardRegion, Discipline, WorkCard } from '@/lib/schemas';
import {
  cn,
  DISCIPLINE_META,
  REGION_LABELS,
  RELATION_LABELS,
} from '@/lib/utils';

type ConstellationNodeData = {
  card: WorkCard;
  dimmed: boolean;
  selected: boolean;
};

function EditorialNode({ data }: NodeProps<Node<ConstellationNodeData>>) {
  const { card, dimmed, selected } = data;
  const meta = DISCIPLINE_META[card.discipline];

  return (
    <div
      className={cn(
        'w-[185px] rounded-xl border bg-surface px-3 py-2.5 shadow-sm transition-all',
        selected
          ? 'border-accent-terracotta ring-2 ring-accent-terracotta/30 scale-[1.03]'
          : 'border-border hover:border-accent-gold/70',
        dimmed && 'opacity-30',
      )}
    >
      <Handle
        type="target"
        position={Position.Top}
        className="!h-1.5 !w-1.5 !border-none !bg-border"
      />
      <div className="flex items-center justify-between gap-1">
        <span
          className="inline-block h-2 w-2 rounded-full"
          style={{ backgroundColor: meta.dotHex }}
        />
        <span className="font-sans text-[9px] uppercase tracking-wider text-ink-subtle">
          {REGION_LABELS[card.region]}
        </span>
      </div>
      <p className="mt-1 font-display text-[15px] font-semibold leading-tight text-ink">
        {card.author}
      </p>
      <p className="mt-0.5 truncate font-serif text-[11px] italic text-ink-muted">
        {card.title}
      </p>
      <Handle
        type="source"
        position={Position.Bottom}
        className="!h-1.5 !w-1.5 !border-none !bg-border"
      />
    </div>
  );
}

const NODE_TYPES = { editorial: EditorialNode };

const REGION_CENTERS: Record<CardRegion, { x: number; y: number }> = {
  ecuador: { x: 0, y: 0 },
  latinoamerica: { x: 1080, y: 0 },
  alemania: { x: 2160, y: 0 },
  espana: { x: 0, y: 740 },
  anglosajon: { x: 1080, y: 740 },
  universal: { x: 2160, y: 740 },
};

export function ConstellationPage() {
  const navigate = useNavigate();
  const { allCards, cardsById } = useAllWorkCards();
  const [disciplineFilter, setDisciplineFilter] = useState<'todas' | Discipline>('todas');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const visibleCards = useMemo(() => {
    if (disciplineFilter === 'todas') return allCards;
    return allCards.filter((c) => c.discipline === disciplineFilter);
  }, [disciplineFilter, allCards]);

  const visibleIdSet = useMemo(
    () => new Set(visibleCards.map((c) => c.id)),
    [visibleCards],
  );

  const connectedIds = useMemo(() => {
    if (!selectedId) return null;
    const set = new Set<string>([selectedId]);
    for (const c of visibleCards) {
      for (const link of c.intertextuality) {
        if (c.id === selectedId && visibleIdSet.has(link.targetId)) {
          set.add(link.targetId);
        }
        if (link.targetId === selectedId && visibleIdSet.has(c.id)) {
          set.add(c.id);
        }
      }
    }
    return set;
  }, [selectedId, visibleCards, visibleIdSet]);

  const { nodes, edges } = useMemo(() => {
    const byRegion = new Map<CardRegion, WorkCard[]>();
    for (const card of visibleCards) {
      const list = byRegion.get(card.region) ?? [];
      list.push(card);
      byRegion.set(card.region, list);
    }

    const builtNodes: Node<ConstellationNodeData>[] = [];
    for (const [region, list] of byRegion.entries()) {
      const center = REGION_CENTERS[region];
      const cols = Math.ceil(Math.sqrt(list.length));
      list.forEach((card, idx) => {
        const col = idx % cols;
        const row = Math.floor(idx / cols);
        const jitterX = (row % 2) * 45;
        builtNodes.push({
          id: card.id,
          type: 'editorial',
          position: {
            x: center.x + col * 220 + jitterX,
            y: center.y + row * 120,
          },
          data: {
            card,
            dimmed: Boolean(connectedIds && !connectedIds.has(card.id)),
            selected: selectedId === card.id,
          },
        });
      });
    }

    const builtEdges: Edge[] = [];
    const seenPair = new Set<string>();
    for (const card of visibleCards) {
      for (const link of card.intertextuality) {
        if (!visibleIdSet.has(link.targetId)) continue;
        const edgeKey = `${card.id}->${link.targetId}`;
        if (seenPair.has(edgeKey)) continue;
        seenPair.add(edgeKey);

        const isHighlighted =
          selectedId && (card.id === selectedId || link.targetId === selectedId);
        const isDimmed = Boolean(selectedId && !isHighlighted);

        builtEdges.push({
          id: edgeKey,
          source: card.id,
          target: link.targetId,
          label: isHighlighted ? RELATION_LABELS[link.relation] : undefined,
          animated: Boolean(isHighlighted),
          style: {
            stroke: isHighlighted ? 'var(--accent-terracotta)' : 'var(--border-hairline)',
            strokeWidth: isHighlighted ? 2 : 1.2,
            opacity: isDimmed ? 0.18 : 0.9,
          },
          labelStyle: {
            fontSize: 10,
            fill: 'var(--ink-primary)',
            fontFamily: '"Plus Jakarta Sans", sans-serif',
          },
          labelBgStyle: {
            fill: 'var(--bg-surface)',
            fillOpacity: 0.92,
          },
          markerEnd: {
            type: MarkerType.ArrowClosed,
            width: 14,
            height: 14,
            color: isHighlighted ? 'var(--accent-terracotta)' : 'var(--ink-subtle)',
          },
        });
      }
    }

    return { nodes: builtNodes, edges: builtEdges };
  }, [visibleCards, visibleIdSet, connectedIds, selectedId]);

  const selectedCard = selectedId ? cardsById[selectedId] : null;

  return (
    <section className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-accent-terracotta">
            Grafo de diálogos e influencias
          </p>
          <h1 className="mt-1 font-display text-3xl font-semibold text-ink sm:text-4xl">
            Constelación de Intertextualidad
          </h1>
          <p className="mt-1 font-serif text-sm text-ink-muted">
            Haz clic en cualquier autor u obra para iluminar con quién dialoga, a quién responde o en quién influye.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(['todas', 'filosofia', 'poesia', 'literatura', 'arte'] as const).map(
            (d) => (
              <button
                key={d}
                type="button"
                onClick={() => {
                  setDisciplineFilter(d);
                  setSelectedId(null);
                }}
                className={cn(
                  'rounded-full px-3 py-1 font-sans text-xs font-medium transition-colors',
                  disciplineFilter === d
                    ? 'bg-ink text-paper'
                    : 'border border-border bg-surface text-ink-muted hover:text-ink',
                )}
              >
                {d === 'todas' ? 'Todas' : DISCIPLINE_META[d].label}
              </button>
            ),
          )}
        </div>
      </div>

      {/* Graph Canvas + Preview Drawer */}
      <div className="relative h-[560px] w-full overflow-hidden rounded-2xl border border-border bg-surface shadow-folio dark:shadow-folio-dark">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={NODE_TYPES}
          fitView
          fitViewOptions={{ padding: 0.18 }}
          minZoom={0.3}
          maxZoom={1.6}
          onNodeClick={(_, node) =>
            setSelectedId((prev) => (prev === node.id ? null : node.id))
          }
          onPaneClick={() => setSelectedId(null)}
        >
          <Background gap={28} size={1} color="var(--border-hairline)" />
          <Controls showInteractive={false} />
        </ReactFlow>

        {/* Legend */}
        <div className="pointer-events-none absolute left-3 top-3 flex flex-wrap gap-2 rounded-full border border-border bg-surface/90 px-3 py-1.5 backdrop-blur-sm">
          {(Object.keys(DISCIPLINE_META) as Discipline[]).map((key) => (
            <span
              key={key}
              className="inline-flex items-center gap-1.5 font-sans text-[11px] text-ink-muted"
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: DISCIPLINE_META[key].dotHex }}
              />
              {DISCIPLINE_META[key].label}
            </span>
          ))}
        </div>

        {/* Selected Node Editorial Preview Panel */}
        {selectedCard && (
          <aside className="absolute bottom-3 right-3 top-3 z-20 flex w-[calc(100%-1.5rem)] max-w-sm flex-col justify-between overflow-y-auto rounded-xl border border-border bg-surface/95 p-5 shadow-folio backdrop-blur-md dark:shadow-folio-dark">
            <div>
              <div className="flex items-start justify-between gap-2">
                <span
                  className={cn(
                    'rounded-full border px-2.5 py-0.5 font-sans text-[10px] font-medium uppercase tracking-wider',
                    DISCIPLINE_META[selectedCard.discipline].colorClass,
                  )}
                >
                  {DISCIPLINE_META[selectedCard.discipline].label} ·{' '}
                  {REGION_LABELS[selectedCard.region]}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  aria-label="Cerrar vista previa"
                  className="rounded-full p-1 text-ink-subtle hover:bg-elevated hover:text-ink"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <h2 className="mt-2 font-display text-2xl font-semibold text-ink">
                {selectedCard.author}
              </h2>
              <p className="font-serif text-xs italic text-ink-muted">
                {selectedCard.title} ({selectedCard.year})
              </p>

              <blockquote className="mt-3 border-l-2 border-accent-terracotta/50 pl-3 font-display text-base italic leading-snug text-ink line-clamp-4">
                «{selectedCard.quote}»
              </blockquote>

              <div className="mt-4 space-y-2">
                <p className="font-sans text-[10px] font-semibold uppercase tracking-wider text-ink-subtle">
                  Conexiones ({selectedCard.intertextuality.length})
                </p>
                {selectedCard.intertextuality.map((link) => {
                  const target = cardsById[link.targetId];
                  if (!target) return null;
                  return (
                    <button
                      key={link.targetId}
                      type="button"
                      onClick={() => setSelectedId(target.id)}
                      className="block w-full rounded-lg border border-border bg-paper/70 p-2.5 text-left transition-colors hover:border-accent-terracotta/50"
                    >
                      <span className="font-sans text-[10px] font-semibold uppercase text-accent-gold">
                        {RELATION_LABELS[link.relation]}
                      </span>{' '}
                      <span className="font-display text-sm font-semibold text-ink">
                        {target.author}
                      </span>
                      <p className="mt-0.5 font-serif text-xs text-ink-muted">
                        {link.note}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={() => navigate(`/?card=${selectedCard.id}`)}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-4 py-2 font-sans text-xs font-medium text-paper transition-colors hover:bg-accent-terracotta"
            >
              Abrir tarjeta completa
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </aside>
        )}
      </div>
    </section>
  );
}
