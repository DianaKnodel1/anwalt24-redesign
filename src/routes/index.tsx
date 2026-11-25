import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { ArrowRight, Building2, ChevronDown, ChevronsRight, CircleHelp, Facebook, Headphones, MapPin, MessagesSquare, Newspaper, Scale, Search, Twitter, User, Users, UsersRound } from "lucide-react";
import { SITE, articleLinks, articles, authors, benefits, cities, facts, footerCompany, footerLawyer, legal, type Author } from "@/data/home";
import { allFields, mainMenu } from "@/data/menu";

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

const benefitIcons = [Users, Scale, MapPin, Newspaper];
const Dashes = () => <p className="overflow-hidden whitespace-nowrap text-xl font-bold tracking-[0.15em]">{"--- ".repeat(22)}</p>;

function Index() {
  const nav = mainMenu.filter((m) => m.label && m.label !== "Für Rechtsanwälte");
  return (
    <div className="font-sans text-foreground">
      <div className="mx-auto flex max-w-[1290px] items-center justify-between px-4 py-3 text-sm text-muted-foreground">
        <a href="https://www.wolterskluwer.de/"><img src="/images/wk-gray.svg" alt="Wolters Kluwer" className="h-[15px]" /></a>
        <div className="flex gap-4"><a href={SITE + "/info/fuer-rechtsanwaelte"} className="border-r-2 border-muted-foreground/60 pr-4 hover:text-foreground">Für Rechtsanwälte</a><a href={SITE + "/user/login/oneid"} className="hover:text-foreground">Anmelden</a></div>
      </div>
      <header className="relative z-30 bg-secondary text-secondary-foreground">
        <div className="mx-auto flex max-w-[1290px] flex-wrap items-center gap-x-7 px-4">
          <a href="/"><img src="/images/logo.svg" alt="anwalt24" className="h-9" /></a>
          <nav className="flex flex-1 flex-wrap">
            {nav.map((m) => (
              <div key={m.label} className="group relative">
                <a href={m.href} className="flex h-[60px] items-center gap-1 px-2.5 hover:text-primary">{m.label}</a>
                {m.items.length > 0 && (
                  <div className="invisible absolute left-0 top-full w-[560px] bg-secondary p-5 opacity-0 shadow-lg transition group-hover:visible group-hover:opacity-100">
                    <ul className="grid grid-cols-2 gap-x-6 gap-y-1.5 text-sm">{m.items.map((i) => <li key={i.href}><a href={i.href} className="flex gap-1 hover:text-primary"><ChevronsRight className="mt-0.5 size-3.5 shrink-0 text-primary" />{i.label}</a></li>)}</ul>
                  </div>
                )}
              </div>
            ))}
          </nav>
          <form className="flex py-2.5" action={SITE + "/suche"} method="get">
            <label className="flex items-center gap-2 bg-background px-3 text-foreground"><Search className="size-4 text-muted-foreground" /><input name="keyword" placeholder="Rechtsgrundlagen" className="h-10 w-44 bg-transparent outline-none" /></label>
            <button className="bg-primary px-6 text-primary-foreground" aria-label="Suchen"><ArrowRight className="size-5" /></button>
          </form>
        </div>
      </header>

      <section className="relative flex min-h-[444px] items-end justify-center bg-cover bg-center px-4 pb-3" style={{ backgroundImage: "url(/images/hero.jpg)" }}>
        <div className="relative w-full max-w-[650px]">
          <p className="absolute -top-24 right-0 w-[155px] bg-secondary p-3.5 text-[11px] leading-snug text-secondary-foreground">Über 4.000 Anwälte stehen Ihnen auf unserem Portal für Ihre rechtlichen Fragen zur Verfügung.</p>
          <div className="bg-secondary px-8 py-10 text-secondary-foreground">
            <h1 className="mb-6 font-display text-3xl md:text-[33px]">Finden Sie den passenden Rechtsanwalt!</h1>
            <form className="flex flex-col gap-2 sm:flex-row" action={SITE + "/rechtsanwalt/rechtsanwaltssuche"} method="get">
              <Select name="stadt" label="Ort" options={[["Gütersloh", "guetersloh"], ...cities.map((c): [string, string] => [c.name, c.slug])]} />
              <Select name="rechtsgebiet" label="Rechtsgebiet" options={allFields} defaultValue="29" />
              <button className="h-9 bg-primary px-6 uppercase text-primary-foreground hover:opacity-90">Suchen</button>
            </form>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1290px] gap-8 px-4 py-14 md:grid-cols-3">
        <Box icon={<span className="font-bold">a24</span>} title="Anwalt24-Fakten">{facts.map(([f, h]) => <Item key={f} href={SITE + h}>{f}</Item>)}</Box>
        <Box icon={<Building2 />} title="Topstädte">{cities.map((c) => <Item key={c.name} href={`${SITE}/rechtsanwalt/rechtsanwaltssuche?stadt=${c.slug}`}>{c.name} <span className="text-muted-foreground">({c.count} Anwälte)</span></Item>)}</Box>
        <Box icon={<Newspaper />} title="Die Top 5 Autoren">{authors.map((a) => <li key={a.name} className="flex items-center gap-1"><ChevronsRight className="size-4 text-primary" /><a href={`${SITE}/anwalt/${a.slug}`}>{a.name}</a> <span className="text-muted-foreground">aus</span> <a href={`${SITE}/rechtsanwalt/rechtsanwaltssuche?stadt=${a.citySlug}`}>{a.city}</a></li>)}</Box>
      </section>

      <section className="mx-auto max-w-[1290px] space-y-4 px-4 pb-6">
        <Dashes />
        <h2 className="font-display text-3xl text-primary">NEU: LTO Anwaltsprofil - exklusiv für anwalt24-Kund:innen</h2>
        <p>Mit dem neuen LTO Anwaltsprofil ergänzen Sie Ihre bestehende Online-Präsenz um eine professionelle Expertenseite auf Deutschlands reichweitenstärkstem Online-Nachrichtenportal für Juristinnen und Juristen.</p>
        <p>Präsentieren Sie Ihre fachlichen Schwerpunkte, Qualifikationen und Veröffentlichungen dort, wo täglich juristische Fachinformationen, Branchentrends und aktuelle Rechtsthemen von Kolleginnen und Kollegen, Kanzleien, Unternehmen sowie potenziellen Mandantinnen und Mandanten verfolgt werden.</p>
        <p>Zeigen Sie wofür Sie stehen und nutzen Sie die enorme Reichweite von LTO, um Ihre digitale Präsenz abzurunden.</p>
        <p className="text-sm font-bold">Speziell für anwalt24-Kund:innen: 3 Monate kostenlos testen und Rabatt auf das erste Jahr sichern.</p>
        <a href="https://www.lto.de/anwaltsprofile/buchen-j-azrp-aw24" className="inline-block bg-band text-lg font-bold text-primary">Mehr erfahren</a>
        <Dashes />
      </section>

      <section className="mx-auto max-w-[1290px] px-4 pb-6">
        <h2 className="mb-5 font-display text-[33px]">Die aktuellsten Fachartikel unserer Rechtsanwälte</h2>
        <div className="space-y-14">
          {articles.map((a, idx) => { const [t, f, au] = articleLinks[idx] ?? ["", "", ""]; return (
            <article key={a.title}>
              <div className="flex flex-col gap-4 sm:flex-row">
                <img src={a.img} alt={a.field} loading="lazy" className="aspect-[9/5] w-full shrink-0 object-cover sm:w-[200px]" />
                <div className="space-y-3">
                  <h3 className="text-[22px] font-semibold leading-snug text-ink-2 hover:text-primary"><a href={SITE + t}>{a.title}</a></h3>
                  <a href={SITE + f} className="flex items-center text-muted-foreground"><ChevronsRight className="size-4 text-primary" />{a.field}</a>
                  <p className="text-muted-foreground">25.11.2026 <span className="mx-3">•</span>{a.reads} Mal gelesen</p>
                  <p>{a.text}</p>
                </div>
              </div>
              <AuthorBand author={a.author} href={SITE + au} />
            </article>
          ); })}
        </div>
        <div className="mt-8 text-center"><a href={SITE + "/fachartikel"} className="inline-block bg-primary px-4 py-2 text-sm uppercase text-primary-foreground">Mehr Fachartikel</a></div>
      </section>

      <section id="anwaelte" className="bg-ink pb-8 pt-4 text-secondary-foreground">
        <div className="mx-auto max-w-[1290px] px-4">
          <h2 className="font-display text-[33px]">Für Rechtsanwälte</h2>
          <p className="mt-8 font-display uppercase">Viele Mandanten für wenig Geld</p>
          <p className="mt-4">Mit den Produkten von anwalt24 bieten wir Ihnen die ideale Lösung für ein erfolgreiches Anwalts- und Kanzleimarketing im Internet. Mit einem Eintrag auf anwalt24 haben Sie die Möglichkeit, mit einem Klick gefunden zu werden und sich mit Ihrem Beratungsangebot den potenziellen Mandanten kompetent und hochwertig zu präsentieren.</p>
          <div className="mt-24 grid gap-10 text-center sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((b, i) => { const I = benefitIcons[i] ?? UsersRound; return (
              <div key={b} className="flex flex-col items-center gap-20">
                <div className="flex size-40 items-center justify-center rounded-full bg-background text-ink"><I className="size-20" strokeWidth={1.4} /></div>
                <p className="mx-auto max-w-[190px]">{b}</p>
              </div>
            ); })}
          </div>
          <div className="mt-14 text-center"><a href="https://www.anwalt24.de/info/fuer-rechtsanwaelte" className="inline-block bg-primary px-4 py-3 uppercase text-primary-foreground">Jetzt Premium-Profil sichern!</a></div>
        </div>
      </section>

      <footer className="bg-ink-2 text-secondary-foreground">
        <div className="mx-auto grid max-w-[1290px] gap-6 px-4 py-6 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-secondary-foreground/30">
          <FootCol icon={<User className="size-4" />} title="Für Anwälte">{footerLawyer.map(([l, h]) => <a key={l} href={h} className="block hover:text-primary">{l}</a>)}</FootCol>
          <FootCol icon={<MessagesSquare className="size-4" />} title="Soziale Netzwerke"><div className="flex gap-6 pl-5 pt-1"><a href="https://www.facebook.com/anwalt24.de" aria-label="Facebook"><Facebook className="size-4" /></a><a href="https://twitter.com/anwalt24de" aria-label="Twitter"><Twitter className="size-4" /></a></div></FootCol>
          <FootCol icon={<CircleHelp className="size-4" />} title="Service- & Hilfeportal">
            <a href="https://hilfe.wolterskluwer.de/" className="block">https://hilfe.wolterskluwer.de</a>
            <p className="-ml-7 flex items-center gap-3 pt-4 text-sm uppercase"><Headphones className="size-4" />Telefon</p>
            <a href="tel:+49223337607250" className="block">02233 3760 - 7250</a>
          </FootCol>
          <FootCol icon={<UsersRound className="size-4" />} title="anwalt24">{footerCompany.map(([l, h]) => <a key={l} href={h} className="block hover:text-primary">{l}</a>)}</FootCol>
        </div>
        <div className="mx-auto flex max-w-[1290px] items-center justify-between px-4 py-8">
          <img src="/images/wk-positive.svg" alt="Wolters Kluwer Deutschland GmbH" className="h-[30px]" />
          <p>When you have to be right</p>
        </div>
        <div className="bg-ink">
          <nav className="mx-auto flex max-w-[1290px] flex-wrap gap-x-5 gap-y-2 px-8 py-4">{legal.map(([l, h]) => <a key={l} href={h} className="hover:text-primary">{l}</a>)}</nav>
        </div>
      </footer>
    </div>
  );
}

