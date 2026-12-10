import fs from 'node:fs';
import path from 'node:path';
import { WorkCardSchema, LexiconEntrySchema } from '../src/lib/schemas';
import { WORK_CARDS } from '../src/data/cards';
import { LEXICON_ENTRIES } from '../src/data/lexicon';

let errors = 0;

const cardIds = new Set<string>();
for (const card of WORK_CARDS) {
  const parsed = WorkCardSchema.safeParse(card);
  if (!parsed.success) {
    console.error(`Invalid card "${card.id}":`, parsed.error.format());
    errors++;
  }
  if (cardIds.has(card.id)) {
    console.error(`Duplicate card id: "${card.id}"`);
    errors++;
  }
  cardIds.add(card.id);
}

for (const card of WORK_CARDS) {
  for (const link of card.intertextuality) {
    if (!cardIds.has(link.targetId)) {
      console.error(
        `Broken intertextuality link in "${card.id}" -> "${link.targetId}"`,
      );
      errors++;
    }
  }
}

const lexIds = new Set<string>();
for (const entry of LEXICON_ENTRIES) {
  const parsed = LexiconEntrySchema.safeParse(entry);
  if (!parsed.success) {
    console.error(`Invalid lexicon entry "${entry.id}":`, parsed.error.format());
    errors++;
  }
  if (lexIds.has(entry.id)) {
    console.error(`Duplicate lexicon id: "${entry.id}"`);
    errors++;
  }
  if (entry.relatedCardId && !cardIds.has(entry.relatedCardId)) {
    console.error(
      `Broken relatedCardId in lexicon "${entry.id}" -> "${entry.relatedCardId}"`,
    );
    errors++;
  }
  lexIds.add(entry.id);
}

if (errors > 0) {
  console.error(`\nValidation failed with ${errors} error(s).`);
  process.exit(1);
}

const quotesPayload = WORK_CARDS.map((c) => ({
  id: c.id,
  quote: c.quote,
  translationEs: c.translationEs ?? null,
  author: c.author,
  title: c.title,
  year: c.year,
  explanation: c.explanation,
  readingBadge: c.readingBadge ?? null,
}));

fs.writeFileSync(
  path.resolve(process.cwd(), 'api/quotes-data.json'),
  JSON.stringify(quotesPayload, null, 2) + '\n',
  'utf-8',
);

console.log(
  `✓ AMAWTA content valid: ${WORK_CARDS.length} work cards, ${LEXICON_ENTRIES.length} lexicon entries.`,
);
