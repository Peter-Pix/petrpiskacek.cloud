"use client";

import { useState } from "react";
import Link from "next/link";
import { MenuIcon, CloseIcon } from "./icons";
import { SiteSwitcher } from "@piskacek/ui";

const links = [
  { href: "/#case-studies", label: "Případové studie" },
  { href: "/ukazky", label: "Ukázky" },
  { href: "/cenik", label: "Ceník" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="nav-apple">
      <SiteSwitcher current="cloud" />

      <ul className="hidden items-center gap-8 md:flex">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="link-apple">
              {link.label}
            </Link>
          </li>
        ))}
        <li>
          <a
            href="https://petrpiskacek.cz/#contact"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full px-4 py-1.5 text-sm font-medium transition-opacity hover:opacity-85"
            style={{ background: "var(--gold)", color: "#09090b" }}
          >
            Spolupráce
          </a>
        </li>
      </ul>

      <div className="flex items-center gap-2 md:hidden">
        <button
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full transition-colors"
          style={{ color: "var(--text-secondary)" }}
          aria-label={open ? "Zavřít menu" : "Otevřít menu"}
          aria-expanded={open}
        >
          {open ? <CloseIcon size={22} /> : <MenuIcon size={22} />}
        </button>
      </div>

      {open && (
        <div
          className="fixed inset-x-0 top-14 z-40 border-t px-6 pb-8 pt-6 md:hidden"
          style={{
            borderColor: "var(--border)",
            backgroundColor: "var(--surface-strong)",
            backdropFilter: "blur(24px)",
          }}
        >
          <ul className="flex flex-col gap-5">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block text-lg font-medium"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href="https://petrpiskacek.cz/#contact"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="block rounded-full px-5 py-3 text-center text-base font-medium"
                style={{ background: "var(--gold)", color: "#09090b" }}
              >
                Spolupráce
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
