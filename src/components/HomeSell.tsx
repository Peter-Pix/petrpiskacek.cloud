"use client";

import Link from "next/link";
import { trackEvent } from "@/lib/track";

/**
 * HomeSell — prodejní blok homepage.
 * Client komponenta, protože nese trackované CTA (GA4 eventy).
 */
export default function HomeSell() {
  return (
    <section className="section-apple">
      <div className="container-apple">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">Ne jen demo</p>
          <h2
            className="text-4xl font-light leading-tight tracking-tight md:text-5xl lg:text-6xl"
            style={{ color: "var(--text-primary)" }}
          >
            Tohle si můžeš nechat
            <br />
            <span className="text-gradient-gold">postavit taky.</span>
          </h2>
          <p
            className="mx-auto mt-6 max-w-xl text-base leading-relaxed md:text-lg"
            style={{ color: "var(--text-secondary)" }}
          >
            Každá aplikace výš vznikla proto, že někdo potřeboval ušetřit hodiny.
            Řekni mi, co žere tobě, a postavím ti agenta, který to udělá za tebe.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/ai-worker"
              className="btn-apple btn-apple-primary w-full sm:w-auto"
              onClick={() =>
                trackEvent("click_cta", { cta: "home_ai_worker", location: "services" })
              }
            >
              Chci AI pracovníka
            </Link>
            <a
              href="mailto:info@petrpiskacek.cz"
              className="btn-apple btn-apple-secondary w-full sm:w-auto"
              onClick={() =>
                trackEvent("click_cta", { cta: "home_email", location: "services" })
              }
            >
              Napsat mi
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
