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
              Nasazuju AI agenty, kteří převezmou repetitivní práci — e-maily, reporting, data, obsah.
              Ne sliby: ukážu běžící systémy, které si můžeš otevřít právě teď.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <TrackedCta
                href="mailto:info@petrpiskacek.cz?subject=AI%20Worker%20—%20demo"
                eventName="click_cta"
                params={{ cta: "ai_worker_demo", location: "hero" }}
              >
                Napsat mi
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
              Postavené. Běžící. Ověřitelné.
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

      {/* CENÍK — rozhodovací cesta, ne ceníková tabulka */}
      <section id="cenik" className="section-apple" style={{ paddingTop: "4rem" }}>
        <div className="container-apple">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Kde začít</p>
            <h2 className="text-4xl font-light tracking-tight md:text-5xl" style={{ color: "var(--text-primary)" }}>
              Vyber si podle toho,
              <br />
              <span className="text-gradient-gold">kde právě jsi.</span>
            </h2>
            <p className="mt-4 text-lg" style={{ color: "var(--text-secondary)" }}>
              Tři cesty. Žádná nekončí slepou uličkou.
            </p>
          </div>

          {/* CESTA A — už mám agenta */}
          <div className="mt-14 bento-item">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl">
                <p className="eyebrow">Už OpenClaw máš</p>
                <h3 className="mt-3 text-2xl font-light md:text-3xl" style={{ color: "var(--text-primary)" }}>
                  Nejdřív zjistíme, jestli je v bezpečí.
                </h3>
                <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  Většina lidí si OpenClaw nainstaluje a nechá ho s právy, která by neměl mít.
                  Projdu konfiguraci, oprávnění, secrets a sandbox. Dostaneš report a opravím, co hoří.
                </p>
              </div>
              <div className="shrink-0 text-left lg:text-right">
                <div className="text-3xl font-light" style={{ color: "var(--text-primary)" }}>2 900 Kč</div>
                <div className="mt-1 text-xs" style={{ color: "var(--text-muted)" }}>jednorázově · do 3 dnů</div>
                <div className="mt-4">
                  <TrackedCta
                    href={"mailto:info@petrpiskacek.cz?subject=" + encodeURIComponent("Audit AI agenta")}
                    eventName="click_cta"
                    params={{ cta: "pricing_audit", location: "pricing" }}
                    variant="secondary"
                  >
                    Chci audit
                  </TrackedCta>
                </div>
              </div>
            </div>
          </div>

          {/* CESTA B — hlavní nabídka */}
          <div
            className="relative mt-6 overflow-hidden rounded-3xl border-2 p-8 md:p-10"
            style={{ borderColor: "var(--gold)", background: "linear-gradient(160deg, rgba(200,150,46,0.10), rgba(200,150,46,0.02))" }}
          >
            <div
              className="absolute right-0 top-0 rounded-bl-2xl px-4 py-1.5 text-[11px] font-semibold uppercase tracking-wider"
              style={{ background: "var(--gold)", color: "#09090b" }}
            >
              Nejčastější volba
            </div>

            <p className="eyebrow">Začínáš od nuly</p>
            <h3 className="mt-3 max-w-xl text-2xl font-light md:text-3xl" style={{ color: "var(--text-primary)" }}>
              Hotový agent do 48 hodin. Ty jen řekneš, co má dělat.
            </h3>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {/* Start */}
              <div className="rounded-2xl border p-6" style={{ borderColor: "var(--border)", background: "rgba(0,0,0,0.25)" }}>
                <div className="flex items-baseline justify-between gap-3">
                  <h4 className="text-lg font-medium" style={{ color: "var(--text-primary)" }}>Start</h4>
                  <div className="text-2xl font-light" style={{ color: "var(--gold)" }}>6 900 Kč</div>
                </div>
                <p className="mt-1 text-xs" style={{ color: "var(--text-muted)" }}>Pro jednoho člověka</p>
                <ul className="mt-5 space-y-2.5 text-sm" style={{ color: "var(--text-secondary)" }}>
                  {[
                    "1 agent, tvoje e-maily a kalendář",
                    "Ovládáš ho přes Telegram nebo WhatsApp",
                    "Zabezpečeno od prvního dne",
                    "14 dní, kdy ti s ním sedím za zadkem",
                  ].map((i) => (
                    <li key={i} className="flex gap-2.5">
                      <span style={{ color: "var(--gold)" }}>✓</span>
                      <span className="leading-snug">{i}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <TrackedCta
                    href={"mailto:info@petrpiskacek.cz?subject=" + encodeURIComponent("AI Worker — Start")}
                    eventName="click_cta"
                    params={{ cta: "pricing_start", location: "pricing" }}
                  >
                    Chci Start
                  </TrackedCta>
                </div>
              </div>

              {/* Tým */}
              <div className="rounded-2xl border p-6" style={{ borderColor: "var(--border)", background: "rgba(0,0,0,0.25)" }}>
                <div className="flex items-baseline justify-between gap-3">
                  <h4 className="text-lg font-medium" style={{ color: "var(--text-primary)" }}>Tým</h4>
                  <div className="text-2xl font-light" style={{ color: "var(--text-primary)" }}>19 900 Kč</div>
                </div>
                <p className="mt-1 text-xs" style={{ color: "var(--text-muted)" }}>Pro 3–10 lidí</p>
                <ul className="mt-5 space-y-2.5 text-sm" style={{ color: "var(--text-secondary)" }}>
                  {[
                    "Jeden agent, celý tým — každý má vlastní kontext",
                    "Napojení na CRM nebo účetnictví",
                    "Školení 2 hodiny, ať to lidi fakt používají",
                    "30 dní podpory",
                  ].map((i) => (
                    <li key={i} className="flex gap-2.5">
                      <span style={{ color: "var(--text-muted)" }}>✓</span>
                      <span className="leading-snug">{i}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <TrackedCta
                    href={"mailto:info@petrpiskacek.cz?subject=" + encodeURIComponent("AI Worker — Tým")}
                    eventName="click_cta"
                    params={{ cta: "pricing_tym", location: "pricing" }}
                    variant="secondary"
                  >
                    Chci Tým
                  </TrackedCta>
                </div>
              </div>
            </div>

            <p className="mt-6 text-center text-xs" style={{ color: "var(--text-muted)" }}>
              Nevíš, co si vybrat? Napiš a za 15 minut to spolu vyřešíme. Neúčtuju si to.
            </p>
          </div>

          {/* CESTA C — firma */}
          <div className="mt-6 bento-item">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl">
                <p className="eyebrow">Firma, kde to musí šlapat</p>
                <h3 className="mt-3 text-2xl font-light md:text-3xl" style={{ color: "var(--text-primary)" }}>
                  Ne jeden agent. Změna, jak firma pracuje.
                </h3>
                <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  Projdeme procesy, najdeme, kde se ztrácí nejvíc hodin, a nasadíme 3–5 workflow
                  napojených na tvoje systémy. Se SLA, ne s příslibem.
                </p>
              </div>
              <div className="shrink-0 text-left lg:text-right">
                <div className="text-3xl font-light" style={{ color: "var(--text-primary)" }}>od 49 000 Kč</div>
                <div className="mt-1 text-xs" style={{ color: "var(--text-muted)" }}>dle rozsahu · 4–8 týdnů</div>
                <div className="mt-4">
                  <TrackedCta
                    href={"mailto:info@petrpiskacek.cz?subject=" + encodeURIComponent("AI Worker — Firemní")}
                    eventName="click_cta"
                    params={{ cta: "pricing_firemni", location: "pricing" }}
                    variant="secondary"
                  >
                    Chci nabídku
                  </TrackedCta>
                </div>
              </div>
            </div>
          </div>

          {/* RETAINER — kam to vede */}
          <div className="mt-14">
            <div className="mx-auto max-w-2xl text-center">
              <p className="eyebrow">A pak</p>
              <h3 className="mt-3 text-2xl font-light md:text-3xl" style={{ color: "var(--text-primary)" }}>
                Agent běží. Někdo se o něj musí starat.
              </h3>
              <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                OpenClaw se mění každý týden. Integrace se rozbíjí. Přicházejí bezpečnostní záplaty.
                Buď to řešíš ty večer, nebo to řeším já za paušál.
              </p>
            </div>

            <div className="mx-auto mt-10 grid max-w-3xl gap-5 md:grid-cols-2">
              {[
                {
                  name: "Klid",
                  price: "2 490",
                  desc: "Monitoring, aktualizace, bezpečnostní patche, měsíční report co agent ušetřil.",
                  note: "Pro jednoho agenta",
                },
                {
                  name: "Růst",
                  price: "4 990",
                  desc: "Vše z Klidu + ladění workflow, nové integrace do 4 h měsíčně, kvartální revize.",
                  note: "Pro tým nebo víc agentů",
                  highlight: true,
                },
              ].map((r) => (
                <div
                  key={r.name}
                  className="bento-item flex flex-col"
                  style={r.highlight ? { borderColor: "var(--gold)" } : undefined}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="eyebrow">{r.name}</p>
                    <div className="text-xl font-light" style={{ color: "var(--text-primary)" }}>
                      {r.price} <span className="text-xs" style={{ color: "var(--text-muted)" }}>Kč / měs.</span>
                    </div>
                  </div>
                  <p className="mt-3 flex-1 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>{r.desc}</p>
                  <p className="mt-4 text-xs" style={{ color: "var(--text-muted)" }}>{r.note}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mx-auto mt-12 max-w-2xl rounded-2xl border p-5 text-center" style={{ borderColor: "var(--border)" }}>
            <p className="text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>
              <strong style={{ color: "var(--text-secondary)" }}>Co v ceně není:</strong> hardware (doporučuju Mac mini
              nebo VPS za ~300 Kč/měs) a API náklady, které platíš přímo poskytovateli — obvykle
              300–1 500 Kč/měs při běžném použití. Radši to řeknu předem než po faktuře.
            </p>
          </div>
        </div>
      </section>

      {/* PROČ JÁ — Gottwaldův nejsilnější blok */}
      <section className="section-apple" style={{ paddingTop: "4rem" }}>
        <div className="container-apple">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Proč já</p>
            <h2 className="text-4xl font-light tracking-tight md:text-5xl" style={{ color: "var(--text-primary)" }}>
              Neříkám. Dělám.
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Stavím, ne radím",
                body: "Navrhnu architekturu a sám ji naprogramuju. Od prvního nápadu po běžící produkt, jeden člověk. Žádné předávání mezi agenturami, kde se ztratí kontext.",
              },
              {
                title: "Tvoje data zůstanou tvoje",
                body: "Agent běží u tebe — na tvém Mac mini nebo na VPS, kterou si platíš ty. Žádné trénování na tvých datech, žádné sdílené kontejnery. Přístupy jen taková, jaká potřebuje.",
              },
              {
                title: "Ověřeno v praxi",
                body: "Šest aplikací, které reálně běží. Databáze s 1 194 entitami a organickým provozem z Googlu. Ne koncepty na papíře — věci, které si můžeš otevřít právě teď.",
              },
            ].map((item) => (
              <div key={item.title} className="bento-item">
                <h3 className="text-xl font-medium" style={{ color: "var(--text-primary)" }}>{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>{item.body}</p>
              </div>
            ))}
          </div>

          {/* Podpis — Gottwaldův tah s citátem */}
          <div className="mx-auto mt-14 max-w-2xl text-center">
            <blockquote
              className="text-xl font-light italic leading-relaxed md:text-2xl"
              style={{ color: "var(--text-primary)" }}
            >
              „Přestaň se ptát, co AI umí.
              <br />
              Ptej se, kolik hodin denně ti ušetří."
            </blockquote>
            <p className="mt-5 text-sm" style={{ color: "var(--text-muted)" }}>
              Petr Piskáček — AI builder
            </p>
          </div>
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
