import { createFileRoute } from "@tanstack/react-router";
import { A } from "@/components/site/A";
import { SearchBox } from "@/components/site/DbList";
import { PageShell } from "@/components/site/Layout";
import pages from "@/data/pages.json";
import { useState } from "react";

const sources = [
  { name: "Gesetze", items: pages.gesetze.items },
  { name: "Urteile", items: pages.urteile.items },
  { name: "Rechtswörterbuch", items: pages.lexikon.items },
  { name: "Fachartikel", items: pages.fachartikel.articles.map((a) => ({ title: a.title, href: a.href, excerpt: a.text })) },
];

export const Route = createFileRoute("/suche")({
  validateSearch: (s: Record<string, unknown>): { q?: string } => (typeof s["q"] === "string" ? { q: s["q"] } : {}),
  head: () => ({ meta: [
    { title: "Suche nach Rechtsgrundlagen | anwalt24" },
    { name: "description", content: "Durchsuchen Sie Gesetze, Urteile, Rechtswörterbuch und Fachartikel." },
    { property: "og:title", content: "Suche | anwalt24" },
    { property: "og:description", content: "Gesetze, Urteile, Rechtswörterbuch und Fachartikel durchsuchen." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
  ] }),
  component: Page,
});

function Page() {
  const { q: initial } = Route.useSearch();
  const [q, setQ] = useState(initial ?? "");
  const t = q.trim().toLowerCase();
  const results = sources.map((s) => ({ ...s, items: t ? s.items.filter((i) => (i.title + " " + i.excerpt).toLowerCase().includes(t)) : [] }));
  const total = results.reduce((n, r) => n + r.items.length, 0);
  return (
    <PageShell>
      <div className="mx-auto max-w-[1290px] px-4 py-10">
        <h1 className="font-display text-[33px]">Suche nach Rechtsgrundlagen</h1>
        <div className="mt-4"><SearchBox value={q} onChange={setQ} placeholder="Suchbegriff eingeben" /></div>
        {t && <p className="mt-4 text-muted-foreground">{total} Treffer für „{q}“</p>}
        {results.filter((r) => r.items.length).map((r) => (
          <section key={r.name} className="mt-8">
            <h2 className="border-b border-border pb-2 font-display text-2xl">{r.name}</h2>
            <ul className="divide-y divide-border">{r.items.map((i) => <li key={i.href} className="py-4"><A href={i.href} className="text-lg font-semibold text-ink-2 hover:text-primary">{i.title}</A><p className="mt-1 text-sm text-muted-foreground">{i.excerpt.slice(0, 220)}…</p></li>)}</ul>
          </section>
        ))}
      </div>
    </PageShell>
  );
}