function Select({ name, label, options, defaultValue }: { name: string; label: string; options: [string, string][]; defaultValue?: string }) {
  return (
    <label className="relative flex-1">
      <select name={name} aria-label={label} defaultValue={defaultValue} className="h-9 w-full appearance-none bg-background px-8 text-center text-foreground">{options.map(([l, v]) => <option key={l + v} value={v}>{l}</option>)}</select>
      <ChevronDown className="pointer-events-none absolute right-3 top-2 size-5 text-primary" />
    </label>
  );
}
function AuthorBand({ author, href }: { author: Author; href: string }) {
  return (
    <div className="mt-4 flex items-center gap-4 bg-band px-8 py-4">
      <img src={author.img} alt={author.name} className="size-[75px] rounded-full border border-ink object-cover" />
      <p>{author.published === false ? "" : "Veröffentlicht von "}{author.title ?? "Rechtsanwalt"} <a href={href} className="text-primary">{author.name}</a> aus {author.city}</p>
    </div>
  );
}
function FootCol({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <div className="px-5">
      <p className="mb-3 flex items-center gap-3 text-sm uppercase">{icon}{title}</p>
      <div className="space-y-1.5 pl-7">{children}</div>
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
function Item({ children, href }: { children: ReactNode; href: string }) {
  return <li className="flex items-center gap-1"><ChevronsRight className="size-4 text-primary" /><a href={href}>{children}</a></li>;
}
