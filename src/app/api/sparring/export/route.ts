import { NextResponse } from "next/server";

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const CONTACT_TO = "info@petrpiskacek.cz";
const BUILD_LINK = "https://petrpiskacek.cz/?tema=AI%20agenti%20a%20autonomn%C3%AD%20syst%C3%A9my#contact";

function esc(value: string) {
  return value.replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch] ?? ch);
}

function clean(value: unknown, max: number): string {
  return String(value ?? "").trim().slice(0, max);
}

type BlockPayload = { title?: string; rows?: [string, string][]; expansion?: string };

/** Sparring export: shrnutí → e-mail návštěvníkovi (+ .txt příloha) a kopie Petrovi. */
export async function POST(req: Request) {
  let body: {
    email?: string; consent?: boolean; prompt?: string;
    answers?: { q?: string; a?: string }[];
    blocks?: BlockPayload[];
    website?: string;
  };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Chybný požadavek." }, { status: 400 });
  }

  if (body.website) return NextResponse.json({ ok: true });

  const email = clean(body.email, 200).toLowerCase();
  const prompt = clean(body.prompt, 1000);
  if (!EMAIL_RE.test(email)) return NextResponse.json({ error: "Zkontroluj prosím e-mail." }, { status: 400 });
  if (!body.consent) return NextResponse.json({ error: "Bez souhlasu ti návrh poslat nemůžu." }, { status: 400 });
  if (!prompt) return NextResponse.json({ error: "Chybí zadání projektu." }, { status: 400 });

  const answers = (body.answers ?? [])
    .filter((a) => a && a.q && String(a.a).trim())
    .slice(0, 12)
    .map((a) => ({ q: clean(a.q, 300), a: clean(a.a, 500) }));
  const blocks = (body.blocks ?? [])
    .filter((b) => b && b.title)
    .slice(0, 6)
    .map((b) => ({
      title: clean(b.title, 80),
      rows: (b.rows ?? []).slice(0, 10).map(([k, v]) => [clean(k, 60), clean(v, 400)] as [string, string]),
      expansion: clean(b.expansion, 2000),
    }));

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error("sparring-export: RESEND_API_KEY chybí");
    return NextResponse.json({ error: "Odeslání teď nejde. Zkus to za chvíli." }, { status: 503 });
  }

  // Plain text pro přílohu i Petrovi kopii
  const lines: string[] = [];
  lines.push("Návrh projektu — Sparring (petrpiskacek.cloud/challenge)");
  lines.push("");
  lines.push("Zadání:");
  lines.push(prompt);
  if (answers.length > 0) {
    lines.push("");
    lines.push("Doplňující odpovědi:");
    for (const a of answers) lines.push(`- ${a.q}: ${a.a}`);
  }
  for (const b of blocks) {
    lines.push("");
    lines.push(`## ${b.title}`);
    for (const [k, v] of b.rows) lines.push(`${k}: ${v}`);
    if (b.expansion) lines.push(`Rozšíření: ${b.expansion}`);
  }
  lines.push("");
  lines.push("Vygenerováno na Sparringu — https://petrpiskacek.cloud/challenge");
  const plain = lines.join("\n");

  // HTML pro návštěvníka
  const answerHtml = answers.length
    ? `<h3 style="margin:20px 0 6px;">Tvoje odpovědi</h3>${answers
        .map((a) => `<p style="margin:4px 0;"><strong>${esc(a.q)}</strong><br>${esc(a.a)}</p>`)
        .join("")}`
    : "";
  const blockHtml = blocks
    .map(
      (b) =>
        `<h3 style="margin:20px 0 6px;">${esc(b.title)}</h3>${b.rows
          .map(([k, v]) => `<p style="margin:4px 0;"><strong>${esc(k)}:</strong> ${esc(v)}</p>`)
          .join("")}${b.expansion ? `<p style="margin:8px 0 0; color:#666;">${esc(b.expansion)}</p>` : ""}`,
    )
    .join("");

  const subject = `Tvůj návrh: ${prompt.slice(0, 60)}${prompt.length > 60 ? "…" : ""}`;

  const userHtml = `
  <div style="font-family: -apple-system, 'Segoe UI', Roboto, sans-serif; max-width: 560px; margin: 0 auto; color: #1a1a1f; line-height: 1.6;">
    <h1 style="font-size: 22px; margin: 0 0 12px;">Tvůj projektový návrh</h1>
    <p style="margin: 0 0 16px;">Tady je shrnutí, které jsme spolu promysleli na Sparringu. Textová verze je v příloze — můžeš si ji uložit.</p>
    <p style="margin: 0 0 16px; background:#f6f4ee; border-radius: 10px; padding: 12px 14px;"><strong>Zadání:</strong><br>${esc(prompt)}</p>
    ${answerHtml}
    ${blockHtml}
    <p style="margin: 24px 0 0;">Kopii jsem si nechal poslat i já — když budeš chtít, můžu se ti k projektu ozvat a probereme ho do hloubky.</p>
    <p style="margin: 16px 0 8px;"><a href="${BUILD_LINK}" style="display:inline-block; background:#d4a94f; color:#000; text-decoration:none; padding:12px 24px; border-radius:999px; font-weight:600;">Chci to postavit s Petrem →</a></p>
    <p style="margin: 24px 0 0; color:#999; font-size:12px;">Petr Piskáček · petrpiskacek.cloud</p>
  </div>`;

  const ownerHtml = `
  <div style="font-family: -apple-system, 'Segoe UI', Roboto, sans-serif; max-width: 560px; margin: 0 auto; color: #1a1a1f; line-height: 1.6;">
    <h2 style="font-size: 18px; margin: 0 0 12px;">Nová poptávka ze Sparringu</h2>
    <p><strong>E-mail:</strong> ${esc(email)}</p>
    <p><strong>Zadání:</strong><br>${esc(prompt)}</p>
    ${answerHtml}
    ${blockHtml}
    <p style="margin: 16px 0 0; color:#666; font-size:12px;">Zdroj: Sparring export (petrpiskacek.cloud/challenge)</p>
  </div>`;

  const from = process.env.RESEND_FROM_EMAIL ?? "Petr Piskáček <noreply@petrpiskacek.cz>";

  try {
    const [userRes, ownerRes] = await Promise.all([
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from,
          to: [email],
          subject,
          html: userHtml,
          attachments: [
            {
              filename: "navrh-projektu-sparring.txt",
              content: Buffer.from(plain, "utf8").toString("base64"),
            },
          ],
        }),
      }),
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from,
          to: [CONTACT_TO],
          reply_to: [email],
          subject: `Sparring: ${prompt.slice(0, 60)}`,
          html: ownerHtml,
        }),
      }),
    ]);
    if (!userRes.ok || !ownerRes.ok) {
      console.error("sparring-export resend error", userRes.status, ownerRes.status);
      return NextResponse.json({ error: "Odeslání se nepovedlo. Zkus to znovu." }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("sparring-export error", e);
    return NextResponse.json({ error: "Chyba spojení. Zkus to znovu." }, { status: 500 });
  }
}
