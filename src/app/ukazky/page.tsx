import type { Metadata } from "next";
import Nav from "@/components/Nav";
import AppGrid from "@/components/AppGrid";
import { Footer } from "@piskacek/ui";

export const metadata: Metadata = {
  title: "Ukázky — šest aplikací, které běží | Petr Piskáček",
  description:
    "Ne mockupy. Šest reálných aplikací, které si můžeš otevřít právě teď — e-mailový agent, AI konzultant, generátor UI, databáze českého rapu, smluvní asistent a výuka terminálu.",
  openGraph: {
    title: "Ukázky — šest aplikací, které běží",
    description:
      "Každá aplikace níž je live. Otevři si kteroukoliv a zkoušej. Když to nefunguje, nemám co prodávat.",
  },
};

export default async function UkazkyPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const rawToken = params.openclaw_portal;
  const portalToken = Array.isArray(rawToken) ? rawToken[0] : rawToken;

  return (
    <main className="relative">
      <Nav />

      {/* HERO */}
      <section className="relative px-5 pb-12 pt-32 md:pt-40">
        <div className="container-narrow text-center">
          <p className="eyebrow mb-5" style={{ color: "var(--gold)" }}>
            Ne mockupy
          </p>

          <h1
            className="headline-xl mb-6 font-light tracking-tight"
            style={{ color: "var(--text-primary)" }}
          >
            Šest věcí,
            <br />
            <span className="text-gradient-gold">co fakt běží.</span>
          </h1>

          <p
            className="mx-auto max-w-xl text-base leading-relaxed md:text-lg"
            style={{ color: "var(--text-secondary)" }}
          >
            Každá aplikace níž je live. Otevři si kteroukoliv a zkoušej.
            Když to nefunguje, nemám co prodávat.
          </p>

          <div
            className="mx-auto mt-12 grid max-w-lg grid-cols-3 gap-4 border-t pt-8"
            style={{ borderColor: "var(--border)" }}
          >
            {[
              ["6", "aplikací v provozu"],
              ["47", "projektů postaveno"],
              ["2 426", "commitů"],
            ].map(([v, l]) => (
              <div key={l} className="text-center">
                <div className="text-2xl font-light tracking-tight md:text-3xl" style={{ color: "var(--gold)" }}>
                  {v}
                </div>
                <div className="mt-1 text-[11px] leading-tight md:text-xs" style={{ color: "var(--text-muted)" }}>
                  {l}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* APLIKACE */}
      <AppGrid portalToken={portalToken} />

      {/* CTA */}
      <section className="section-apple">
        <div className="container-narrow text-center">
          <h2
            className="text-3xl font-light tracking-tight md:text-4xl"
            style={{ color: "var(--text-primary)" }}
          >
            Tohle si můžeš nechat postavit.
          </h2>
          <p className="mx-auto mt-4 max-w-md text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>
            Každá z těch aplikací vznikla z konkrétní bolesti. Řekni mi,
            co děláš pořád dokola ty — a podívám se, jestli se to dá zautomatizovat.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href="/cenik" className="btn-apple btn-apple-primary w-full sm:w-auto">
              Podívat se na ceny
            </a>
            <a
              href="mailto:info@petrpiskacek.cz?subject=Co%20mi%20žere%20čas"
              className="btn-apple btn-apple-secondary w-full sm:w-auto"
            >
              Napsat, co mě štve
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
