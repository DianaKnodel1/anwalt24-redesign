import { createFileRoute } from "@tanstack/react-router";
import { DbList, type DbData } from "@/components/site/DbList";
import { PageShell } from "@/components/site/Layout";
import pages from "@/data/pages.json";

export const Route = createFileRoute("/urteile")({
  head: () => ({ meta: [
    { title: "Urteile – Gerichtsbeschlüsse durchsuchen | anwalt24" },
    { name: "description", content: "Über 510.356 bundesgerichtliche Entscheidungen kostenlos durchsuchen." },
    { property: "og:title", content: "Urteile | anwalt24" },
    { property: "og:description", content: "Aktuelle Entscheidungen von BGH, BVerfG, BSG und weiteren Bundesgerichten." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
  ] }),
  component: () => <PageShell><DbList data={pages.urteile as DbData} placeholder="In Urteilen suchen, z. B. BGH" /></PageShell>,
});
