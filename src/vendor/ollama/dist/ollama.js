/**
 * @piskacek/ollama — jediný zdroj pravdy pro Ollama Cloud volání.
 *
 * AUTORITA: tenhle soubor se edituje jen tady. Weby dostávají vendored kopii
 * (src/vendor/ollama/) přes `node tools/sync-vendor-ollama.js`.
 *
 * ⚠️ KRITICKÉ — proč tenhle balík existuje:
 * deepseek-v4.1-flash (a další thinking modely na Ollama Cloud) mají DEFAULTNĚ
 * zapnutý chain-of-thought. U delších promptů model utopí CELÝ token budget
 * v "thinking" a vrátí PRÁZDNÝ content s finish_reason/done_reason: "length".
 * Navenek to vypadá jako výpadek serveru, ale je to ticho modelu.
 *
 * Tuhle past jsme potkali 2× (Highfive handover 6. 10. 2026, Flash UI 10. 10. 2026),
 * protože každý projekt měl vlastní kopii klienta. Proto je vypnutí CoT tady
 * ZABUDOVANÉ jako default a nikdy se nesmí odstranit.
 *
 *   - OpenAI-compat /v1/chat/completions → reasoning_effort: "none"
 *   - nativní /api/chat                 → think: false
 */
// ─── Konfigurace ──────────────────────────────────────────────────────
export const OLLAMA_HOST = "https://ollama.com";
export const OPENAI_COMPAT_URL = `${OLLAMA_HOST}/v1/chat/completions`;
export const NATIVE_CHAT_URL = `${OLLAMA_HOST}/api/chat`;
/** Výchozí model. Override přes env OLLAMA_MODEL. */
export function defaultModel() {
    return process.env.OLLAMA_MODEL || "deepseek-v4.1-flash";
}
export class OllamaApiError extends Error {
    status;
    responseText;
    constructor(message, status, responseText) {
        super(message);
        this.status = status;
        this.responseText = responseText;
        this.name = "OllamaApiError";
    }
}
// ─── Interní helpery ──────────────────────────────────────────────
/** Z normálního base URL udělá nativní /api/chat endpoint. */
function buildNativeUrl(baseUrl) {
    const n = baseUrl.replace(/\/$/, "");
    if (n.endsWith("/api/chat"))
        return n;
    if (n.endsWith("/api"))
        return `${n}/chat`;
    return `${n}/api/chat`;
}
// ─── Interní helpery ──────────────────────────────────────────────
/**
 * Vrátí API klíč, nebo prázdný string, když není k dispozici.
 * Server, který klíč vyžaduje, vrátí 401 a chybu zřetelně uvidíme.
 * (Dřív se házelo před requestem — to rozbíjelo testy s mock fetch.)
 */
export function resolveKey(explicit) {
    return explicit || process.env.OLLAMA_API_KEY || "";
}
function buildBody(o) {
    const body = {
        model: o.model || defaultModel(),
        messages: o.messages,
        stream: o.stream ?? false,
        // 🔒 Zabudované vypnutí CoT. Nepřepisovat.
        reasoning_effort: o.reasoning_effort ?? "none",
    };
    if (o.temperature !== undefined)
        body.temperature = o.temperature;
    if (o.max_tokens !== undefined)
        body.max_tokens = o.max_tokens;
    if (o.response_format)
        body.response_format = o.response_format;
    return body;
}
async function readJson(res, label) {
    const text = await res.text().catch(() => "");
    if (!res.ok) {
        throw new OllamaApiError(`${label} vrátila ${res.status}`, res.status, text);
    }
    try {
        return JSON.parse(text);
    }
    catch {
        throw new OllamaApiError(`${label} nevrátila platný JSON`, res.status, text);
    }
}
function extractUsage(data) {
    const u = data.usage;
    if (u)
        return u;
    const prompt = data.prompt_eval_count ?? undefined;
    const completion = data.eval_count ?? undefined;
    if (prompt !== undefined || completion !== undefined) {
        return {
            prompt_tokens: prompt,
            completion_tokens: completion,
            total_tokens: (prompt ?? 0) + (completion ?? 0),
        };
    }
    return undefined;
}
// ─── Veřejné API ──────────────────────────────────────────────────────
/**
 * OpenAI-kompatibilní endpoint (/v1/chat/completions).
 * Používá reasoning_effort:"none" pro vypnutí chain-of-thought.
 */
export async function chatCompletion(options) {
    const key = resolveKey(options.apiKey);
    const body = buildBody(options);
    // Přenes libovolné další optiony (např. specifické pro model), ale nepřepisuj známá pole.
    for (const [k, v] of Object.entries(options)) {
        if (![
            "model", "messages", "temperature", "max_tokens", "stream",
            "response_format", "reasoning_effort", "signal", "apiKey",
        ].includes(k)) {
            body[k] = v;
        }
    }
    const res = await fetch(OPENAI_COMPAT_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
        body: JSON.stringify(body),
        signal: options.signal,
    });
    const data = await readJson(res, "Ollama");
    const choices = data.choices;
    const content = choices?.[0]?.message?.content ||
        (data.message?.content ?? "");
    return { content, usage: extractUsage(data), raw: data };
}
/**
 * Nativní endpoint (/api/chat).
 * Používá think:false pro vypnutí chain-of-thought.
 */
export async function chatNative(options) {
    const key = resolveKey(options.apiKey);
    const endpoint = options.baseUrl ? buildNativeUrl(options.baseUrl) : NATIVE_CHAT_URL;
    const body = {
        model: options.model || defaultModel(),
        messages: options.messages,
        stream: options.stream ?? false,
        // 🔒 Zabudované vypnutí thinking. Nepřepisovat.
        think: options.think ?? false,
        options: {
            temperature: options.temperature ?? 0.3,
            ...(options.max_tokens !== undefined ? { num_predict: options.max_tokens } : {}),
            ...(options.nativeOptions ?? {}),
        },
    };
    const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
        body: JSON.stringify(body),
        signal: options.signal,
    });
    const data = await readJson(res, "Ollama");
    const message = data.message;
    return { content: message?.content ?? "", usage: extractUsage(data), raw: data };
}
/**
 * Vytáhne nejvzdálenější vybalancovaný JSON objekt/pole z textu.
 * Zvládne i markdown fences a prose okolo.
 */
export function extractJson(raw) {
    const cleaned = raw.replace(/^```(?:json)?\s*/, "").replace(/\s*```\s*$/, "").trim();
    try {
        return JSON.parse(cleaned);
    }
    catch {
        // pokračuj na balanced scan
    }
    let depth = 0;
    let start = -1;
    let inString = false;
    let escape = false;
    for (let i = 0; i < cleaned.length; i++) {
        const ch = cleaned[i];
        if (inString) {
            if (escape) {
                escape = false;
                continue;
            }
            if (ch === "\\") {
                escape = true;
                continue;
            }
            if (ch === '"')
                inString = false;
            continue;
        }
        if (ch === '"') {
            inString = true;
            continue;
        }
        if (ch === "{" || ch === "[") {
            if (depth === 0)
                start = i;
            depth++;
            continue;
        }
        if (ch === "}" || ch === "]") {
            depth--;
            if (depth === 0 && start !== -1) {
                const candidate = cleaned.slice(start, i + 1);
                try {
                    return JSON.parse(candidate);
                }
                catch {
                    start = -1;
                }
            }
            continue;
        }
    }
    throw new OllamaApiError("V odpovědi modelu nebyl nalezen validní JSON");
}
//# sourceMappingURL=ollama.js.map