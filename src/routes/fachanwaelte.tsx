import { createFileRoute } from "@tanstack/react-router";
import { ChevronsRight } from "lucide-react";
import { A } from "@/components/site/A";
import { PageShell } from "@/components/site/Layout";
import pages from "@/data/pages.json";

const fa = pages.fachanwaelte;

export const Route = createFileRoute("/fachanwaelte")({
  head: () => ({ meta: [
    { title: "Fachanwälte: Verleihung einer Fachanwaltsbezeichnung | anwalt24" },
    { name: "description", content: "Wann Sie einen Fachanwalt brauchen und alle 24 Fachanwaltschaften im Überblick." },
    { property: "og:title", content: "Fachanwälte | anwalt24" },
    { property: "og:description", content: "Alle 24 Fachanwaltschaften im Überblick." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
  ] }),
  component: () => (
    <PageShell>
      <article className="mx-auto max-w-[1290px] space-y-4 px-4 py-10">
        <h1 className="font-display text-[33px]">{fa.title}</h1>
        {fa.intro.map((p) => <p key={p}>{p}</p>)}
        {fa.blocks.map((b) => (
          <section key={b.h} className="space-y-3 pt-4">
            <h2 className="font-display text-2xl text-ink-2">{b.h}</h2>
            {b.p.map((p) => <p key={p}>{p}</p>)}
          </section>
        ))}
        <ul className="grid gap-2 pt-2 sm:grid-cols-2 lg:grid-cols-3">
          {fa.list.map((i) => <li key={i.href}><A href={i.href} className="flex items-center gap-1 hover:text-primary"><ChevronsRight className="size-4 text-primary" />Fachanwalt {i.label}</A></li>)}
        </ul>
      </article>
    </PageShell>
  ),
});
