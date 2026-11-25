import { ArrowRight, ChevronsRight, CircleHelp, Facebook, Headphones, MessagesSquare, Search, Twitter, User, UsersRound } from "lucide-react";
import type { ReactNode } from "react";
import { footerCompany, footerLawyer, legal } from "@/data/home";
import { mainMenu } from "@/data/menu";
import { A } from "./A";

export function SiteHeader() {
  const nav = mainMenu.filter((m) => m.label && m.label !== "Für Rechtsanwälte");
  return (
    <>
      <div className="mx-auto flex max-w-[1290px] items-center justify-between px-4 py-3 text-sm text-muted-foreground">
        <A href="https://www.wolterskluwer.de/"><img src="/images/wk-gray.svg" alt="Wolters Kluwer" className="h-[15px]" /></A>
        <div className="flex gap-4"><A href={"https://www.anwalt24.de/info/fuer-rechtsanwaelte"} className="border-r-2 border-muted-foreground/60 pr-4 hover:text-foreground">Für Rechtsanwälte</A><A href={"https://www.anwalt24.de/user/login/oneid"} className="hover:text-foreground">Anmelden</A></div>
      </div>
      <header className="relative z-30 bg-secondary text-secondary-foreground">
        <div className="mx-auto flex max-w-[1290px] flex-wrap items-center gap-x-7 px-4">
          <A href="/"><img src="/images/logo.svg" alt="anwalt24" className="h-9" /></A>
          <nav className="flex flex-1 flex-wrap">
            {nav.map((m) => (
              <div key={m.label} className="group relative">
                <A href={m.href} className="flex h-[60px] items-center gap-1 px-2.5 hover:text-primary">{m.label}</A>
                {m.items.length > 0 && (
                  <div className="invisible absolute left-0 top-full w-[560px] bg-secondary p-5 opacity-0 shadow-lg transition group-hover:visible group-hover:opacity-100">
                    <ul className="grid grid-cols-2 gap-x-6 gap-y-1.5 text-sm">{m.items.map((i) => <li key={i.href}><A href={i.href} className="flex gap-1 hover:text-primary"><ChevronsRight className="mt-0.5 size-3.5 shrink-0 text-primary" />{i.label}</A></li>)}</ul>
                  </div>
                )}
              </div>
            ))}
          </nav>
          <form className="flex py-2.5" action="/suche" method="get">
            <label className="flex items-center gap-2 bg-background px-3 text-foreground"><Search className="size-4 text-muted-foreground" /><input name="q" placeholder="Rechtsgrundlagen" className="h-10 w-44 bg-transparent outline-none" /></label>
            <button className="bg-primary px-6 text-primary-foreground" aria-label="Suchen"><ArrowRight className="size-5" /></button>
          </form>
        </div>
      </header>

    </>
  );
}

export function SiteFooter() {
  return (
      <footer className="bg-ink-2 text-secondary-foreground">
        <div className="mx-auto grid max-w-[1290px] gap-6 px-4 py-6 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-secondary-foreground/30">
          <FootCol icon={<User className="size-4" />} title="Für Anwälte">{footerLawyer.map(([l, h]) => <A key={l} href={h} className="block hover:text-primary">{l}</A>)}</FootCol>
          <FootCol icon={<MessagesSquare className="size-4" />} title="Soziale Netzwerke"><div className="flex gap-6 pl-5 pt-1"><A href="https://www.facebook.com/anwalt24.de" aria-label="Facebook"><Facebook className="size-4" /></A><A href="https://twitter.com/anwalt24de" aria-label="Twitter"><Twitter className="size-4" /></A></div></FootCol>
          <FootCol icon={<CircleHelp className="size-4" />} title="Service- & Hilfeportal">
            <A href="https://hilfe.wolterskluwer.de/" className="block">https://hilfe.wolterskluwer.de</A>
            <p className="-ml-7 flex items-center gap-3 pt-4 text-sm uppercase"><Headphones className="size-4" />Telefon</p>
            <A href="tel:+49223337607250" className="block">02233 3760 - 7250</A>
          </FootCol>
          <FootCol icon={<UsersRound className="size-4" />} title="anwalt24">{footerCompany.map(([l, h]) => <A key={l} href={h} className="block hover:text-primary">{l}</A>)}</FootCol>
        </div>
        <div className="mx-auto flex max-w-[1290px] items-center justify-between px-4 py-8">
          <img src="/images/wk-positive.svg" alt="Wolters Kluwer Deutschland GmbH" className="h-[30px]" />
          <p>When you have to be right</p>
        </div>
        <div className="bg-ink">
          <nav className="mx-auto flex max-w-[1290px] flex-wrap gap-x-5 gap-y-2 px-8 py-4">{legal.map(([l, h]) => <A key={l} href={h} className="hover:text-primary">{l}</A>)}</nav>
        </div>
      </footer>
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

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="font-sans text-foreground">
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
    </div>
  );
}
