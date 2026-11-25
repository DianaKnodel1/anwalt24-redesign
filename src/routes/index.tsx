import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { ArrowRight, Building2, ChevronDown, ChevronsRight, Newspaper, Search } from "lucide-react";
import { articles, authors, benefits, cities, facts, fields, navItems } from "@/data/home";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "anwalt24 – Finden Sie den passenden Rechtsanwalt!" },
      { name: "description", content: "Über 4.000 Anwälte stehen Ihnen auf anwalt24 für Ihre rechtlichen Fragen zur Verfügung." },
      { property: "og:title", content: "anwalt24 – Finden Sie den passenden Rechtsanwalt!" },
      { property: "og:description", content: "Über 4.000 Anwälte stehen Ihnen auf anwalt24 für Ihre rechtlichen Fragen zur Verfügung." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="font-sans">
      <div className="mx-auto flex max-w-[1290px] items-center justify-between px-4 py-3 text-sm text-muted-foreground">
        <img src="/images/wk.svg" alt="Wolters Kluwer" className="h-4" />
        <div className="flex gap-4"><a href="#anwaelte" className="border-r border-border pr-4 hover:text-foreground">Für Rechtsanwälte</a><a href="#" className="hover:text-foreground">Anmelden</a></div>
      </div>
      <header className="bg-secondary text-secondary-foreground">
        <div className="mx-auto flex max-w-[1290px] flex-wrap items-center gap-6 px-4 py-2.5">
          <img src="/images/logo.svg" alt="anwalt24" className="h-9" />
          <nav className="flex flex-1 flex-wrap gap-x-6 gap-y-1">{navItems.map((n) => <a key={n} href="#" className="hover:text-primary">{n}</a>)}</nav>
          <form className="flex" onSubmit={(e) => e.preventDefault()}>
            <label className="flex items-center gap-2 bg-background px-3 text-foreground"><Search className="size-4 text-muted-foreground" /><input placeholder="Rechtsgrundlagen" className="h-10 w-44 bg-transparent outline-none" /></label>
            <button className="bg-primary px-6 text-primary-foreground" aria-label="Suchen"><ArrowRight className="size-5" /></button>
          </form>
        </div>
      </header>

      <section className="relative flex min-h-[444px] items-end justify-center bg-cover bg-center px-4 pb-3" style={{ backgroundImage: "url(/images/hero.jpg)" }}>
        <div className="relative w-full max-w-[650px]">
          <p className="absolute -top-24 right-0 w-[155px] bg-secondary p-3.5 text-[11px] leading-snug text-secondary-foreground">Über 4.000 Anwälte stehen Ihnen auf unserem Portal für Ihre rechtlichen Fragen zur Verfügung.</p>
          <div className="bg-secondary px-8 py-10 text-secondary-foreground">
            <h1 className="mb-6 font-display text-3xl md:text-[33px]">Finden Sie den passenden Rechtsanwalt!</h1>
            <form className="flex flex-col gap-2 sm:flex-row" onSubmit={(e) => e.preventDefault()}>
              <input defaultValue="Gütersloh" className="h-9 flex-1 bg-background px-3 text-center text-foreground outline-none" aria-label="Ort" />
              <label className="relative flex-1"><select aria-label="Rechtsgebiet" className="h-9 w-full appearance-none bg-background px-3 text-center text-foreground">{fields.map((f) => <option key={f}>{f}</option>)}</select><ChevronDown className="pointer-events-none absolute right-3 top-2 size-5 text-primary" /></label>
              <button className="h-9 bg-primary px-6 uppercase text-primary-foreground hover:opacity-90">Suchen</button>
            </form>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1290px] gap-8 px-4 py-14 md:grid-cols-3">
        <Box icon={<span className="font-bold">a24</span>} title="Anwalt24-Fakten">{facts.map((f) => <Item key={f}>{f}</Item>)}</Box>
        <Box icon={<Building2 />} title="Topstädte">{cities.map((c) => <Item key={c.name}>{c.name} <span className="text-muted-foreground">({c.count} Anwälte)</span></Item>)}</Box>
        <Box icon={<Newspaper />} title="Die Top 5 Autoren">{authors.map((a) => <Item key={a.name}>{a.name} <span className="text-muted-foreground">aus</span> {a.city}</Item>)}</Box>
      </section>

      <section className="mx-auto max-w-[1290px] space-y-4 px-4 pb-12">
        <h2 className="font-display text-3xl text-primary">NEU: LTO Anwaltsprofil - exklusiv für anwalt24-Kund:innen</h2>
        <p>Mit dem neuen LTO Anwaltsprofil ergänzen Sie Ihre bestehende Online-Präsenz um eine professionelle Expertenseite auf Deutschlands reichweitenstärkstem Online-Nachrichtenportal für Juristinnen und Juristen.</p>
        <p>Präsentieren Sie Ihre fachlichen Schwerpunkte, Qualifikationen und Veröffentlichungen dort, wo täglich juristische Fachinformationen, Branchentrends und aktuelle Rechtsthemen von Kolleginnen und Kollegen, Kanzleien, Unternehmen sowie potenziellen Mandantinnen und Mandanten verfolgt werden.</p>
        <p>Zeigen Sie wofür Sie stehen und nutzen Sie die enorme Reichweite von LTO, um Ihre digitale Präsenz abzurunden.</p>
        <a href="https://www.lto.de/anwaltsprofile/buchen-j-azrp-aw24" className="inline-block font-bold text-primary">Mehr erfahren</a>
      </section>

      <section className="bg-muted py-12">
        <div className="mx-auto grid max-w-[1290px] gap-6 px-4 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((a) => (
            <article key={a.title} className="flex flex-col bg-card shadow-sm">
              <img src={a.img} alt={a.field} loading="lazy" className="aspect-[16/9] w-full object-cover" />
              <div className="flex flex-1 flex-col gap-2 p-5">
                <a href="#" className="text-sm text-primary">{a.field}</a>
                <h3 className="font-display text-lg font-semibold leading-snug">{a.title}</h3>
                <p className="text-xs text-muted-foreground">25.11.2026 · {a.reads} Mal gelesen</p>
                {a.text && <p className="text-sm">{a.text}</p>}
                <div className="mt-auto flex items-center gap-3 border-t border-border pt-4 text-sm">
                  <img src={a.author.img} alt={a.author.name} className="size-11 rounded-full object-cover" />
                  <div><p className="text-xs text-muted-foreground">Veröffentlicht von Rechtsanwalt</p><p className="font-semibold">{a.author.name}</p><p className="text-xs">aus {a.author.city} · <a href="#" className="text-primary">Nachricht senden</a></p></div>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-8 text-center"><a href="#" className="inline-block bg-primary px-8 py-3 uppercase text-primary-foreground">Mehr Fachartikel</a></div>
      </section>

      <section id="anwaelte" className="mx-auto max-w-[1290px] px-4 py-14 text-center">
        <h2 className="font-display text-3xl">Für Rechtsanwälte</h2>
        <p className="mt-2 text-xl text-primary">Viele Mandanten für wenig Geld</p>
        <p className="mx-auto mt-4 max-w-3xl">Mit den Produkten von anwalt24 bieten wir Ihnen die ideale Lösung für ein erfolgreiches Anwalts- und Kanzleimarketing im Internet. Mit einem Eintrag auf anwalt24 haben Sie die Möglichkeit, mit einem Klick gefunden zu werden und sich mit Ihrem Beratungsangebot den potenziellen Mandanten kompetent und hochwertig zu präsentieren.</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{benefits.map((b) => <div key={b} className="border border-border p-6 font-semibold">{b}</div>)}</div>
        <a href="#" className="mt-8 inline-block bg-primary px-8 py-3 font-semibold uppercase text-primary-foreground">Jetzt Premium-Profil sichern!</a>
      </section>

      <footer className="bg-secondary text-secondary-foreground">
        <div className="mx-auto flex max-w-[1290px] flex-wrap items-center justify-between gap-6 px-4 py-10 text-sm">
          <div className="space-y-1"><p>Service- &amp; Hilfeportal <a className="text-primary" href="https://hilfe.wolterskluwer.de/">hilfe.wolterskluwer.de</a></p><p>Telefon <a className="text-primary" href="tel:+49223337607250">02233 3760 - 7250</a></p><p className="flex gap-4 pt-2"><a href="https://www.facebook.com/anwalt24.de">Facebook</a><a href="https://twitter.com/anwalt24de">Twitter</a></p></div>
          <div className="text-right"><img src="/images/wk-positive.svg" alt="Wolters Kluwer Deutschland GmbH" className="ml-auto h-6" /><p className="mt-2 opacity-70">When you have to be right</p></div>
        </div>
      </footer>
    </div>
  );
}

function Box({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <div>
      <div className="flex flex-col items-center gap-4 border-b border-foreground/60 pb-4">
        <div className="flex size-[70px] items-center justify-center rounded-full bg-secondary text-secondary-foreground">{icon}</div>
        <h2 className="uppercase">{title}</h2>
      </div>
      <ul className="mt-6 space-y-1">{children}</ul>
    </div>
  );
}
function Item({ children }: { children: ReactNode }) {
  return <li className="flex items-center gap-1"><ChevronsRight className="size-4 text-primary" /><a href="#">{children}</a></li>;
}
