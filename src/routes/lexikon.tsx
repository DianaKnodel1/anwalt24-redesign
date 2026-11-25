import { createFileRoute } from "@tanstack/react-router";
import { DbList, type DbData } from "@/components/site/DbList";
import { PageShell } from "@/components/site/Layout";
import pages from "@/data/pages.json";

export const Route = createFileRoute("/lexikon")({
  head: () => ({ meta: [
    { title: "Rechtswörterbuch – Rechtslexikon | anwalt24" },
    { name: "description", content: "Rechtslexikon mit über 3.210 Fachbegriffen, Definitionen und Erläuterungen." },
    { property: "og:title", content: "Rechtswörterbuch | anwalt24" },
    { property: "og:description", content: "Juristische Fachbegriffe verständlich erklärt." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
  ] }),
  component: () => <PageShell><DbList data={pages.lexikon as DbData} placeholder="Fachbegriff suchen, z. B. Prozessvollmacht" /></PageShell>,
});
