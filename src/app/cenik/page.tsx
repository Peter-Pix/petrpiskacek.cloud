import type { Metadata } from "next";
import Nav from "@/components/Nav";
import PricingCards from "@/components/PricingCards";
import PricingFaq from "@/components/PricingFaq";
import { Footer } from "@piskacek/ui";

export const metadata: Metadata = {
  title: "Ceník — AI nástroje na míru | Petr Piskáček",
  description:
    "Tři produkty, jasné ceny, žádné rozpětí. Audit od 1 970 Kč, Startér 8 790 Kč, Firemní 24 970 Kč. Zaváděcí ceny do 31. prosince.",
  openGraph: {
    title: "Ceník — AI nástroje na míru",
    description:
      "Audit, Startér, Firemní. Běžné ceny přeškrtnuté, zaváděcí ceny do konce roku. Co ušetříš, vidíš hned.",
  },
};

export default function CenikPage() {
  return (
    <main className="relative">
      <Nav />

      {/* HERO */}
      <section className="relative px-5 pb-8 pt-32 md:pt-40">
        <div className="container-narrow text-center">
          <p className="eyebrow mb-5" style={{ color: "var(--gold)" }}>
            Zaváděcí ceny · do 31. prosince
          </p>

          <h1
            className="headline-xl mb-6 font-light tracking-tight"
            style={{ color: "var(--text-primary)" }}
          >
            Tři věci.
            <br />
            <span className="text-gradient-gold">Žádné rozpětí.</span>
          </h1>

          <p
            className="mx-auto max-w-xl text-base leading-relaxed md:text-lg"
            style={{ color: "var(--text-secondary)" }}
          >
            Otevírám kapacitu na zimu. Beru prvních pět zakázek za zaváděcí ceny,
            protože potřebuju reálné case studies. Ty dostaneš nižší cenu,
            já dostanu referenci, o kterou se můžu opřít.
          </p>

          <p className="mt-4 text-sm" style={{ color: "var(--text-muted)" }}>
            Od ledna jdu na běžné ceny.
          </p>
        </div>
      </section>

      {/* PRODUKTY */}
      <section className="px-5 pb-16 pt-10">
        <div className="container-apple">
          <PricingCards />
        </div>
      </section>

      {/* RETAINER */}
      <section className="section-apple" style={{ paddingTop: "2rem", paddingBottom: "2rem" }}>
        <div className="container-apple">
          <div className="mx-auto max-w-xl text-center">
            <p className="eyebrow">A pak</p>
            <h2
              className="mt-3 text-2xl font-light tracking-tight md:text-3xl"
              style={{ color: "var(--text-primary)" }}
            >
              Ať to běží i za půl roku.
            </h2>
            <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              OpenClaw se mění každý týden. Integrace se rozbíjí. Přicházejí záplaty.
              Buď to řešíš ty po večerech, nebo to řeším já za paušál.
            </p>
          </div>

          <div className="mx-auto mt-10 grid max-w-3xl gap-5 md:grid-cols-2">
            <div className="bento-item flex flex-col">
              <div className="flex items-baseline justify-between gap-2">
                <p className="eyebrow">Klid</p>
                <div className="text-xl font-light" style={{ color: "var(--text-primary)" }}>
                  2 490 <span className="text-xs" style={{ color: "var(--text-muted)" }}>Kč / měs.</span>
                </div>
              </div>
              <p className="mt-3 flex-1 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                Dohlížím, aktualizuju, záplatuju. Každý měsíc ti pošlu, kolik hodin ti to vrátilo.
              </p>
              <p className="mt-4 text-xs" style={{ color: "var(--text-muted)" }}>Jeden agent</p>
            </div>

            <div className="bento-item flex flex-col" style={{ borderColor: "var(--gold)" }}>
              <div className="flex items-baseline justify-between gap-2">
                <p className="eyebrow">Růst</p>
                <div className="text-xl font-light" style={{ color: "var(--text-primary)" }}>
                  4 970 <span className="text-xs" style={{ color: "var(--text-muted)" }}>Kč / měs.</span>
                </div>
              </div>
              <p className="mt-3 flex-1 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                Všechno z Klidu, plus ladění workflow a nové integrace do čtyř hodin měsíčně.
                Jednou za čtvrt roku revize.
              </p>
              <p className="mt-4 text-xs" style={{ color: "var(--text-muted)" }}>Tým nebo víc agentů</p>
            </div>
          </div>

          <p className="mx-auto mt-6 max-w-xl text-center text-xs" style={{ color: "var(--text-muted)" }}>
            Bez paušálu to jde taky. Ale pak si zaplatíš hodinově, až se něco rozbije — a to
            je vždycky dražší než prevence.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-apple" style={{ paddingTop: "2rem" }}>
        <div className="container-apple">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Než se zeptáš</p>
            <h2
              className="mt-3 text-3xl font-light tracking-tight md:text-4xl"
              style={{ color: "var(--text-primary)" }}
            >
              Čtyři věci, co lidi zajímá
            </h2>
          </div>
          <div className="mx-auto mt-10 max-w-2xl">
            <PricingFaq />
          </div>
        </div>
      </section>

      {/* ZÁVĚREČNÉ CTA */}
      <section className="section-apple">
        <div className="container-narrow text-center">
          <h2
            className="text-3xl font-light tracking-tight md:text-4xl"
            style={{ color: "var(--text-primary)" }}
          >
            Nevíš, co si vybrat?
          </h2>
          <p className="mx-auto mt-4 max-w-md text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>
            Napiš mi, co tě v práci nejvíc sere. Za patnáct minut ti řeknu,
            jestli se to vyplatí automatizovat — a když ne, řeknu to taky.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="mailto:info@petrpiskacek.cz?subject=AI%20—%20co%20mi%20žere%20čas"
              className="btn-apple btn-apple-primary w-full sm:w-auto"
            >
              Napsat mi
            </a>
            <a href="/ukazky" className="btn-apple btn-apple-secondary w-full sm:w-auto">
              Nejdřív se podívat, co umí
            </a>
          </div>
          <p className="mt-6 text-xs" style={{ color: "var(--text-muted)" }}>
            Neúčtuju si to. A když se rozhodneš nejít do toho, nic se neděje.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
