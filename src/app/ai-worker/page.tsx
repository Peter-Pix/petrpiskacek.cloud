import Nav from "@/components/Nav";
import TrackedCta from "@/components/TrackedCta";
import RoiCalculator from "@/components/RoiCalculator";
import JsonLd from "@/components/JsonLd";
import { Footer } from "@piskacek/ui";

export const metadata = {
  title: "Autonomní AI pracovník — Petr Pískaček",
  description: "Autonomní AI pracovník pro české firmy. Najde úspory, automatizuje rutinu, dokumentuje výsledky. Reálné case studies, ne sliby.",
};

export default function AiWorkerPage() {
  return (
    <main className="relative">
      <Nav />
      <JsonLd
        type="service"
        data={{
          offers: [
            { "@type": "Offer", name: "Audit & hardening", price: "2900", priceCurrency: "CZK" },
            { "@type": "Offer", name: "Start", price: "6900", priceCurrency: "CZK" },
            { "@type": "Offer", name: "Tým", price: "19900", priceCurrency: "CZK" },
            { "@type": "Offer", name: "Firemní", price: "49000", priceCurrency: "CZK" },
            {
              "@type": "Offer",
              name: "Správa — Standard",
              price: "2490",
              priceCurrency: "CZK",
              priceSpecification: {
                "@type": "UnitPriceSpecification",
                price: "2490",
                priceCurrency: "CZK",
                unitText: "MONTH",
              },
            },
            {
              "@type": "Offer",
              name: "Správa — Plus",
              price: "4990",
              priceCurrency: "CZK",
              priceSpecification: {
                "@type": "UnitPriceSpecification",
                price: "4990",
                priceCurrency: "CZK",
                unitText: "MONTH",
              },
            },
          ],
        }}
      />

      {/* HERO */}
      <section className="section-apple">
        <div className="container-apple">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow">Autonomní AI pracovník</p>
            <h1 className="headline-xl mt-4 font-light tracking-tight" style={{ color: "var(--text-primary)" }}>
              Váš tým nepotřebuje víc lidí.
              <br />
              <span className="text-gradient-gold">Potřebuje AI pracovníka.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              Nasazuju autonomní AI agenty, kteří převezmou repetitivní práci — data, reporting, emaily, obsah.
              Ne prodávání slibů: ukážu reálné výsledky, které systém už vyprodukoval.
              Nasazení od 6 900 Kč. Správa od 2 490 Kč měsíčně.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <TrackedCta
                href="mailto:info@petrpiskacek.cz?subject=AI%20Worker%20—%20demo"
                eventName="click_cta"
                params={{ cta: "ai_worker_demo", location: "hero" }}
              >
                Domluvit 20minutové demo
              </TrackedCta>
              <TrackedCta
                href="#roi"
                eventName="click_cta"
                params={{ cta: "ai_worker_roi", location: "hero" }}
                variant="secondary"
              >
                Spočítat si úsporu
              </TrackedCta>
            </div>
          </div>
        </div>
      </section>

      {/* DŮKAZ — case studies */}
      <section className="section-apple" style={{ paddingTop: "4rem" }}>
        <div className="container-apple">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Reálné výsledky</p>
            <h2 className="text-4xl font-light tracking-tight md:text-5xl" style={{ color: "var(--text-primary)" }}>
              Ne sliby. Vyzkoušené.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Case study 1 — Sovereign OS */}
            <div className="bento-item">
              <p className="eyebrow">Autonomní AI tým</p>
              <h3 className="mt-2 text-2xl font-light">50 firem v 13 sektorech</h3>
              <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                Sovereign OS — tým AI agentů (Scout, Strategist, Spine) reálně běžel a vygeneroval
                50 kvalifikovaných B2B leadů napříč 13 sektory, každý se strukturovanou analýzou bolesti.
              </p>
              <div className="mt-4 flex gap-3 text-sm">
                <span className="rounded-full px-3 py-1" style={{ background: "var(--accent-soft)", color: "var(--accent)" }}>50 firem</span>
                <span className="rounded-full px-3 py-1" style={{ background: "var(--accent-soft)", color: "var(--accent)" }}>13 sektorů</span>
              </div>
            </div>

            {/* Case study 2 — 4rap */}
            <div className="bento-item">
              <p className="eyebrow">Datová platforma</p>
              <h3 className="mt-2 text-2xl">1 194 entit, 4 379 vazeb</h3>
              <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                Postavil jsem 4rap.cz — propojenou databázi české rapové scény. Knowledge graph,
                automatizovaný pipeline, reálný organický provoz z Google. Ukázka schopnosti stavět datové produkty.
              </p>
              <div className="mt-4 flex gap-3 text-sm">
                <span className="rounded-full px-3 py-1" style={{ background: "var(--accent-soft)", color: "var(--accent)" }}>280 rapperů</span>
                <span className="rounded-full px-3 py-1" style={{ background: "var(--accent-soft)", color: "var(--accent)" }}>604 alb</span>
                <span className="rounded-full px-3 py-1" style={{ background: "var(--accent-soft)", color: "var(--accent)" }}>organic</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* JAK TO FUNGUJE */}
      <section className="section-apple" style={{ paddingTop: "4rem" }}>
        <div className="container-apple">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Proces</p>
            <h2 className="text-4xl font-light tracking-tight md:text-5xl" style={{ color: "var(--text-primary)" }}>
              Od analýzy k běhu za 4 týdny
            </h2>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["01", "Analýza", "Identifikuju repetitivní proces, který žere hodiny."],
              ["02", "Nasazení", "AI worker se naučí vaše data a workflow."],
              ["03", "Běh", "Agent běží na pozadí, reportuje výsledky."],
              ["04", "Škálování", "Automatizace se rozšíří na další procesy."],
            ].map(([num, title, desc]) => (
              <div key={num} className="bento-item">
                <div className="text-3xl font-light text-gradient-gold">{num}</div>
                <h3 className="mt-2 text-xl">{title}</h3>
                <p className="mt-2 text-sm" style={{ color: "var(--text-secondary)" }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ROI KALKULAČKA */}
      <section id="roi" className="section-apple" style={{ paddingTop: "4rem" }}>
        <div className="container-apple">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Kalkulačka úspory</p>
            <h2 className="text-4xl font-light tracking-tight md:text-5xl" style={{ color: "var(--text-primary)" }}>
              Kolik vaše firma ztrácí na rutině?
            </h2>
            <p className="mt-4 text-lg" style={{ color: "var(--text-secondary)" }}>
              Vyplňte svá čísla a zjistíte, kolik AI Worker ušetří. Žádný závazek.
            </p>
          </div>
          <div className="mt-10">
            <RoiCalculator />
          </div>
        </div>
      </section>

      {/* CENÍK */}
      <section id="cenik" className="section-apple" style={{ paddingTop: "4rem" }}>
        <div className="container-apple">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Ceník</p>
            <h2 className="text-4xl font-light tracking-tight md:text-5xl" style={{ color: "var(--text-primary)" }}>
              Jedna cena. Žádné rozpětí.
            </h2>
            <p className="mt-4 text-lg" style={{ color: "var(--text-secondary)" }}>
              Prodávám výsledek, ne hodiny. Všechny ceny jsou veřejné — včetně měsíční správy.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                name: "Audit & hardening",
                price: "2 900 Kč",
                unit: "jednorázově",
                desc: "Už máte OpenClaw? Zkontroluju konfiguraci, oprávnění, secrets a sandbox. Dostanete report a opravím, co je potřeba.",
                cta: "Chci audit",
                subject: "Audit AI agenta",
                highlight: false,
              },
              {
                name: "Start",
                price: "6 900 Kč",
                unit: "jednorázově",
                desc: "Vzdálené nasazení, 1 agent, 2 integrace (e-mail + kalendář nebo Telegram), hardening, 14 dní podpory.",
                cta: "Chci Start",
                subject: "AI Worker — Start",
                highlight: true,
              },
              {
                name: "Tým",
                price: "19 900 Kč",
                unit: "jednorázově",
                desc: "Multi-user agent pro 3–10 lidí, napojení na CRM nebo účetnictví, dokumentace, školení 2 h, 30 dní podpory.",
                cta: "Chci Tým",
                subject: "AI Worker — Tým",
                highlight: false,
              },
              {
                name: "Firemní",
                price: "od 49 000 Kč",
                unit: "dle rozsahu",
                desc: "Audit procesů, 3–5 workflow na míru, integrace do interních systémů, SLA, 60 dní podpory.",
                cta: "Chci nabídku",
                subject: "AI Worker — Firemní",
                highlight: false,
              },
            ].map((tier) => (
              <div
                key={tier.name}
                className="bento-item flex flex-col"
                style={tier.highlight ? { borderColor: "var(--accent)", background: "var(--accent-soft)" } : undefined}
              >
                <p className="eyebrow">{tier.name}</p>
                <div className="mt-3 text-3xl font-light" style={{ color: tier.highlight ? "var(--accent)" : "var(--text-primary)" }}>
                  {tier.price}
                </div>
                <div className="text-sm" style={{ color: "var(--text-muted)" }}>{tier.unit}</div>
                <p className="mt-3 flex-1 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>{tier.desc}</p>
                <div className="mt-5">
                  <TrackedCta
                    href={`mailto:info@petrpiskacek.cz?subject=${encodeURIComponent(tier.subject)}`}
                    eventName="click_cta"
                    params={{ cta: `pricing_${tier.name}`, location: "pricing" }}
                    variant={tier.highlight ? "primary" : "secondary"}
                  >
                    {tier.cta}
                  </TrackedCta>
                </div>
              </div>
            ))}
          </div>

          {/* RETAINER — veřejný */}
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {[
              {
                name: "Správa — Standard",
                price: "2 490 Kč",
                desc: "Monitoring, aktualizace, bezpečnostní patche, měsíční report co agent ušetřil, prioritní kanál.",
              },
              {
                name: "Správa — Plus",
                price: "4 990 Kč",
                desc: "Vše ze Standard + ladění workflow, nové integrace do 4 h/měs, kvartální revize nastavení.",
              },
            ].map((r) => (
              <div key={r.name} className="bento-item">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="eyebrow">{r.name}</p>
                  <div className="text-xl font-light" style={{ color: "var(--text-primary)" }}>
                    {r.price} <span className="text-sm" style={{ color: "var(--text-muted)" }}>/ měsíc</span>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>{r.desc}</p>
              </div>
            ))}
          </div>

          <p className="mx-auto mt-8 max-w-2xl text-center text-sm" style={{ color: "var(--text-muted)" }}>
            Ceny jsou finální pro OSVČ a firmy bez DPH na vstupu. Hardware není zahrnutý — doporučuji Mac mini
            nebo VPS (~300 Kč/měs). API náklady hradíte přímo poskytovateli, obvykle 300–1 500 Kč/měs při běžném použití.
          </p>
        </div>
      </section>

      {/* GARANCE */}
      <section className="section-apple" style={{ paddingTop: "3rem" }}>
        <div className="container-apple">
          <div className="mx-auto max-w-3xl bento-item text-center">
            <p className="eyebrow">Garance</p>
            <h3 className="mt-3 text-2xl font-light" style={{ color: "var(--text-primary)" }}>
              14 dní. Nefunguje? Vracím peníze.
            </h3>
            <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              Bez podmínek, bez dohadování. Pokud po 14 dnech od nasazení agent nedělá to, co jsme si napsali
              v zadání, pošlu vám peníze zpět. Zatím se to nestalo.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-apple" style={{ paddingTop: "4rem" }}>
        <div className="container-apple">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-4xl font-light leading-tight tracking-tight md:text-6xl" style={{ color: "var(--text-primary)" }}>
              Ukažte mi svůj proces.
              <br />
              <span className="text-gradient-gold">Já zjistím, co se dá automatizovat.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg" style={{ color: "var(--text-secondary)" }}>
              20 minut. Žádný závazek. Ukážu konkrétní úsporu na vašich číslech.
            </p>
            <div className="mt-8">
              <TrackedCta
                href="mailto:info@petrpiskacek.cz?subject=AI%20Worker%20—%20demo"
                eventName="click_cta"
                params={{ cta: "ai_worker_demo", location: "closing" }}
              >
                Domluvit demo
              </TrackedCta>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
