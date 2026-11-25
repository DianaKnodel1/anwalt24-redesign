import { ChevronsRight, MapPin } from "lucide-react";
import { useMemo, useState } from "react";
import pages from "@/data/pages.json";
import { allFields } from "@/data/menu";
import { A } from "./A";

type Lawyer = { img: string; alt: string; href: string; spec: string[]; lines: string[]; fields: string[] };
const data = pages.lawyers as { title: string; cities: { label: string; href: string }[]; fields: { label: string; href: string }[]; list: Lawyer[] };

export const slug = (s: string) => s.toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function parse(l: Lawyer) {
  const zipLine = l.lines.find((x) => /^\d{5}/.test(x)) ?? "";
  const city = zipLine.replace(/^\d{5}/, "").trim();
  const zip = zipLine.slice(0, 5);
  const idx = l.lines.indexOf(zipLine);
  const street = idx > 0 ? l.lines[idx - 1] : "";
  const name = l.alt.replace(/^(Profilbild )?Rechtsanwält?(in)?\s*/, "");
  const head = l.lines.filter((x) => x !== zipLine && x !== street);
  const fields: string[] = []; const services: string[] = []; let svc = false;
  for (const f of l.fields) { if (f === "Services:") { svc = true; continue; } (svc ? services : fields).push(f); }
  return { name, city, zip, street, head, fields, services };
}

export type LawyerSearch = { stadt?: string; rechtsgebiet?: string; fachanwalt?: string };

export function LawyerSearchPage({ search, map }: { search: LawyerSearch; map?: boolean }) {
  const [cityQ, setCityQ] = useState(search.stadt ?? "");
  const fieldLabel = search.rechtsgebiet && search.rechtsgebiet !== "All" ? allFields.find(([, v]) => v === search.rechtsgebiet)?.[0] : undefined;
  const [field, setField] = useState(fieldLabel ?? "");
  const spec = search.fachanwalt ? search.fachanwalt.replace(/-/g, " ") : "";
  const list = useMemo(() => data.list.map((l) => ({ l, p: parse(l) })).filter(({ l, p }) => {
    if (cityQ && !slug(p.city).includes(slug(cityQ)) && p.zip !== cityQ) return false;
    if (field && !p.fields.some((f) => f.toLowerCase() === field.toLowerCase())) return false;
    if (spec && !l.spec.some((s) => slug(s).includes(slug(spec)))) return false;
    return true;
  }), [cityQ, field, spec]);
  const cityName = data.cities.find((c) => c.href.endsWith("stadt=" + cityQ))?.label ?? cityQ;
  const base = map ? "/kartensuche" : "/anwaltssuche";

  return (
    <div className="mx-auto grid max-w-[1290px] gap-10 px-4 py-10 lg:grid-cols-[260px_1fr]">
      <aside className="space-y-6">
        <h2 className="border-b border-border pb-2 text-xl">Filter</h2>
        <FilterList title="Top-100 Städte" items={data.cities.slice(0, 25).map((c) => ({ label: c.label, href: `${base}?stadt=${c.href.split("stadt=")[1]}` }))} />
        <FilterList title="Rechtsgebiete" items={data.fields.slice(0, 25).map((c) => ({ label: c.label, href: `${base}?rechtsgebiet=${c.href.split("rechtsgebiet=")[1]}` }))} />
      </aside>
      <div>
        <div className="bg-secondary p-6 text-secondary-foreground">
          <p className="mb-4 font-display text-2xl">Finden Sie den passenden Rechtsanwalt!</p>
          <div className="flex flex-col gap-2 sm:flex-row">
            <input value={cityName} onChange={(e) => setCityQ(e.target.value)} placeholder="Ort oder PLZ" className="h-10 flex-1 bg-background px-3 text-foreground outline-none" aria-label="Ort" />
            <select value={field} onChange={(e) => setField(e.target.value)} className="h-10 flex-1 bg-background px-3 text-foreground" aria-label="Rechtsgebiet">
              <option value="">Alle Rechtsgebiete</option>
              {allFields.slice(1).map(([l, v]) => <option key={l + v} value={l}>{l}</option>)}
            </select>
          </div>
        </div>
        {map && (
          <div className="mt-6 overflow-hidden border border-border">
            <iframe title="Karte" className="h-[380px] w-full" loading="lazy" src={`https://www.openstreetmap.org/export/embed.html?bbox=5.8,47.2,15.1,55.1&layer=mapnik`} />
          </div>
        )}
        <h1 className="mt-8 font-display text-[33px]">{data.title}</h1>
        <p className="mt-1 text-muted-foreground">{list.length} Anwälte{cityName ? ` in ${cityName}` : ""}{field ? ` · ${field}` : ""}{spec ? ` · Fachanwalt ${spec}` : ""}</p>
        <ul className="mt-6 space-y-5">
          {list.map(({ l, p }) => (
            <li key={l.href} className="flex flex-col gap-5 border border-border p-5 sm:flex-row">
              <A href={l.href} className="shrink-0"><img src={l.img} alt={l.alt} loading="lazy" className="size-32 bg-muted object-cover" /></A>
              <div className="flex-1 space-y-2">
                {l.spec.length > 0 && <ul className="text-sm text-primary">{l.spec.map((s) => <li key={s}>{s}</li>)}</ul>}
                <h2 className="text-xl font-semibold text-ink-2 hover:text-primary"><A href={l.href}>{p.head.join(" · ") || p.name}</A></h2>
                <p className="flex items-center gap-1 text-sm text-muted-foreground"><MapPin className="size-4 text-primary" />{p.street}, {p.zip} {p.city}</p>
                {p.fields.length > 0 && <p className="text-sm"><span className="font-semibold">Rechtsgebiete:</span> {p.fields.join(", ")}</p>}
                {p.services.length > 0 && <p className="text-sm"><span className="font-semibold">Services:</span> {p.services.join(", ")}</p>}
              </div>
              <div className="flex shrink-0 flex-col gap-2 self-start">
                <A href={l.href} className="bg-primary px-4 py-2 text-center text-sm uppercase text-primary-foreground">Zum Profil</A>
                <A href={l.href + "/contact"} className="border border-primary px-4 py-2 text-center text-sm text-primary">Nachricht senden</A>
              </div>
            </li>
          ))}
          {list.length === 0 && (
            <li className="border border-border p-6 text-muted-foreground">
              In dieser Auswahl ist kein Anwalt enthalten. <A className="text-primary" href={`https://www.anwalt24.de/rechtsanwalt/rechtsanwaltssuche?stadt=${slug(cityQ)}`}>Alle Ergebnisse auf anwalt24.de ansehen</A>
            </li>
          )}
        </ul>
      </div>
    </div>
  );
}

function FilterList({ title, items }: { title: string; items: { label: string; href: string }[] }) {
  return (
    <div>
      <h3 className="mb-2 font-semibold uppercase text-ink-2">{title}</h3>
      <ul className="space-y-1 text-sm">{items.map((i) => <li key={i.href}><a href={i.href} className="flex gap-1 hover:text-primary"><ChevronsRight className="mt-0.5 size-3.5 shrink-0 text-primary" />{i.label}</a></li>)}</ul>
    </div>
  );
}
