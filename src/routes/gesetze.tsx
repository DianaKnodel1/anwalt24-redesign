import { createFileRoute } from "@tanstack/react-router";
import { DbList, type DbData } from "@/components/site/DbList";
import { PageShell } from "@/components/site/Layout";
import pages from "@/data/pages.json";

export const Route = createFileRoute("/gesetze")({
  head: () => ({ meta: [
    { title: "Gesetze – Gesetzestexte durchsuchen | anwalt24" },
    { name: "description", content: "Über 142.126 Gesetzestexte: Bundesrecht, Landesrecht aller 16 Bundesländer und Berufsordnungen." },
    { property: "og:title", content: "Gesetze | anwalt24" },
    { property: "og:description", content: "Gesetzestexte und Berufsordnungen kostenfrei einsehen und durchsuchen." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
  ] }),
  component: () => <PageShell><DbList data={pages.gesetze as DbData} placeholder="In Gesetzen suchen, z. B. BGB" /></PageShell>,
});
