import fs from 'node:fs';

interface QuoteItem {
  id: string;
  quote: string;
  translationEs: string | null;
  author: string;
  title: string;
  year: string;
  explanation: string;
  readingBadge: string | null;
}

const QUOTES: QuoteItem[] = JSON.parse(
  fs.readFileSync(new URL('./quotes-data.json', import.meta.url), 'utf-8'),
) as QuoteItem[];

function getDailyIndex(length: number): number {
  const now = new Date();
  const seed =
    now.getUTCFullYear() * 1000 +
    (now.getUTCMonth() + 1) * 40 +
    now.getUTCDate();
  return seed % length;
}

export function GET(request: Request): Response {
  const url = new URL(request.url);
  const format = url.searchParams.get('format') ?? 'json';
  const mode = url.searchParams.get('mode') ?? 'daily';
  const onlyPersonal = url.searchParams.get('personal') === 'true';

  const pool = onlyPersonal
    ? QUOTES.filter((c) => Boolean(c.readingBadge))
    : QUOTES;

  const list = pool.length > 0 ? pool : QUOTES;
  const idx =
    mode === 'random'
      ? Math.floor(Math.random() * list.length)
      : getDailyIndex(list.length);

  const card = list[idx];
  const displayQuote = card.translationEs
    ? `${card.quote}\n(${card.translationEs})`
    : card.quote;
  const plainText = `«${displayQuote}»\n— ${card.author}, ${card.title}`;

  if (format === 'text') {
    return new Response(plainText, {
      status: 200,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
        'Access-Control-Allow-Origin': '*',
      },
    });
  }

  return Response.json(
    {
      id: card.id,
      quote: card.quote,
      translationEs: card.translationEs,
      author: card.author,
      title: card.title,
      year: card.year,
      explanation: card.explanation,
      text: plainText,
    },
    {
      headers: {
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
        'Access-Control-Allow-Origin': '*',
      },
    },
  );
}
