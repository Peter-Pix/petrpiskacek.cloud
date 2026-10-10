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
export declare const OLLAMA_HOST = "https://ollama.com";
export declare const OPENAI_COMPAT_URL = "https://ollama.com/v1/chat/completions";
export declare const NATIVE_CHAT_URL = "https://ollama.com/api/chat";
/** Výchozí model. Override přes env OLLAMA_MODEL. */
export declare function defaultModel(): string;
export type Role = "system" | "user" | "assistant";
export interface ChatMessage {
    role: Role;
    content: string;
    images?: string[];
}
export type ReasoningEffort = "none" | "low" | "medium" | "high";
export interface ChatOptions {
    model?: string;
    messages: ChatMessage[];
    temperature?: number;
    /** Pro delší generace (HTML) držet ≥ 8000, aby se vešel i delší výstup. */
    max_tokens?: number;
    stream?: boolean;
    response_format?: {
        type: "json_object";
    };
    /**
     * Vypne chain-of-thought. Default "none" — NIKDY neměnit bez vážného důvodu.
     * Viz hlavička souboru.
     */
    reasoning_effort?: ReasoningEffort;
    signal?: AbortSignal;
    /** Volitelný API klíč. Když není, vezme se z process.env.OLLAMA_API_KEY. */
    apiKey?: string;
}
export interface ChatResult {
    content: string;
    usage?: {
        prompt_tokens?: number;
        completion_tokens?: number;
        total_tokens?: number;
    };
    /** Surová odpověď (pro debugging / testy). */
    raw?: unknown;
}
export declare class OllamaApiError extends Error {
    status?: number | undefined;
    responseText?: string | undefined;
    constructor(message: string, status?: number | undefined, responseText?: string | undefined);
}
/**
 * Vrátí API klíč, nebo prázdný string, když není k dispozici.
 * Server, který klíč vyžaduje, vrátí 401 a chybu zřetelně uvidíme.
 * (Dřív se házelo před requestem — to rozbíjelo testy s mock fetch.)
 */
export declare function resolveKey(explicit?: string): string;
/**
 * OpenAI-kompatibilní endpoint (/v1/chat/completions).
 * Používá reasoning_effort:"none" pro vypnutí chain-of-thought.
 */
export declare function chatCompletion(options: ChatOptions): Promise<ChatResult>;
/**
 * Nativní endpoint (/api/chat).
 * Používá think:false pro vypnutí chain-of-thought.
 */
export declare function chatNative(options: ChatOptions & {
    /** Nativní Ollama volby (temperature, top_p, num_predict, num_ctx…). */
    nativeOptions?: Record<string, unknown>;
    /** Zda použít think (thinking). Default false — NIKDY neměnit bez vážného důvodu. */
    think?: boolean;
    /** Volitelný base URL (např. self-hosted Ollama). Default OLLAMA_HOST. */
    baseUrl?: string;
}): Promise<ChatResult>;
/**
 * Vytáhne nejvzdálenější vybalancovaný JSON objekt/pole z textu.
 * Zvládne i markdown fences a prose okolo.
 */
export declare function extractJson(raw: string): unknown;
//# sourceMappingURL=ollama.d.ts.map