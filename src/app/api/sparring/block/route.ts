import { NextRequest, NextResponse } from "next/server";
import { MODELS, OPENROUTER_URL } from "@/lib/models";
import { chatCompletion } from "@/lib/ollama";

const OPENROUTER_MODEL = "google/gemini-2.5-flash";
const BLOCK_SCHEMAS: Record<string, Record<string, string>> = {
  core: {
    what: "1 věta — CO to je",
    forWhom: "1 věta — PRO KOHO",
    mainFeature: "1 věta — HLAVNÍ FEATURE",
  },
  stack: {
    frontend: "doporučený frontend stack",
    backend: "doporučený backend stack",
    database: "doporučená databáze",
    ai: "AI komponenty",
    infra: "infrastruktura a hosting",
  },
  costs: {
    oneTime: "jednorázové náklady na implementaci",
    monthly: "měsíční provozní náklady",
    mvp: "MVP scope a odhad",
    note: "volitelná doplňující poznámka",
  },
  timeline: {
    prvniFaze: "1-2 týdny — první fáze",
    druhaFaze: "2-4 týdny — druhá fáze",
    tretiFaze: "1+ měsíc — třetí fáze",
  },
};

function buildSystemPrompt(blockKind: string, prompt: string, answers: Record<string, string>): string {
  const schema = BLOCK_SCHEMAS[blockKind];
  if (!schema) throw new Error(`Neznámý typ bloku: ${blockKind}`);

  const fields = Object.entries(schema)
    .map(([key, desc]) => `"${key}": "${desc}"`)
    .join(",\n    ");

  return `Jsi expert na business analýzu. MLUV ČESKY. VŽDY ODPOVÍDEJ ČESKY. Generuj strukturovaný blok typu "${blockKind}" pro projekt: ${prompt}.

Odpovědi na doplňující otázky: ${JSON.stringify(answers)}.

Vrať POUZE validní JSON objekt bez jakéhokoliv textu, formátování nebo markdownu. Všechny hodnoty piš ČESKY:
{
  "kind": "${blockKind}",
  ${fields}
}

Každá hodnota musí být string. Žádný další text, žádné vysvětlivky, jen JSON.`;
}

function validateBlock(data: unknown, blockKind: string): boolean {
  if (!data || typeof data !== "object") return false;
  const obj = data as Record<string, unknown>;
  if (obj.kind !== blockKind) return false;

  const schema = BLOCK_SCHEMAS[blockKind];
  if (!schema) return false;

  for (const key of Object.keys(schema)) {
    if (typeof obj[key] !== "string" || !(obj[key] as string).trim()) return false;
  }
  return true;
}

function safeParseJSON(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      try {
        return JSON.parse(jsonMatch[0]);
      } catch {
        // nothing
      }
    }
    return null;
  }
}

async function callOllama(prompt: string, answers: Record<string, string>, blockKind: string): Promise<unknown> {
  const systemPrompt = buildSystemPrompt(blockKind, prompt, answers);

  // ⚠️ Ollama Cloud vrací finish_reason:"load" + prázdný content, pokud request
  // obsahuje POUZE system zprávu (žádný user message) → model se "nenačte".
  // Proto je user message POVINNÁ, i když je celý prompt v systemu.
  const { content } = await chatCompletion({
    model: MODELS.sparring,
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: "Vygeneruj blok." },
    ],
    temperature: 0.5,
    max_tokens: 2000,
    response_format: { type: "json_object" },
  });

  const parsed = safeParseJSON(content);
  if (!parsed) {
    throw new Error(`Ollama nevrátila validní JSON: ${content.slice(0, 200)}`);
  }

  if (!validateBlock(parsed, blockKind)) {
    throw new Error(`Ollama vrátila nevalidní strukturu bloku: ${JSON.stringify(parsed).slice(0, 200)}`);
  }

  return parsed;
}

async function callOpenRouter(prompt: string, answers: Record<string, string>, blockKind: string): Promise<unknown> {
  const openRouterKey = process.env.OPENROUTER_API_KEY;
  if (!openRouterKey) throw new Error("OpenRouter API key není nastaven");

  const systemPrompt = buildSystemPrompt(blockKind, prompt, answers);

  const res = await fetch(OPENROUTER_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${openRouterKey}`,
    },
    body: JSON.stringify({
      model: OPENROUTER_MODEL,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: "Vygeneruj blok." },
      ],
      response_format: { type: "json_object" },
    }),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => "unknown");
    throw new Error(`OpenRouter vrátil ${res.status}: ${errText.slice(0, 200)}`);
  }

  const data = await res.json();
  const content = data.choices?.[0]?.message?.content;
  if (!content) throw new Error("OpenRouter nevrátil žádný obsah");

  const parsed = safeParseJSON(content);
  if (!parsed) {
    throw new Error(`OpenRouter nevrátila validní JSON: ${content.slice(0, 200)}`);
  }

  if (!validateBlock(parsed, blockKind)) {
    throw new Error(`OpenRouter vrátila nevalidní strukturu bloku: ${JSON.stringify(parsed).slice(0, 200)}`);
  }

  return parsed;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { prompt, answers, blockKind } = body;

    if (!prompt) {
      return NextResponse.json({ error: "Chybí prompt." }, { status: 400 });
    }
    if (!blockKind || !BLOCK_SCHEMAS[blockKind]) {
      return NextResponse.json({ error: `Neznámý typ bloku: ${blockKind}` }, { status: 400 });
    }

    // 1. Attempt Ollama Cloud
    try {
      const block = await callOllama(prompt, answers, blockKind);
      return NextResponse.json({ block });
    } catch (ollamaErr) {
      console.error("Ollama failed:", ollamaErr);
    }

    // 2. Fallback to OpenRouter
    try {
      const block = await callOpenRouter(prompt, answers, blockKind);
      return NextResponse.json({ block });
    } catch (orErr) {
      console.error("OpenRouter fallback failed:", orErr);
    }

    // 3. Both failed
    return NextResponse.json(
      { error: "AI služba není dostupná. Zkus to prosím později." },
      { status: 502 }
    );
  } catch (err) {
    console.error("Block API critical error:", err);
    return NextResponse.json(
      { error: "AI služba není dostupná. Zkus to prosím později." },
      { status: 502 }
    );
  }
}
