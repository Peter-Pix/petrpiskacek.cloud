"use client";

import { trackEvent } from "@/lib/track";

const PROOF = [
  { value: "70+", label: "B2B leadů přes AI Worker" },
  { value: "10 350", label: "entit ve 4rap.cz" },
  { value: "Top 10", label: "na Googlu s AI agenty" },
];

export default function Hero() {
  return (
    <section className="hero-bg relative overflow-hidden px-5 pb-20 pt-32 sm:pb-24 sm:pt-36">
      <div className="hero-grid" aria-hidden="true" />
      <div className="container-apple relative z-10">
        <div className="max-w-4xl">
          <p className="eyebrow animate-fade-in-up" style={{ color: "var(--gold)" }}>
            Petr Piskáček · realizace a důkazy
          </p>
          <h1 className="headline-xl mt-6 !text-[clamp(2.8rem,7vw,5.8rem)]">
            Ne sliby. Funkční systémy, které jsem postavil.
          </h1>
          <p className="subhead mt-7 max-w-2xl">
            AI agenti, automatizace a datové platformy. Každý projekt řeší konkrétní problém —
            a můžeš si ho otevřít.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#case-studies"
              className="btn-apple btn-apple-primary w-full sm:w-auto"
              onClick={() => trackEvent("click_cta", { cta: "case_studies", location: "hero" })}
            >
              Prohlédnout případové studie
            </a>
            <a
              href="https://petrpiskacek.cz/#contact"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-apple btn-apple-secondary w-full sm:w-auto"
              onClick={() => trackEvent("click_cta", { cta: "contact_cz", location: "hero" })}
            >
              Chci něco podobného
            </a>
          </div>
        </div>

        <div className="mt-14 grid max-w-3xl grid-cols-3 gap-4 border-t pt-8" style={{ borderColor: "var(--border)" }}>
          {PROOF.map(({ value, label }) => (
            <div key={label}>
              <div className="text-2xl font-semibold tracking-tight md:text-4xl" style={{ color: "var(--gold)" }}>
                {value}
              </div>
              <div className="mt-2 text-[11px] leading-snug md:text-sm" style={{ color: "var(--text-muted)" }}>
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
