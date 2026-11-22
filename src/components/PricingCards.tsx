"use client";

import { trackEvent } from "@/lib/track";

/**
 * Ceník — tři produkty jako rozhodovací cesta.
 *
 * Psychologie za tím:
 * - Kotva (přeškrtnutá cena) nastavuje laťku. 39 970 → 24 970 vypadá jako
 *   dobrota. Bez kotvy by 24 970 bylo „drahý" vedle konkurence za 7 490.
 * - Úspora v korunách, ne v procentech. Procenta lidi nepočítají, koruny ano.
 * - Tři volby, ne pět. Víc než tři paralyzuje.
 * - Prostřední produkt je vizuálně dominantní — to chceme prodat.
 */

type Product = {
  id: string;
  label: string;
  name: string;
  pitch: string;
  forWhom: string;
  priceWas: number;
  priceNow: number;
  per?: string;
  bonus?: string;
  features: string[];
  cta: string;
  subject: string;
  highlight?: boolean;
  badge?: string;
};

const PRODUCTS: Product[] = [
  {
    id: "audit",
    label: "Nejdřív se přesvědč",
    name: "Audit",
    pitch: "Projdu ti procesy a spočítám, kolik hodin tě stojí.",
    forWhom: "Když nechceš platit naslepo",
    priceWas: 5970,
    priceNow: 1970,
    bonus: "Odečtu z větší zakázky",
    features: [
      "Seznam procesů, které žerou nejvíc hodin",
      "U každého: vyplatí se automatizovat, nebo ne",
      "Návrh konkrétního řešení s cenou",
      "Odhadem do 3 dnů",
    ],
    cta: "Chci audit",
    subject: "Audit — chci vědět, kde ztrácím čas",
  },
  {
    id: "firemni",
    label: "Nejčastější volba",
    name: "Firemní",
    pitch: "Tři procesy napojený na sebe. Rutina zmizí.",
    forWhom: "Pro firmu 10–50 lidí",
    priceWas: 39970,
    priceNow: 24970,
    bonus: "Včetně školení týmu",
    features: [
      "Tři agenti, kteří spolu mluví",
      "Napojení na CRM, účetnictví nebo e-shop",
      "Dvě hodiny školení — a lidi to začnou používat",
      "30 dní, kdy zvedám telefon",
      "Běží u tebe, data ti neodejdou",
    ],
    cta: "Chci Firemní",
    subject: "Firemní — tři procesy, které zmizí",
    highlight: true,
    badge: "Berou nejčastěji",
  },
  {
    id: "starter",
    label: "Když to chceš zkusit",
    name: "Startér",
    pitch: "Jeden agent, hotový do dvou dnů.",
    forWhom: "Pro jednoho člověka",
    priceWas: 14970,
    priceNow: 8790,
    bonus: "Včetně 14 dní podpory",
    features: [
      "Jeden proces: e-maily, blog nebo leady",
      "Píšeš mu přes Telegram, jako bys psal člověku",
      "Zamčený tak, že se k němu nedostane nikdo cizí",
      "14 dní, kdy ti s ním sedím za zadkem",
    ],
    cta: "Chci Startér",
    subject: "Startér — jeden agent na zkoušku",
  },
];

function fmt(n: number) {
  return n.toLocaleString("cs-CZ").replace(/\u00A0|\s/g, " ");
}

function ProductCard({ p }: { p: Product }) {
  const save = p.priceWas - p.priceNow;
  const pct = Math.round((save / p.priceWas) * 100);

  return (
    <div
      className={`relative flex flex-col rounded-3xl border p-7 md:p-8 ${
        p.highlight ? "border-2" : ""
      }`}
      style={{
        borderColor: p.highlight ? "var(--gold)" : "var(--border)",
        background: p.highlight
          ? "linear-gradient(165deg, rgba(200,150,46,0.11), rgba(200,150,46,0.02))"
          : "var(--surface)",
      }}
    >
      {p.badge && (
        <div
          className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full px-4 py-1 text-[10px] font-semibold uppercase tracking-wider"
          style={{ background: "var(--gold)", color: "#09090b" }}
        >
          {p.badge}
        </div>
      )}

      <p className="text-[11px] font-medium uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
        {p.label}
      </p>

      <h3 className="mt-2 text-2xl font-medium" style={{ color: "var(--text-primary)" }}>
        {p.name}
      </h3>

      <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
        {p.pitch}
      </p>

      {/* CENA — kotva nahoře, cena teď pod ní */}
      <div className="mt-6">
        <div className="flex items-baseline gap-2.5">
          <span
            className="text-base line-through"
            style={{ color: "var(--text-muted)", textDecorationThickness: "1.5px" }}
          >
            {fmt(p.priceWas)} Kč
          </span>
          <span
            className="rounded-full px-2 py-0.5 text-[11px] font-semibold"
            style={{ background: "rgba(34,197,94,0.14)", color: "#4ade80" }}
          >
            −{pct} %
          </span>
        </div>

        <div className="mt-1 flex items-baseline gap-1.5">
          <span
            className="text-4xl font-light tracking-tight md:text-[2.75rem]"
            style={{ color: p.highlight ? "var(--gold)" : "var(--text-primary)" }}
          >
            {fmt(p.priceNow)}
          </span>
          <span className="text-sm" style={{ color: "var(--text-secondary)" }}>
            Kč
          </span>
        </div>

        <p className="mt-1.5 text-xs font-medium" style={{ color: "#4ade80" }}>
          Ušetříš {fmt(save)} Kč
        </p>
      </div>

      <p className="mt-4 text-xs" style={{ color: "var(--text-muted)" }}>
        {p.forWhom}
      </p>

      <ul className="mt-5 flex-1 space-y-2.5 text-sm">
        {p.features.map((f) => (
          <li key={f} className="flex gap-2.5">
            <span className="mt-0.5 shrink-0" style={{ color: p.highlight ? "var(--gold)" : "var(--text-muted)" }}>
              ✓
            </span>
            <span className="leading-snug" style={{ color: "var(--text-secondary)" }}>
              {f}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-6">
        <a
          href={`mailto:info@petrpiskacek.cz?subject=${encodeURIComponent(p.subject)}`}
          onClick={() =>
            trackEvent("click_cta", { cta: `pricing_${p.id}`, location: "cenik" })
          }
          className={
            p.highlight
              ? "btn-apple btn-apple-primary block w-full text-center"
              : "btn-apple btn-apple-secondary block w-full text-center"
          }
        >
          {p.cta}
        </a>
        {p.bonus && (
          <p className="mt-2.5 text-center text-[11px]" style={{ color: "var(--text-muted)" }}>
            {p.bonus}
          </p>
        )}
      </div>
    </div>
  );
}

export default function PricingCards() {
  return (
    <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-3 lg:items-start">
      {PRODUCTS.map((p) => (
        <ProductCard key={p.id} p={p} />
      ))}
    </div>
  );
}
