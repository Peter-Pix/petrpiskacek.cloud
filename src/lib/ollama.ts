/**
 * Ollama klient — tenký adapter nad @piskacek/ollama (vendored).
 *
 * ⚠️ Logika (včetně KRITICKÉHO vypnutí chain-of-thought) žije v balíku
 * src/vendor/ollama/ (autorita: ecosystem-dashboard/packages/ollama).
 * Tady se jen zachovává původní signatura chatCompletion() pro volající kód,
 * aby se nemuselo měnit ani jedno volání v API routes.
 *
 * NEEDITUJ logiku tady — oprav ji v packages/ollama a spusť
 * `node tools/sync-vendor-ollama.js`.
 */
import {
  chatCompletion as pkgChatCompletion,
  OllamaApiError,
} from "@/vendor/ollama/dist/index.js";

export { OllamaApiError };

export interface ChatMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export interface ChatOptions {
  model?: string;
  messages: ChatMessage[];
  temperature?: number;
  max_tokens?: number;
  stream?: boolean;
  response_format?: { type: "json_object" };
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: any;
}

export interface ChatCompletionResponse {
  content: string;
  usage?: {
    prompt_tokens?: number;
    completion_tokens?: number;
    total_tokens?: number;
  };
}

export async function chatCompletion(options: ChatOptions): Promise<ChatCompletionResponse> {
  const { content, usage } = await pkgChatCompletion({
    model: options.model,
    messages: options.messages,
    temperature: options.temperature,
    max_tokens: options.max_tokens,
    stream: options.stream,
    response_format: options.response_format,
  });
  return { content, usage };
}
