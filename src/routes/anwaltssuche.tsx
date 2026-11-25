import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/Layout";
import { LawyerSearchPage, type LawyerSearch } from "@/components/site/Lawyers";

const str = (v: unknown) => (typeof v === "string" && v ? v : undefined);

export const Route = createFileRoute("/anwaltssuche")({
  validateSearch: (s: Record<string, unknown>): LawyerSearch => {
    const out: LawyerSearch = {};
    const stadt = str(s["stadt"]); const rg = str(s["rechtsgebiet"]) ?? (typeof s["rechtsgebiet"] === "number" ? String(s["rechtsgebiet"]) : undefined); const fa = str(s["fachanwalt"]);
    if (stadt) out.stadt = stadt; if (rg) out.rechtsgebiet = rg; if (fa) out.fachanwalt = fa;
    return out;
  },
  head: () => ({ meta: [
    { title: "Anwaltssuche – Rechtsanwälte im Anwaltsverzeichnis | anwalt24" },
    { name: "description", content: "Finden Sie den passenden Rechtsanwalt nach Ort und Rechtsgebiet." },
    { property: "og:title", content: "Anwaltssuche – Rechtsanwälte im Anwaltsverzeichnis | anwalt24" },
    { property: "og:description", content: "Finden Sie den passenden Rechtsanwalt nach Ort und Rechtsgebiet." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
  ] }),
  component: Page,
});

function Page() {
  const search = Route.useSearch();
  return <PageShell><LawyerSearchPage key={JSON.stringify(search)} search={search} /></PageShell>;
}
