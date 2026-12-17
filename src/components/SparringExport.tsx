"use client";

import { useState } from "react";
import { ArrowRightIcon, CheckIcon } from "./icons";
import { trackEvent } from "@/lib/track";

export type ExportBlock = {
  title: string;
  rows: [string, string][];
  expansion?: string;
};

export type ExportAnswer = { q: string; a: string };

/**
 * Závěrečný krok Sparringu: návštěvník si nechá poslat shrnutí návrhu
 * e-mailem (dokument i jako .txt příloha). Kopie jde i Petrovi —
 * takže z nadšeného nápadu je rovnou kontakt s kontextem.
 */
export default function SparringExport({
  prompt,
  answers,
  blocks,
}: {
  prompt: string;
  answers: ExportAnswer[];
  blocks: ExportBlock[];
}) {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "done">("idle");
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (state !== "idle") return;
    setState("busy");
    setError(null);
    try {
      const res = await fetch("/api/sparring/export", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, consent, prompt, answers, blocks, website }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Něco se pokazilo. Zkus to znovu.");
        setState("idle");
        return;
      }
      trackEvent("sparring_export", { has_consent: consent });
      setState("done");
    } catch {
      setError("Chyba spojení. Zkus to znovu.");
      setState("idle");
    }
  }

  if (state === "done") {
    return (
      <div className="rounded-2xl border p-6 text-center" style={{ borderColor: "var(--border)" }}>
        <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-gold/10 text-gold">
          <CheckIcon size={22} />
        </div>
        <h3 className="mt-4 text-lg font-semibold">Máš to ve schránce.</h3>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
          Poslal jsem ti shrnutí návrhu e-mailem — včetně textové přílohy, kterou si můžeš uložit.
          Kopie dorazila i mně, takže se ti k projektu můžu rovnou ozvat.
        </p>
        <a
          href="https://petrpiskacek.cz/?tema=AI%20agenti%20a%20autonomn%C3%AD%20syst%C3%A9my#contact"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-apple btn-apple-primary mt-6"
          onClick={() => trackEvent("click_cta", { cta: "build_with_petr", location: "sparring_done" })}
        >
          Chci to postavit s Petrem <ArrowRightIcon size={16} />
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="rounded-2xl border p-6" style={{ borderColor: "var(--border)" }}>
      <h3 className="text-center text-lg font-semibold">Nech si návrh poslat e-mailem</h3>
      <p className="mt-2 text-center text-sm" style={{ color: "var(--text-secondary)" }}>
        Hezké shrnutí tvého projektu — rovnou do schránky. A podívám se na něj i já.
      </p>
      <div className="mt-5 space-y-3">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="tvuj@email.cz"
          autoComplete="email"
          aria-label="E-mail"
          className="w-full rounded-xl border px-4 py-3 text-sm outline-none"
          style={{
            background: "var(--input-bg)",
            borderColor: "var(--input-border)",
            color: "var(--input-text)",
            caretColor: "var(--gold)",
          }}
        />
        <label className="flex items-start gap-2.5 text-left text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>
          <input
            type="checkbox"
            required
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--gold)]"
          />
          <span>
            Souhlasím, že mi Petr Piskáček pošle shrnutí návrhu e-mailem a může se mi k projektu ozvat.{" "}
            <a href="https://petrpiskacek.cz/gdpr" target="_blank" rel="noopener noreferrer" style={{ color: "var(--gold)" }}>
              Jak nakládám s údaji
            </a>
            .
          </span>
        </label>
        {/* Honeypot */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="export-website">Website</label>
          <input id="export-website" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
        </div>
        {error && <p className="text-sm" style={{ color: "#ef4444" }}>{error}</p>}
        <button
          type="submit"
          disabled={state === "busy"}
          className="w-full rounded-lg py-3 text-sm font-medium transition-all disabled:opacity-50"
          style={{ backgroundColor: "var(--gold)", color: "var(--text-inverse)" }}
        >
          {state === "busy" ? "Posílám…" : "Pošli mi shrnutí"}
        </button>
        <p className="text-center text-[11px]" style={{ color: "var(--text-muted)" }}>
          Žádný spam. Dostaneš přesně tohle shrnutí — nic navíc.
        </p>
      </div>
    </form>
  );
}
