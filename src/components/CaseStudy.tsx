"use client";

import Link from "next/link";
import { portalAsset } from "@/lib/asset";
import { trackEvent } from "@/lib/track";

export type CaseStudyProps = {
  id: string;
  eyebrow: string;
  title: string;
  lead: string;
  problem: string;
  solution: string;
  result: string;
  tags: string[];
  href: string;
  external?: boolean;
  cta: string;
  portalToken?: string | null;
  flip?: boolean;
};

export default function CaseStudy({
  id,
  eyebrow,
  title,
  lead,
  problem,
  solution,
  result,
  tags,
  href,
  external = false,
  cta,
  portalToken,
  flip = false,
}: CaseStudyProps) {
  const content = (
    <>
      <p className="section-label">{eyebrow}</p>
      <h2 className="headline-lg mt-5">{title}</h2>
      <p className="subhead mt-5">{lead}</p>
      <div className="mt-8 space-y-6">
        <div>
          <h3 className="font-mono text-xs uppercase tracking-[0.14em]" style={{ color: "var(--gold)" }}>Problém</h3>
          <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>{problem}</p>
        </div>
        <div>
          <h3 className="font-mono text-xs uppercase tracking-[0.14em]" style={{ color: "var(--gold)" }}>Řešení</h3>
          <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>{solution}</p>
        </div>
        <div>
          <h3 className="font-mono text-xs uppercase tracking-[0.14em]" style={{ color: "var(--gold)" }}>Výsledek</h3>
          <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>{result}</p>
        </div>
      </div>
      <div className="mt-7 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span key={tag} className="rounded-full border px-3 py-1 font-mono text-[10px]" style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}>
            {tag}
          </span>
        ))}
      </div>
      {external ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-apple btn-apple-primary mt-8"
          onClick={() => trackEvent("click_cta", { cta: id, location: "case_study" })}
        >
          {cta} →
        </a>
      ) : (
        <Link href={href} className="btn-apple btn-apple-primary mt-8" onClick={() => trackEvent("click_cta", { cta: id, location: "case_study" })}>
          {cta} →
        </Link>
      )}
    </>
  );

  return (
    <article className="section-apple border-t" style={{ borderColor: "var(--border)" }}>
      <div className={`container-apple grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${flip ? "lg:[&>*:first-child]:order-2" : ""}`}>
        <div>{content}</div>
        <div className="device-frame overflow-hidden">
          <img
            src={portalAsset(`/screenshots/${id}.jpg`, portalToken)}
            alt={`Screenshot projektu ${title}`}
            loading="lazy"
            className="aspect-[16/10] w-full object-cover object-top"
          />
        </div>
      </div>
    </article>
  );
}
