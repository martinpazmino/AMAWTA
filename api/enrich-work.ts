interface EnrichRequestBody {
  title: string;
  author: string;
  quote?: string;
  discipline?: 'filosofia' | 'poesia' | 'literatura' | 'arte';
  region?:
    | 'ecuador'
    | 'latinoamerica'
    | 'espana'
    | 'alemania'
    | 'anglosajon'
    | 'universal';
  existingCatalog?: { id: string; author: string; title: string }[];
}

const SYSTEM_PROMPT = `Eres el editor literario, filósofo e historiador del arte de AMAWTA, una aplicación contemplativa en español.
Recibirás el título de una obra/libro/poema/pintura, su autor y opcionalmente una cita elegida por el lector.
Devuelve ÚNICAMENTE un objeto JSON válido (sin markdown, sin bloques \`\`\`json) con exactamente estas claves:
{
  "discipline": "filosofia" | "poesia" | "literatura" | "arte",
  "language": "es" | "de" | "en" | "clasico",
  "originalLanguageLabel": string (opcional, ej. "Alemán", "Inglés", "Ruso (traducción al ES)"),
  "region": "ecuador" | "latinoamerica" | "espana" | "alemania" | "anglosajon" | "universal",
  "authorLifespan": string (ej. "1911–2011"),
  "year": string (ej. "1948"),
  "movement": string (ej. "Existencialismo latinoamericano"),
  "quote": string (si el usuario dio cita, respétala; si no, elige una cita breve, fiel y emblemática de la obra. Si la lengua original es alemán o inglés, ponla en idioma original y traduce en translationEs),
  "translationEs": string (opcional, solo si language es "de" o "en"),
  "explanation": string (1 párrafo claro, profundo y humano sobre el sentido de la cita y la obra, 50-90 palabras),
  "devices": [
    { "name": string, "excerpt": string, "explanation": string }
  ] (1 a 3 figuras literarias o recursos estéticos concretos presentes en la cita u obra),
  "authorBio": string (semblanza viva del autor, 35-65 palabras),
  "historicalContext": string (coordenadas históricas y culturales de la obra, 35-65 palabras),
  "intertextuality": [
    { "targetId": string, "relation": "influye_en" | "dialoga_con" | "responde_a" | "contrasta_con", "note": string }
  ] (1 a 3 vínculos reales usando ÚNICAMENTE targetId exactos de la lista existingCatalog proporcionada),
  "tags": string[] (3 a 5 etiquetas breves en español)
}`;

function extractJson(raw: string): Record<string, unknown> {
  const cleaned = raw
    .trim()
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
  return JSON.parse(cleaned) as Record<string, unknown>;
}

export async function POST(request: Request): Promise<Response> {
  try {
    const body = (await request.json()) as EnrichRequestBody;
    const title = body.title?.trim();
    const author = body.author?.trim();

    if (!title || !author) {
      return Response.json(
        { error: 'Indica al menos el título de la obra y el autor.' },
        { status: 400 },
      );
    }

    const geminiKey = process.env.GEMINI_API_KEY;
    const openaiKey = process.env.OPENAI_API_KEY;

    if (!geminiKey && !openaiKey) {
      return Response.json(
        {
          error:
            'No hay clave de IA configurada en el servidor (GEMINI_API_KEY u OPENAI_API_KEY en Vercel). Puedes guardar la ficha manualmente mientras tanto.',
        },
        { status: 503 },
      );
    }

    const catalogLines = (body.existingCatalog ?? [])
      .slice(0, 45)
      .map((c) => `- ${c.id}: ${c.author} — ${c.title}`)
      .join('\n');

    const userPrompt = [
      `Obra: ${title}`,
      `Autor: ${author}`,
      body.discipline ? `Disciplina sugerida: ${body.discipline}` : null,
      body.region ? `Región sugerida: ${body.region}` : null,
      body.quote?.trim()
        ? `Cita proporcionada por el lector: ${body.quote.trim()}`
        : 'El lector no incluyó cita: selecciona una cita breve, célebre y representativa.',
      catalogLines
        ? `\nCatálogo existente para elegir targetId en intertextuality:\n${catalogLines}`
        : null,
    ]
      .filter(Boolean)
      .join('\n');

    let rawText = '';

    if (geminiKey) {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(geminiKey)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
            contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
            generationConfig: {
              temperature: 0.4,
              responseMimeType: 'application/json',
            },
          }),
        },
      );
      if (!res.ok) {
        const errText = await res.text();
        return Response.json(
          { error: `Error al consultar Gemini (${res.status}): ${errText.slice(0, 180)}` },
          { status: 502 },
        );
      }
      const data = (await res.json()) as {
        candidates?: { content?: { parts?: { text?: string }[] } }[];
      };
      rawText = data.candidates?.[0]?.content?.parts?.[0]?.text ?? '';
    } else if (openaiKey) {
      const res = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${openaiKey}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          temperature: 0.4,
          response_format: { type: 'json_object' },
          messages: [
            { role: 'system', content: SYSTEM_PROMPT },
            { role: 'user', content: userPrompt },
          ],
        }),
      });
      if (!res.ok) {
        const errText = await res.text();
        return Response.json(
          { error: `Error al consultar OpenAI (${res.status}): ${errText.slice(0, 180)}` },
          { status: 502 },
        );
      }
      const data = (await res.json()) as {
        choices?: { message?: { content?: string } }[];
      };
      rawText = data.choices?.[0]?.message?.content ?? '';
    }

    const parsed = extractJson(rawText);
    return Response.json({ card: parsed });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : 'Error inesperado al enriquecer la obra.';
    return Response.json({ error: message }, { status: 500 });
  }
}
