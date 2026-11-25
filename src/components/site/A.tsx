import type { AnchorHTMLAttributes } from "react";

const SITE = "https://www.anwalt24.de";

/** Turns anwalt24.de links into pages of this site where one exists; other links open in a new tab. */
export function toInternal(href: string): string | null {
  if (!href) return null;
  if (href.startsWith("/") || href.startsWith("#")) return href;
  if (!href.startsWith(SITE)) return null;
  const url = new URL(href);
  const p = url.pathname.replace(/\/$/, "");
  const q = url.searchParams;
  if (p === "" ) return "/";
  if (p === "/rechtsanwalt/rechtsanwaltssuche") return "/anwaltssuche" + url.search;
  if (p === "/anwaltssuche") return "/kartensuche" + url.search;
  if (p === "/fachanwaelte") return "/fachanwaelte";
  if (p.startsWith("/fachanwaelte/fachanwalt-")) return "/anwaltssuche?fachanwalt=" + encodeURIComponent(p.replace("/fachanwaelte/fachanwalt-", ""));
  if (p === "/fachartikel") return "/fachartikel";
  if (/^\/fachartikel\/[^/]+$/.test(p)) return "/fachartikel?thema=" + p.split("/")[2];
  if (["/gesetze", "/urteile", "/lexikon"].includes(p) && !q.toString()) return p;
  return null;
}

export function A({ href = "", ...rest }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  const internal = toInternal(href);
  if (internal !== null) return <a href={internal} {...rest} />;
  return <a href={href} target="_blank" rel="noopener noreferrer" {...rest} />;
}
