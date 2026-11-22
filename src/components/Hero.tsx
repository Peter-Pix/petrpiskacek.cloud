"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { trackEvent } from "@/lib/track";

// Rotující výroky — krátké, sebevědomé, bez klišé
const ROTATING_QUOTES = [
  "Sny jsou kód.",
  "To podstatné.",
  "Vyšší úroveň.",
  "Rychle s duší.",
];

// Reálné důkazy — čísla, která jdou ověřit
const PROOF = [
  { value: "6", label: "běžících aplikací" },
  { value: "1 194", label: "entit v databázi" },
  { value: "24/7", label: "bez výpadku" },
];

export default function Hero() {
  const [quoteText, setQuoteText] = useState("");
  const [quoteVisible, setQuoteVisible] = useState(true);

  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const quoteIdxRef = useRef(0);
  const quoteCharRef = useRef(0);
  const cancelledRef = useRef(false);

  useEffect(() => {
    cancelledRef.current = false;

    const startQuoteTyping = () => {
      if (cancelledRef.current) return;
      const text = ROTATING_QUOTES[quoteIdxRef.current];
      quoteCharRef.current = 0;
      setQuoteText("");
      setQuoteVisible(true);

      const typeChar = () => {
        if (cancelledRef.current) return;
        if (quoteCharRef.current < text.length) {
          setQuoteText(text.slice(0, quoteCharRef.current + 1));
          quoteCharRef.current++;
          // Pomalejší psaní — rychlé animace vypadají levně
          const delay = text[quoteCharRef.current - 1] === " " ? 140 : 110;
          timeoutRef.current = setTimeout(typeChar, delay);
        } else {
          timeoutRef.current = setTimeout(doBlink, 3200);
        }
      };

      timeoutRef.current = setTimeout(typeChar, 600);
    };

    const doBlink = () => {
      if (cancelledRef.current) return;
      let blinkCount = 0;
      const blink = () => {
        if (cancelledRef.current) return;
        if (blinkCount >= 4) {
          setQuoteVisible(false);
          timeoutRef.current = setTimeout(() => {
            if (cancelledRef.current) return;
            quoteIdxRef.current = (quoteIdxRef.current + 1) % ROTATING_QUOTES.length;
            timeoutRef.current = setTimeout(startQuoteTyping, 1000);
          }, 1200);
          return;
        }
        setQuoteVisible((v) => !v);
        blinkCount++;
        timeoutRef.current = setTimeout(blink, 380);
      };
      blink();
    };

    timeoutRef.current = setTimeout(startQuoteTyping, 600);

    return () => {
      cancelledRef.current = true;
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  return (
    <section className="hero-bg relative flex min-h-[100svh] flex-col items-center justify-center px-5 pb-16 pt-24 text-center">
      <div className="hero-grid" aria-hidden="true" />

      <div className="container-narrow relative z-10">
        <p
          className="eyebrow mb-5 animate-fade-in-up"
          style={{ color: "var(--gold)" }}
        >
          AI infrastruktura · Praha
        </p>

        <h1
          className="headline-xl mb-5"
          style={{
            minHeight: "1.3em",
            transition: "opacity 1.1s ease, filter 1.1s ease",
            opacity: quoteVisible ? 1 : 0,
            filter: quoteVisible ? "blur(0)" : "blur(10px)",
          }}
        >
          <span>{quoteText}</span>
          {quoteVisible && <span className="terminal-cursor" />}
        </h1>

        <p
          className="subhead mx-auto mb-4 max-w-xl animate-fade-in-up"
          style={{ animationDelay: "0.3s" }}
        >
          Stavím AI systémy, které pracují samy. Ne sliby — běžící aplikace.
        </p>

        <p
          className="mx-auto mb-10 max-w-md text-sm animate-fade-in-up"
          style={{ animationDelay: "0.35s", color: "var(--text-muted)" }}
        >
          Každá aplikace níž je live. Můžeš si ji otevřít právě teď.
        </p>

        <div
          className="flex flex-col items-center justify-center gap-3 animate-fade-in-up sm:flex-row"
          style={{ animationDelay: "0.45s" }}
        >
          <Link
            href="/ai-worker"
            className="btn-apple btn-apple-primary w-full sm:w-auto"
            onClick={() =>
              trackEvent("click_cta", { cta: "hero_ai_worker", location: "hero" })
            }
          >
            Chci AI pracovníka
          </Link>
          <a
            href="#apps"
            className="btn-apple btn-apple-secondary w-full sm:w-auto"
            onClick={() =>
              trackEvent("click_cta", { cta: "hero_apps", location: "hero" })
            }
          >
            Prohlédnout aplikace
          </a>
        </div>

        {/* Důkaz — tři čísla, ne sliby */}
        <div
          className="mx-auto mt-14 grid max-w-lg grid-cols-3 gap-4 border-t pt-8 animate-fade-in-up"
          style={{ borderColor: "var(--border)", animationDelay: "0.6s" }}
        >
          {PROOF.map(({ value, label }) => (
            <div key={label} className="text-center">
              <div
                className="text-2xl font-light tracking-tight md:text-3xl"
                style={{ color: "var(--gold)" }}
              >
                {value}
              </div>
              <div
                className="mt-1 text-[11px] leading-tight md:text-xs"
                style={{ color: "var(--text-muted)" }}
              >
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll hint */}
      <a
        href="#apps"
        aria-label="Přejít na aplikace"
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 opacity-40 transition-opacity hover:opacity-80"
        style={{ color: "var(--text-muted)" }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </a>
    </section>
  );
}
