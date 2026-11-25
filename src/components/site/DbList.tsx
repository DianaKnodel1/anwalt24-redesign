import { ChevronsRight, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { A } from "./A";

export type DbData = {
  filters: { title: string; items: { label: string; href: string; sub: boolean }[] }[];
  introTitle?: string;
  intro: string[];
  title?: string;
  count?: string;
  items: { title: string; href: string; excerpt: string }[];
};

export function Filters({ data }: { data: DbData["filters"] }) {
  return (
    <aside className="space-y-6">
      <h2 className="border-b border-border pb-2 text-xl">Filter</h2>
      {data.map((f) => (
        <div key={f.title}>
          <h3 className="mb-2 font-semibold uppercase text-ink-2">{f.title}</h3>
          <ul className="space-y-1 text-sm">
            {f.items.map((i) => (
              <li key={i.label} className={i.sub ? "pl-4" : ""}>
                <A href={i.href} className="flex gap-1 hover:text-primary"><ChevronsRight className="mt-0.5 size-3.5 shrink-0 text-primary" />{i.label}</A>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </aside>
  );
}

export function SearchBox({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder: string }) {
  return (
    <label className="flex items-center gap-2 border border-input bg-background px-3">
      <Search className="size-4 text-muted-foreground" />
      <input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className="h-11 flex-1 bg-transparent outline-none" />
    </label>
  );
}

export function DbList({ data, placeholder, initialQuery = "" }: { data: DbData; placeholder: string; initialQuery?: string }) {
  const [q, setQ] = useState(initialQuery);
  const items = useMemo(() => {
    const t = q.trim().toLowerCase();
    return t ? data.items.filter((i) => (i.title + " " + i.excerpt).toLowerCase().includes(t)) : data.items;
  }, [q, data.items]);
  return (
    <div className="mx-auto grid max-w-[1290px] gap-10 px-4 py-10 lg:grid-cols-[260px_1fr]">
      {data.filters.length > 0 ? <Filters data={data.filters} /> : <div className="hidden lg:block" />}
      <div>
        {data.introTitle && <h2 className="mb-3 font-display text-2xl text-ink-2">{data.introTitle}</h2>}
        <div className="space-y-3 text-sm leading-relaxed">{data.intro.map((p) => <p key={p}>{p}</p>)}</div>
        <div className="mt-6"><SearchBox value={q} onChange={setQ} placeholder={placeholder} /></div>
        <h1 className="mt-10 font-display text-[33px]">{data.title}</h1>
        <p className="mt-1 text-muted-foreground">{data.count}</p>
        <ul className="mt-6 divide-y divide-border border-y border-border">
          {items.map((i) => (
            <li key={i.href} className="py-5">
              <h2 className="text-xl font-semibold text-ink-2 hover:text-primary"><A href={i.href}>{i.title}</A></h2>
              <p className="mt-2 text-sm text-muted-foreground">…{i.excerpt}…</p>
            </li>
          ))}
          {items.length === 0 && <li className="py-6 text-muted-foreground">Keine Treffer für „{q}“.</li>}
        </ul>
      </div>
    </div>
  );
}
