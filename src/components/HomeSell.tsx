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
          <p className="eyebrow">A co ty?</p>
          <h2
            className="text-4xl font-light leading-tight tracking-tight md:text-5xl lg:text-6xl"
            style={{ color: "var(--text-primary)" }}
          >
            Co žere hodiny
            <br />
            <span className="text-gradient-gold">tobě?</span>
          </h2>
          <p
            className="mx-auto mt-6 max-w-xl text-base leading-relaxed md:text-lg"
            style={{ color: "var(--text-secondary)" }}
          >
            Každá z těch aplikací výš vznikla z konkrétní bolesti. Někdo trávil dvě hodiny
            denně tříděním e-mailů, někdo opisováním smluv. Řekni mi, co děláš pořád
            dokola ty — a postavím ti nástroj, který to dělá místo tebe.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/ai-worker"
              className="btn-apple btn-apple-primary w-full sm:w-auto"
              onClick={() =>
                trackEvent("click_cta", { cta: "home_ai_worker", location: "services" })
              }
            >
              Chci to taky
            </Link>
            <a
              href="mailto:info@petrpiskacek.cz"
              className="btn-apple btn-apple-secondary w-full sm:w-auto"
              onClick={() =>
                trackEvent("click_cta", { cta: "home_email", location: "services" })
              }
            >
              Napsat, co mě štve
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
