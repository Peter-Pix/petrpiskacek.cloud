"use client";

import Link from "next/link";
import { trackEvent } from "@/lib/track";

/** Závěrečná výzva: z důkazů na .cloud k spolupráci na .cz. */
export default function HomeSell() {
  return (
    <section className="section-apple border-t" style={{ borderColor: "var(--border)" }}>
      <div className="container-apple">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">A co tvůj projekt?</p>
          <h2 className="headline-lg mt-5">
            Chceš podobný nástroj pro svůj byznys?
          </h2>
          <p className="subhead mx-auto mt-6 max-w-2xl">
            Každý z těchto projektů vznikl z konkrétního problému. Na petrpiskacek.cz probereme,
            co má smysl postavit pro tebe — bez zbytečných slibů.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="https://petrpiskacek.cz/#contact"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-apple btn-apple-primary w-full sm:w-auto"
              onClick={() => trackEvent("click_cta", { cta: "contact_cz", location: "closing" })}
            >
              Probrat můj projekt →
            </a>
            <Link
              href="/challenge"
              className="btn-apple btn-apple-secondary w-full sm:w-auto"
              onClick={() => trackEvent("click_cta", { cta: "sparring", location: "closing" })}
            >
              Nejdřív vyzkoušet Sparring
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
