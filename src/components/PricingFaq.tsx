"use client";

import { useState } from "react";

const FAQ = [
  {
    q: "Co když to po měsíci nefunguje?",
    a: "Dva týdny po nasazení máš garanci — když to nefunguje, vracím peníze. Ne kredit, ne slevu na příště. Peníze na účet. Za sedm let jsem tuhle kartu nemusel použít, ale musíš vědět, že ji máš.",
  },
  {
    q: "Kde běží moje data?",
    a: "U tebe. Buď na Mac mini, který ti doporučím a nainstaluju, nebo na VPS, kterou si platíš ty (~300 Kč měsíčně). Data neopustí tvůj stroj. Netrénuje se na nich nic. Agent má přesně taková práva, jaká potřebuje — ani o písmeno víc.",
  },
  {
    q: "Musím umět programovat?",
    a: "Ne. Ovládáš to přes Telegram nebo WhatsApp, jako bys psal člověku. Když se něco rozbije, voláš mě, ne Stack Overflow.",
  },
  {
    q: "Proč jsou ceny takhle nízké?",
    a: "Protože startuju a potřebuju case studies od reálných firem, o které se můžu opřít. Ty dostaneš nižší cenu, já dostanu referenci. Od ledna jdu na běžné ceny — ty, co vidíš přeškrtnuté.",
  },
];

export default function PricingFaq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {FAQ.map((item, i) => {
        const isOpen = open === i;
        return (
          <div
            key={item.q}
            className="overflow-hidden rounded-2xl border transition-colors duration-300"
            style={{ borderColor: isOpen ? "var(--gold)" : "var(--border)" }}
          >
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-4 p-5 text-left"
              aria-expanded={isOpen}
            >
              <span
                className="text-base font-medium leading-snug"
                style={{ color: "var(--text-primary)" }}
              >
                {item.q}
              </span>
              <span
                className="shrink-0 text-lg transition-transform duration-300"
                style={{
                  color: "var(--gold)",
                  transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
                }}
              >
                +
              </span>
            </button>

            <div
              className="grid transition-all duration-500 ease-out"
              style={{
                gridTemplateRows: isOpen ? "1fr" : "0fr",
              }}
            >
              <div className="overflow-hidden">
                <p
                  className="px-5 pb-5 text-sm leading-relaxed"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
