import { createFileRoute } from "@tanstack/react-router";
import { ChevronsRight } from "lucide-react";
import { useState } from "react";
import { A } from "@/components/site/A";
import { SearchBox } from "@/components/site/DbList";
import { PageShell } from "@/components/site/Layout";
import { mainMenu } from "@/data/menu";
import pages from "@/data/pages.json";

const fx = pages.fachartikel;
const themes = mainMenu.find((m) => m.label === "Fachartikel")?.items ?? [];

export const Route = createFileRoute("/fachartikel")({
  validateSearch: (s: Record<string, unknown>): { thema?: string } => (typeof s["thema"] === "string" ? { thema: s["thema"] } : {}),
  head: () => ({ meta: [
    { title: "Fachartikel unserer Rechtsanwälte | anwalt24" },
    { name: "description", content: "Über 50.000 Fachartikel von Rechtsanwälten zu allen Rechtsgebieten." },
    { property: "og:title", content: "Fachartikel | anwalt24" },
    { property: "og:description", content: "Die aktuellsten Fachartikel unserer Rechtsanwälte." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
  ] }),
  component: Page,
});

function Page() {
  const { thema } = Route.useSearch();
  const [q, setQ] = useState("");
  const t = q.trim().toLowerCase();
  const themeName = themes.find((x) => x.href.endsWith("/" + thema))?.label;
  const arts = fx.articles.filter((a) => (!t || (a.title + a.text + a.field).toLowerCase().includes(t)) && (!thema || a.fieldHref.endsWith("/" + thema)));
  const blocks = fx.themes.filter((b) => (!thema || b.more?.endsWith("/" + thema)) && (!t || b.links.some((l) => l.title.toLowerCase().includes(t))));
  return (
    <PageShell>
      <div className="mx-auto grid max-w-[1290px] gap-10 px-4 py-10 lg:grid-cols-[260px_1fr]">
        <aside>
          <h2 className="border-b border-border pb-2 text-xl">Themen</h2>
          <ul className="mt-3 space-y-1 text-sm">
            <li><a href="/fachartikel" className="flex gap-1 hover:text-primary"><ChevronsRight className="mt-0.5 size-3.5 text-primary" />Alle Themen</a></li>
            {themes.map((x) => <li key={x.href}><A href={x.href} className={`flex gap-1 hover:text-primary ${x.label === themeName ? "font-semibold text-primary" : ""}`}><ChevronsRight className="mt-0.5 size-3.5 shrink-0 text-primary" />{x.label}</A></li>)}
          </ul>
        </aside>
        <div>
          <h2 className="font-display text-2xl text-ink-2">{fx.introTitle}</h2>
          <p className="mt-2">{fx.intro}</p>
          <div className="mt-4"><SearchBox value={q} onChange={setQ} placeholder="Fachartikel durchsuchen" /></div>
          <h1 className="mt-10 font-display text-[33px]">{themeName ? `Fachartikel: ${themeName}` : fx.title}</h1>
          <div className="mt-6 space-y-12">
            {arts.map((a) => (
              <article key={a.href}>
                <div className="flex flex-col gap-4 sm:flex-row">
                  <img src={a.img} alt={a.field} loading="lazy" className="aspect-[9/5] w-full shrink-0 object-cover sm:w-[200px]" />
                  <div className="space-y-2">
                    <h3 className="text-[22px] font-semibold leading-snug text-ink-2 hover:text-primary"><A href={a.href}>{a.title}</A></h3>
                    <A href={a.fieldHref} className="flex items-center text-muted-foreground"><ChevronsRight className="size-4 text-primary" />{a.field}</A>
                    <p className="text-muted-foreground">{a.date}<span className="mx-3">•</span>{a.reads} Mal gelesen</p>
                    <p>{a.text}</p>
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-4 bg-band px-8 py-4">
                  {a.authorImg && <img src={a.authorImg} alt={a.author} className="size-[75px] rounded-full border border-ink object-cover" />}
                  <p>{a.published ? "Veröffentlicht von " : ""}{a.authorTitle} <A href={a.authorHref} className="text-primary">{a.author}</A> aus {a.city}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-12 space-y-12">
            {blocks.map((b) => {
              const [first, ...rest] = b.links;
              return (
                <section key={b.title}>
                  <h2 className="mb-4 border-b border-border pb-2 font-display text-2xl">{b.title}</h2>
                  {first && (
                    <div className="flex flex-col gap-4 sm:flex-row">
                      {b.img && <img src={b.img} alt={b.title} loading="lazy" className="aspect-[9/5] w-full shrink-0 object-cover sm:w-[200px]" />}
                      <div className="space-y-2">
                        <h3 className="text-xl font-semibold text-ink-2 hover:text-primary"><A href={first.href}>{first.title}</A></h3>
                        <p className="text-muted-foreground">{first.date}<span className="mx-3">•</span>{first.reads} Mal gelesen</p>
                        <p className="text-sm">{first.text}</p>
                      </div>
                    </div>
                  )}
                  <ul className="mt-4 space-y-1">{rest.map((l) => <li key={l.href}><A href={l.href} className="flex gap-1 hover:text-primary"><ChevronsRight className="mt-1 size-4 shrink-0 text-primary" />{l.title}</A></li>)}</ul>
                  {b.more && <A href={b.more} className="mt-3 inline-block text-primary">weitere Artikel ansehen</A>}
                </section>
              );
            })}
          </div>
          {arts.length === 0 && blocks.length === 0 && <p className="mt-6 text-muted-foreground">Keine Fachartikel gefunden.</p>}
        </div>
      </div>
    </PageShell>
  );
}
