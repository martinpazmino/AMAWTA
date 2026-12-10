import { useState } from 'react';
import { Palette } from 'lucide-react';
import type { WorkCard } from '@/lib/schemas';

interface ArtworkFrameProps {
  card: WorkCard;
}

export function ArtworkFrame({ card }: ArtworkFrameProps) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (!card.artwork) return null;

  return (
    <div className="mb-6">
      <div className="relative overflow-hidden rounded-xl border border-border bg-elevated/70 p-2.5 sm:p-3">
        {!failed ? (
          <div className="relative flex max-h-[340px] items-center justify-center overflow-hidden rounded-lg bg-ink/5">
            {!loaded && (
              <div className="h-56 w-full animate-pulse rounded-lg bg-elevated" />
            )}
            <img
              src={card.artwork.imageUrl}
              alt={`${card.title} — ${card.author}`}
              loading="lazy"
              onLoad={() => setLoaded(true)}
              onError={() => setFailed(true)}
              className={`max-h-[340px] w-auto rounded-md object-contain transition-opacity duration-500 ${
                loaded ? 'opacity-100' : 'opacity-0 absolute'
              }`}
            />
          </div>
        ) : (
          <div
            className="flex h-52 flex-col items-center justify-center gap-3 rounded-lg p-6 text-center"
            style={{
              background: `linear-gradient(135deg, ${card.artwork.palette[0]}22, ${card.artwork.palette[1]}33, ${card.artwork.palette[2] ?? card.artwork.palette[0]}22)`,
            }}
          >
            <Palette className="h-7 w-7 text-ink-muted" />
            <p className="font-display text-xl italic text-ink">
              {card.title}
            </p>
            <p className="font-sans text-xs text-ink-muted">
              {card.artwork.museum}
            </p>
          </div>
        )}

        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-1">
          <div className="font-sans text-[11px] text-ink-muted">
            <span className="font-medium text-ink">{card.artwork.museum}</span>
            <span className="mx-1.5 text-ink-subtle">·</span>
            <span>{card.artwork.medium}</span>
          </div>
          <div className="flex items-center gap-1" title="Paleta cromática de la obra">
            {card.artwork.palette.map((hex) => (
              <span
                key={hex}
                className="h-3.5 w-3.5 rounded-full border border-border/80 shadow-sm"
                style={{ backgroundColor: hex }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
