export const cities = [
  { name: "Berlin", count: 387, slug: "berlin" },
  { name: "München", count: 318, slug: "muenchen" },
  { name: "Hamburg", count: 285, slug: "hamburg" },
  { name: "Köln", count: 173, slug: "koeln" },
  { name: "Frankfurt am Main", count: 159, slug: "frankfurt-am-main" },
];
export const authors = [
  { slug: "arthur-wilms", citySlug: "frankfurt-am-main", name: "Arthur Wilms", city: "Frankfurt" },
  { slug: "martin-wehrmann", citySlug: "hannover", name: "Martin Wehrmann", city: "Hannover" },
  { slug: "dr-jur-marc-maisch", citySlug: "muenchen", name: "Dr. jur. Marc Maisch", city: "München" },
  { slug: "anna-o-orlowa-llm-0", citySlug: "esslingen-am-neckar", name: "Anna O. Orlowa, LL.M.", city: "Esslingen" },
  { slug: "jochen-resch-1", citySlug: "berlin", name: "Jochen Resch", city: "Berlin" },
];
export const facts = [["4.627 Rechtsanwälte", "/anwaltssuche"], ["2.435 Fachanwälte", "/anwaltssuche#specialization"], ["50.905 Fachartikel", "/fachartikel"]];
export const fields = ["Alle Rechtsgebiete", "Arbeitsrecht", "Architektenrecht", "Bankrecht", "Baurecht", "Erbrecht", "Familienrecht", "IT-Recht", "Kapitalanlagerecht", "Mietrecht", "Sozialrecht", "Steuerrecht", "Strafrecht", "Verkehrsrecht", "Versicherungsrecht", "Vertragsrecht", "Verwaltungsrecht", "Wirtschaftsrecht"];
export const navItems = ["Anwaltssuche", "Kartensuche", "Fachanwälte", "Fachartikel", "Gesetze", "Urteile", "Rechtswörterbuch"];
const a = "/images/articles/";
const W = { name: "Arthur Wilms", city: "Frankfurt", img: "/images/lawyers/ckf_2025_0007.jpg", published: false };
const M = { name: "Martin Wehrmann", city: "Hannover", img: "/images/lawyers/mw.jpg" };
const O = { name: "Anna O. Orlowa, LL.M.", city: "Esslingen", img: "/images/lawyers/dsc08228_0.jpg", title: "Rechtsanwältin" };
const K = { name: "Dr. Konstantin Keller, LL.M.", city: "München", img: "/images/lawyers/profilbild_anwalt_konstantin_keller.png" };
const D = { name: "Knut Oelschig", city: "Traunstein", img: "/images/lawyers/img_5223.jpeg", published: false };
export const articles: { title: string; field: string; reads: number; img: string; text: string; author: Author }[] = [
  { title: "Keezuno – Erfahrungen und Warnung", field: "Bankrecht", reads: 0, img: a + "thema_anlagebetrug_45.png", text: "Keezuno Erfahrungen & Bewertungen: Vorsicht vor dieser Plattform! Unsere Anwälte kennen die Maschen und helfen Geschädigten.", author: K },
  { title: "Kervion – Seriös? Unser Erfahrungsbericht", field: "Bankrecht", reads: 0, img: a + "thema_anlagebetrug_44.png", text: "Kervion Fake oder echt? Unsere Anwälte warnen vor dieser Plattform. Betroffene Anleger erhalten rechtliche Hilfe.", author: K },
  { title: "Wie seriös ist Akura Capital? BaFin-Warnung vom 25.11.", field: "Britisches Recht (GB)", reads: 1, img: a + "akura-capital-bafin-warnung-rechtsanwaeltin-orlowa.jpg", text: "BaFin-Warnung vom 25.11.2026: Akura Capital bietet auf akuracapital.ltd laut Aufsicht Krypto-Dienste ohne Erlaubnis an. So sichern Sie Ihre Zahlungen.", author: O },
  { title: "Erfahrungen mit Krvion: BaFin warnt vor krvion.com", field: "Kapitalanlagerecht", reads: 0, img: a + "krvion-com-bafin-warnung-rechtsanwaeltin-orlowa.jpg", text: "BaFin-Warnung vom 25.11.2026: krvion.com bietet laut Aufsicht Krypto- und Wertpapierdienste ohne Erlaubnis an. Was Anleger jetzt prüfen.", author: O },
  { title: "vermögenswert24.de: BaFin warnt vor unerlaubten Finanzgeschäften", field: "Kapitalanlagerecht", reads: 5, img: a + "kapitalanlagerecht.jpg", text: "vermögenswert24.de: BaFin warnt vor unerlaubten Finanz- und Wertpapierdienstleistungen – Rechtsanwalt Oelschig informiert", author: D },
  { title: "Multitalent Investment II GmbH: BaFin ordnet Einstellung an", field: "Kapitalanlagerecht", reads: 1, img: a + "kapitalanlagerecht.jpg", text: "Multitalent Investment II GmbH: BaFin ordnet Einstellung und Abwicklung des Einlagengeschäfts an – welche Rechte haben Anleger?", author: D },
  { title: "12 Ventures (trade.12-ventures.online): Betrug? AFM & FINMA warnen", field: "Internationales Wirtschaftsrecht", reads: 4, img: a + "anwalt24_trading_betrug_1349.jpg", text: "12 Ventures: AFM & FINMA Warnung aus der Schweiz und den Niederlanden – Erfahrungen, Auszahlung, Geld zurück", author: M },
  { title: "Fake Kairos Bridge (kairosbridge-ag.com) Betrug? FINMA warnt", field: "Internationales Wirtschaftsrecht", reads: 4, img: a + "anwalt24_trading_betrug_1348.jpg", text: "kairosbridge-ag.com Betrug? FINMA warnt – Erfahrungen, Auszahlung und Geld zurück bei der falschen Kairos-Bridge-Seite", author: M },
  { title: "Zestrend – Betrug? Erfahrungen mit webtrader.zes2.com", field: "IT-Recht", reads: 1, img: a + "wilms_portrait_modern_102.jpg", text: "Zestrend – Betrug? Erfahrungen mit webtrader.zes2.com", author: W },
  { title: "XenoCrypt Exchange – Betrug? Erfahrungen mit xenocryptexchange.com", field: "Strafrecht", reads: 3, img: a + "wilms_portrait_modern_102.jpg", text: "XenoCrypt Exchange – Betrug? Erfahrungen mit xenocryptexchange.com", author: W },
];
export const benefits = ["Über 80.000 potenzielle Mandanten monatlich", "Werbewirksame Darstellung Ihrer Kanzlei", "Gezielte regionale Kanzleiwerbung", "Reichweitensteigerung durch eigene Fachartikel"];
export type Author = { name: string; city: string; img: string; title?: string; published?: boolean };
export const footerLawyer = [["Profile", "https://www.anwalt24.de/info/fuer-rechtsanwaelte"], ["Zubuchbare Optionen", "https://www.anwalt24.de/info/optionen"]];
export const footerCompany = [["Über uns", "https://www.anwalt24.de/info/ueber-uns"], ["Downloads", "https://www.anwalt24.de/info/downloads"], ["Anwalts- und Gerichtskosten", "https://www.anwalt24.de/info/gebuehrenliste-anwaltsgebuehren-gerichtskosten"], ["Wie finde ich einen guten Anwalt?", "https://www.anwalt24.de/info/wie-finde-ich-einen-guten-anwalt"]];
export const legal = [["Service- & Hilfeportal", "https://hilfe.wolterskluwer.de/"], ["Datenschutz", "https://www.anwalt24.de/info/datenschutz"], ["AGB", "https://www.anwalt24.de/info/agb"], ["Nutzungsvorbehalt", "https://www.anwalt24.de/nutzungsvorbehalt"], ["Impressum von anwalt24", "https://www.anwalt24.de/info/impressum"], ["Informationen zum DSA", "https://www.anwalt24.de/info/informationen-zum-dsa"], ["Cookie-Einstellungen", "#"]];
export const SITE = "https://www.anwalt24.de";
export const articleLinks: [string, string, string][] = [["/fachartikel/bankrecht/69266","/fachartikel/bankrecht","/anwalt/dr-konstantin-keller-llm"],["/fachartikel/bankrecht/69265","/fachartikel/bankrecht","/anwalt/dr-konstantin-keller-llm"],["/fachartikel/britisches-recht-gb/69264","/fachartikel/britisches-recht-gb","/anwalt/anna-o-orlowa-llm-0"],["/fachartikel/kapitalanlagerecht/69263","/fachartikel/kapitalanlagerecht","/anwalt/anna-o-orlowa-llm-0"],["/fachartikel/kapitalanlagerecht/69262","/fachartikel/kapitalanlagerecht","/anwalt/knut-oelschig-0"],["/fachartikel/kapitalanlagerecht/69261","/fachartikel/kapitalanlagerecht","/anwalt/knut-oelschig-0"],["/fachartikel/internationales-wirtschaftsrecht/69260","/fachartikel/internationales-wirtschaftsrecht","/anwalt/martin-wehrmann"],["/fachartikel/internationales-wirtschaftsrecht/69259","/fachartikel/internationales-wirtschaftsrecht","/anwalt/martin-wehrmann"],["/fachartikel/it-recht/69258","/fachartikel/it-recht","/anwalt/arthur-wilms"],["/fachartikel/strafrecht/69257","/fachartikel/strafrecht","/anwalt/arthur-wilms"]];
