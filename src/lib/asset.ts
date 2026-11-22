/**
 * Portálový token pro statické assety.
 *
 * OpenClaw portál chrání KAŽDÝ request tokenem v query stringu.
 * HTML dokument token má, ale `<img src="/screenshots/x.jpg">` ne —
 * a portál ho odmítne 401kou. Prohlížeč pak ukáže rozbitý obrázek.
 *
 * Tohle ho doplní. Bez tokenu (produkce) vrací čistou cestu.
 */

const PORTAL_PARAM = "openclaw_portal";

/** Klientská varianta — čte token z aktuální URL. */
export function portalAsset(path: string, token?: string | null): string {
  const t =
    token ??
    (typeof window !== "undefined"
      ? new URLSearchParams(window.location.search).get(PORTAL_PARAM)
      : null);

  if (!t) return path;

  const sep = path.includes("?") ? "&" : "?";
  return `${path}${sep}${PORTAL_PARAM}=${encodeURIComponent(t)}`;
}
