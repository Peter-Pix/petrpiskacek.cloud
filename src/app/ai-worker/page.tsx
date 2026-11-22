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
            <p className="eyebrow">AI pracovník na míru</p>
            <h1 className="headline-xl mt-4 font-light tracking-tight" style={{ color: "var(--text-primary)" }}>
              Ráno otevřeš schránku
              <br />
              <span className="text-gradient-gold">a je to hotové.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              Postavím ti AI agenta, který převezme rutinu — e-maily, reporting, data.
              Běží u tebe a vrátí ti hodiny denně. Nejdřív ti ukážu fungující systémy,
              pak se bavíme o ceně.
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
            <p className="eyebrow">Tohle už běží</p>
            <h2 className="text-4xl font-light tracking-tight md:text-5xl" style={{ color: "var(--text-primary)" }}>
              Postavené. Běžící. Ověřitelné.
            </h2>
          </div>

          <div className="mt-12 space-y-6">
            {/* Case study 1 — 4rap.cz */}
            <div className="bento-item">
              <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
                <div className="max-w-xl">
                  <p className="eyebrow">Datový produkt</p>
                  <h3 className="mt-2 text-2xl font-light">
                    4rap.cz — 8 366 entit, 34 794 vazeb
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                    Propojená databáze české rapové scény. Každý track, album a interpret
                    je propojený s žánrem, labelem, producentem a místem vzniku. Data se
                    tahají z Deezeru a vlastních zdrojů, čistí se automatickým pipeline
                    a staví se z nich statický web, který drží organický provoz z Googlu.
                  </p>
                  <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                    Postaveno za 561 commitů. Bez jediného člověka v týmu.
                  </p>
                </div>
                <div className="grid shrink-0 grid-cols-2 gap-3 text-center md:grid-cols-2">
                  {[
                    ["8 366", "entit"],
                    ["34 794", "vazeb"],
                    ["7 151", "tracků"],
                    ["278", "umělců"],
                  ].map(([v, l]) => (
                    <div key={l} className="rounded-xl border px-4 py-3" style={{ borderColor: "var(--border)" }}>
                      <div className="text-lg font-light" style={{ color: "var(--gold)" }}>{v}</div>
                      <div className="mt-0.5 text-[11px]" style={{ color: "var(--text-muted)" }}>{l}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-5">
                <a
                  href="https://4rap.cz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-apple text-sm"
                >
                  Otevřít 4rap.cz →
                </a>
              </div>
            </div>

            {/* Case study 2 — Highfive */}
            <div className="bento-item">
              <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
                <div className="max-w-xl">
                  <p className="eyebrow">Provozní systém</p>
                  <h3 className="mt-2 text-2xl font-light">
                    Highfive — celý obchod v jedné aplikaci
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                    Dvě kamenné pobočky, checklist směny s hlídáním pořadí kroků, evidence
                    tržeb rozdělená na kratom a ostatní, počítání hotovosti s limitem,
                    rozvrh směn, čtyři role s pobočkovým scopingem, mzdy a dovolené.
                    A k tomu AI, která při předání směny shrne, co se dělo.
                  </p>
                  <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                    Nahradilo papírové sešity a Excel tabulky, které se rozbíjely.
                  </p>
                </div>
                <div className="grid shrink-0 grid-cols-2 gap-3 text-center">
                  {[
                    ["9", "modulů"],
                    ["4", "role"],
                    ["2", "pobočky"],
                    ["184", "commitů"],
                  ].map(([v, l]) => (
                    <div key={l} className="rounded-xl border px-4 py-3" style={{ borderColor: "var(--border)" }}>
                      <div className="text-lg font-light" style={{ color: "var(--gold)" }}>{v}</div>
                      <div className="mt-0.5 text-[11px]" style={{ color: "var(--text-muted)" }}>{l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Case study 3 — Sovereign OS */}
            <div className="bento-item">
              <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
                <div className="max-w-xl">
                  <p className="eyebrow">AI orchestrace</p>
                  <h3 className="mt-2 text-2xl font-light">
                    Tým agentů, který reálně pracoval
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                    Sovereign OS — tři agenti (Scout, Strategist, Spine) běželi autonomně
                    a vygenerovali 50 kvalifikovaných B2B leadů napříč 13 sektory. Každý
                    lead měl strukturovanou analýzu bolesti a navržené řešení. Ne šablona —
                    skutečná rešerše.
                  </p>
                </div>
                <div className="grid shrink-0 grid-cols-2 gap-3 text-center">
                  {[
                    ["50", "firem"],
                    ["13", "sektorů"],
                    ["3", "agenti"],
                    ["107", "commitů"],
                  ].map(([v, l]) => (
                    <div key={l} className="rounded-xl border px-4 py-3" style={{ borderColor: "var(--border)" }}>
                      <div className="text-lg font-light" style={{ color: "var(--gold)" }}>{v}</div>
                      <div className="mt-0.5 text-[11px]" style={{ color: "var(--text-muted)" }}>{l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Souhrn portfolia — tvrdý důkaz, že to není jeden projekt */}
          <div className="mt-10 rounded-2xl border p-6 text-center md:p-8" style={{ borderColor: "var(--border)" }}>
            <p className="text-sm leading-relaxed md:text-base" style={{ color: "var(--text-secondary)" }}>
              Tohle není jeden produkt na ukázku. Je to <strong style={{ color: "var(--text-primary)" }}>47 projektů</strong> za
              třináct měsíců — <strong style={{ color: "var(--text-primary)" }}>2 426 commitů</strong>, 32 655 souborů,
              16 nasazených aplikací. Většinu z toho jsem napsal s AI agenty, které jsem si sám orchestroval.
            </p>
          </div>

        </div>
      </section>

      {/* CO KONKRÉTNĚ UMÍ — use casy, ne features */}
      <section id="umim" className="section-apple" style={{ paddingTop: "4rem" }}>
        <div className="container-apple">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Co konkrétně</p>
            <h2 className="text-4xl font-light tracking-tight md:text-5xl" style={{ color: "var(--text-primary)" }}>
              Čtyři věci, které ti
              <br />
              <span className="text-gradient-gold">sežerou nejvíc času.</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed md:text-lg" style={{ color: "var(--text-secondary)" }}>
              Ne obecné „AI ti pomůže". Tohle jsou konkrétní procesy, které dneska děláš rukama.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {[
              {
                num: "01",
                title: "E-maily, které se odpoví samy",
                problem: "Ráno otevřeš schránku a máš tam 60 věcí. Dvě hodiny jen třídíš, co je důležité.",
                solution:
                  "Agent přečte každý e-mail, rozhodne, co je rutina a co potřebuje tebe. Rutinu rovnou odpoví, u zbytku připraví koncept. Ty si jen projdeš, doladíš a pošleš.",
                proof: "Karel Robot — tři akce (odpovědět, potvrdit, eskalovat), 21 testů, běží na karel.petrpiskacek.cloud",
                metric: "2 h denně → 20 min",
              },
              {
                num: "02",
                title: "Blog, který píše sám",
                problem: "Víš, že psát články přivádí lidi. Ale napsat dva do měsíce je nad tvoje síly.",
                solution:
                  "Agent hlídá novinky ve tvém oboru, vybere, co má smysl, a napíše článek tvým stylem. Stejným tónem jako tvoje webovky, ne jako ChatGPT.",
                proof: "The PC News — autonomní redakční systém, monitoruje zdroje a generuje denní obsah",
                metric: "0 článků → 8 měsíčně",
              },
              {
                num: "03",
                title: "Leady, které ti přistanou v mailu",
                problem: "Potřebuješ oslovit firmy, ale ručně projít weby, vypsat kontakty a napsat prospekt je práce na týden.",
                solution:
                  "Agent projde weby firem s tvým zaměřením, vyhodnotí, jestli vůbec dávají smysl, a napíše každé osobní prospekt podle toho, co reálně dělají.",
                proof: "Sovereign OS — 50 ověřených firem v 13 sektorech, každá se skóre a analýzou bolesti, hotovo za jeden běh",
                metric: "týden → jeden běh",
              },
              {
                num: "04",
                title: "Nikdo ti nepropadne",
                problem: "Odpovíš na pár mailů, zbytek zapadne. Za měsíc zjistíš, že ti utekly tři zakázky.",
                solution:
                  "Agent hlídá, komu jsi neodpověděl, komu se neozval zpátky a kde už je ticho moc dlouho. Připomene ti to dřív, než je pozdě.",
                proof: "Highfive — AI shrne předchozí směny, aby nikdo nezačínal naslepo",
                metric: "0 propadlých leadů",
              },
            ].map((c) => (
              <div key={c.num} className="bento-item flex flex-col">
                <div className="flex items-baseline gap-3">
                  <span className="text-2xl font-light text-gradient-gold">{c.num}</span>
                  <h3 className="text-xl font-medium leading-snug" style={{ color: "var(--text-primary)" }}>
                    {c.title}
                  </h3>
                </div>

                <p className="mt-4 text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                  <span className="font-medium" style={{ color: "var(--text-secondary)" }}>Dnes: </span>
                  {c.problem}
                </p>

                <p className="mt-3 flex-1 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  <span className="font-medium" style={{ color: "var(--gold)" }}>Potom: </span>
                  {c.solution}
                </p>

                <div className="mt-5 border-t pt-4" style={{ borderColor: "var(--border)" }}>
                  <p className="text-[11px] leading-relaxed" style={{ color: "var(--text-muted)" }}>
                    {c.proof}
                  </p>
                  <p className="mt-2 text-sm font-medium" style={{ color: "var(--gold)" }}>
                    {c.metric}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mx-auto mt-10 max-w-2xl text-center">
            <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
              Tohle je výběr. Když máš jinou rutinu, která ti bere hodiny —
              napiš mi ji a řeknu ti, jestli se to vyplatí automatizovat.
            </p>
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
              Co ti to vrátí,
              <br />
              <span className="text-gradient-gold">než co to stojí.</span>
            </h2>
            <p className="mt-4 text-lg" style={{ color: "var(--text-secondary)" }}>
              Tři cesty. Vyber tu, kde právě stojíš.
            </p>
          </div>

          {/* CESTA A — už mám agenta */}
          <div className="mt-14 bento-item">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl">
                <p className="eyebrow">Už OpenClaw máš</p>
                <h3 className="mt-3 text-2xl font-light md:text-3xl" style={{ color: "var(--text-primary)" }}>
                  Zjistím, co ti v systému teče mezi prsty.
                </h3>
                <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  Většina lidí si agenta pustí s právy, která by mít neměl — a neví o tom.
                  Projdu konfiguraci, oprávnění a přístupy. Dostaneš seznam toho, co hoří,
                  a opravím to, co je potřeba hned.
                </p>
              </div>
              <div className="shrink-0 text-left lg:text-right">
                <div className="text-3xl font-light" style={{ color: "var(--text-primary)" }}>2 900 Kč</div>
                <div className="mt-1 text-xs" style={{ color: "var(--text-muted)" }}>do 3 dnů · pak víš, na čem jsi</div>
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

            <p className="eyebrow">Když začínáš</p>
            <h3 className="mt-3 max-w-xl text-2xl font-light md:text-3xl" style={{ color: "var(--text-primary)" }}>
              Za dva dny ti agent vyřizuje e-maily. Ty jen řekneš, co má dělat.
            </h3>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {/* Start */}
              <div className="rounded-2xl border p-6" style={{ borderColor: "var(--border)", background: "rgba(0,0,0,0.25)" }}>
                <div className="flex items-baseline justify-between gap-3">
                  <h4 className="text-lg font-medium" style={{ color: "var(--text-primary)" }}>Start</h4>
                  <div className="text-2xl font-light" style={{ color: "var(--gold)" }}>6 900 Kč</div>
                </div>
                <p className="mt-1 text-xs" style={{ color: "var(--text-muted)" }}>Když to máš zatím na sobě</p>
                <ul className="mt-5 space-y-2.5 text-sm" style={{ color: "var(--text-secondary)" }}>
                  {[
                    "Ráno máš e-maily roztříděné a odpovězené",
                    "Píšeš mu přes Telegram, jako bys psal člověku",
                    "Zamčený tak, že se k němu nedostane nikdo cizí",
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
                <p className="mt-1 text-xs" style={{ color: "var(--text-muted)" }}>Když to má dělat víc lidí</p>
                <ul className="mt-5 space-y-2.5 text-sm" style={{ color: "var(--text-secondary)" }}>
                  {[
                    "Každý v týmu má vlastní kontext, ne společný zmatek",
                    "Napojený na CRM nebo účetnictví, co už máš",
                    "Dvě hodiny školení — a lidi to fakt začnou používat",
                    "30 dní, kdy zvedám telefon",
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
                  Ne jeden agent. Aby firma konečně přestala ztrácet hodiny.
                </h3>
                <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  Projdeme, kde se ti ztrácí nejvíc hodin, a nasadíme tři až pět workflow
                  napojených na tvoje systémy. Se SLA a s čísly na konci.
                </p>
              </div>
              <div className="shrink-0 text-left lg:text-right">
                <div className="text-3xl font-light" style={{ color: "var(--text-primary)" }}>od 49 000 Kč</div>
                <div className="mt-1 text-xs" style={{ color: "var(--text-muted)" }}>dle rozsahu · první výsledky do 3 týdnů</div>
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
                Agent běží. Ať běží i za půl roku.
              </h3>
              <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                OpenClaw se mění každý týden. Integrace se rozbíjí. Přicházejí záplaty.
                Buď to řešíš ty po večerech, nebo to řeším já za paušál — a ty máš klid.
              </p>
            </div>

            <div className="mx-auto mt-10 grid max-w-3xl gap-5 md:grid-cols-2">
              {[
                {
                  name: "Klid",
                  price: "2 490",
                  desc: "Dohlížím, aktualizuju, záplatuju. Každý měsíc ti pošlu, kolik hodin ti to vrátilo.",
                  note: "Jeden agent",
                },
                {
                  name: "Růst",
                  price: "4 990",
                  desc: "Všechno z Klidu, plus ladění workflow a nové integrace do čtyř hodin měsíčně. Jednou za čtvrt roku revize.",
                  note: "Tým nebo víc agentů",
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
              <strong style={{ color: "var(--text-secondary)" }}>Co v ceně není:</strong> hardware (stačí Mac mini
              nebo VPS za ~300 Kč/měs) a API, které platíš přímo poskytovateli — obvykle
              300–1 500 Kč/měs. Radši to řeknu předem, než abys to našel na faktuře.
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
              Tři věci, které ti nikdo jiný neřekne.
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Mluvíš pořád se mnou",
                body: "Žádná agentura, žádný account manager, žádné předávání. Kdo ti to navrhne, ten to taky naprogramuje. Když se něco podělá ve dvě ráno, víš, komu napsat.",
              },
              {
                title: "Data ti neodejdou z baráku",
                body: "Agent běží u tebe — na tvém Mac mini nebo VPS, kterou platíš ty. Nikdo se na tvoje e-maily nekouká, nic se na tvých datech netrénuje. Přesně taková práva, jaká potřebuje, ani o písmeno víc.",
              },
              {
                title: "Nemusíš mi věřit",
                body: "Šest aplikací běží právě teď. Databáze se 1 194 entitami má organický provoz z Googlu. Nejsou to koncepty ani dema — otevři si kterýkoliv a zkoušej. Když to nefunguje, nemám co prodávat.",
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
            <p
              className="text-xl font-light leading-relaxed md:text-2xl"
              style={{ color: "var(--text-primary)" }}
            >
              Nejdřív ti ukážu, co to umí.
              <br />
              <span style={{ color: "var(--text-secondary)" }}>Pak se teprve bavíme o ceně.</span>
            </p>
            <p className="mt-5 text-sm" style={{ color: "var(--text-muted)" }}>
              Petr Piskáček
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
