/**
 * NEWS-SECTION — Änderungen & Termine (live seit 14.12.2026).
 * Nur echte, geprüfte Werte mit amtlicher Quelle und eigener
 * Zusammenfassung (keine kopierten Texte, keine fremden Bilder —
 * eigene SVG-Grafiken). Regeln: NEWS_RULES.md (Site-6-News-System).
 * Neue Meldung erst nach Prüfung; maximal 4 Meldungen, älteste
 * wandert ins Archiv, wenn eine neue Änderung kommt.
 */

type NewsItem = {
  rubrik: string;
  titel: string;
  text: string;
  quelle: string;
  quelleUrl: string;
  datum: string;
  jahr: string;
  rechner: { label: string; href: string };
  zahl: string;
};

const MELDUNGEN: NewsItem[] = [
  {
    rubrik: "Mindestlohn",
    zahl: "14,60 €",
    titel: "Mindestlohn steigt auf 14,60 € — Minijob-Grenze 633 €",
    text: "Ab dem 1. Januar 2027 liegt der gesetzliche Mindestlohn bei 14,60 € brutto pro Stunde. Damit steigt auch die Minijob-Grenze auf 633 € im Monat.",
    quelle: "Minijob-Zentrale — Minijob 2027: Verdienstgrenze und Mindestlohn steigen",
    quelleUrl: "https://magazin.minijob-zentrale.de/minijob-grenze-2027/",
    datum: "Gilt ab 01.01.2027 · Stand: 14.12.2026",
    jahr: "2027",
    rechner: { label: "Stundenlohnrechner öffnen", href: "/rechner/stundenlohnrechner" },
  },
  {
    rubrik: "Sozialversicherung",
    zahl: "8.850 €",
    titel: "Beitragsbemessungsgrenzen 2027 verkündet: 8.850 € und 6.375 €",
    text: "Die neuen Beitragsbemessungsgrenzen für 2027 sind im Bundesgesetzblatt veröffentlicht (BGBl. 2026 I Nr. 387). Ab 1. Januar 2027 zählen Einkommen bis 8.850 € in der Renten- und bis 6.375 € in der Krankenversicherung. Der durchschnittliche Zusatzbeitrag bleibt bei 2,9 %. Unser Rechner nutzt noch die Werte für 2026.",
    quelle: "recht.bund.de — Sozialversicherungsrechengrößen-Verordnung 2027 (BGBl. 2026 I Nr. 387)",
    quelleUrl: "https://www.recht.bund.de/bgbl/1/2026/387/VO.html",
    datum: "Gilt ab 01.01.2027 · Stand: 21.12.2026",
    jahr: "2027",
    rechner: { label: "Brutto-Netto-Rechner öffnen", href: "/rechner/brutto-netto-rechner" },
  },
  {
    rubrik: "Sozialversicherung",
    zahl: "4,5 %",
    titel: "Pflegeversicherung 2027: Kinderlose zahlen 4,5 %",
    text: "Der Bundesrat hat die Pflegereform gebilligt: Ab 1. Januar 2027 steigt der Beitragszuschlag für Kinderlose auf 0,9 %, insgesamt 4,5 % des Bruttoeinkommens. Die Beitragsbemessungsgrenze der Pflegeversicherung steigt auf 6.375 € im Monat. Unser Rechner nutzt noch die Werte für 2026.",
    quelle: "BundesratKOMPAKT — Pflegereform (1071. Sitzung, TOP 50)",
    quelleUrl: "https://www.bundesrat.de/DE/plenum/bundesrat-kompakt/26/1071/50.html",
    datum: "Gilt ab 01.01.2027 · Stand: 21.12.2026",
    jahr: "2027",
    rechner: { label: "Brutto-Netto-Rechner öffnen", href: "/rechner/brutto-netto-rechner" },
  },
  {
    rubrik: "Steuern",
    zahl: "Januar",
    titel: "Lohnsteuer Januar 2027: vorerst nach den Regeln von 2026",
    text: "Für den Lohnsteuerabzug ab Januar 2027 hat das Bundesfinanzministerium eine Übergangsregelung festgelegt. Die endgültigen Programmablaufpläne für 2027 stehen noch aus.",
    quelle: "BMF — Berechnung der Lohnsteuer ab Januar 2027 (Schreiben vom 04.12.2026)",
    quelleUrl: "https://www.bundesfinanzministerium.de/Content/DE/Downloads/Steuern/Steuerarten/Lohnsteuer/Programmablaufplan/2026-12-04-berechnung-ermittlung-LSt-ab-Januar-2027.html",
    datum: "Gilt ab Januar 2027 · Stand: 14.12.2026",
    jahr: "2027",
    rechner: { label: "Brutto-Netto-Rechner öffnen", href: "/rechner/brutto-netto-rechner" },
  },
];

export function NewsSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8" aria-labelledby="news-titel">
      <p className="text-xs font-bold text-gold-600 dark:text-gold-400">
        Änderungen &amp; Termine
      </p>
      <div className="mt-1 flex flex-wrap items-center gap-3">
        <h2 id="news-titel" className="text-2xl font-bold sm:text-3xl">
          Aktuelles zu Lohn, Rente &amp; Steuern
        </h2>
        <span className="rounded-lg bg-[#DCE8DC] px-2.5 py-1 text-xs font-bold text-navy-900 dark:bg-white/10 dark:text-white">
          Stand: 21. Dezember 2026
        </span>
      </div>
      <p className="mt-3 max-w-3xl text-sm leading-relaxed text-navy-900/75 dark:text-white/75">
        Kurze Hinweise, wenn sich Werte ändern — zum Beispiel Mindestlohn,
        Rentenwert oder Beitragsgrenzen. Jede Meldung mit eigener
        Zusammenfassung und Link zur amtlichen Quelle.
      </p>

      <div className="mt-6 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        {MELDUNGEN.map((n) => (
          <article key={n.titel} className="flex flex-col border-t-2 border-navy-900 pt-3 dark:border-white">
              <p className="text-sm font-semibold">{n.rubrik}, {n.jahr}</p>
              <p className="num font-display text-4xl font-bold leading-tight text-navy-850 dark:text-gold-400">{n.zahl}</p>
              <h3 className="mt-1 text-base font-bold leading-snug">{n.titel}</h3>
              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-navy-900/75 dark:text-white/75">
                {n.text}
              </p>
              <p className="mt-3 text-xs text-navy-900/75 dark:text-white/75">
                {n.datum} · Quelle:{" "}
                <a
                  href={n.quelleUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold underline hover:text-gold-600 dark:hover:text-gold-300"
                >
                  {n.quelle}
                </a>
              </p>
              <a
                href={n.rechner.href}
                className="mt-3 text-sm font-bold text-gold-600 hover:underline dark:text-gold-400"
              >
                {n.rechner.label} →
              </a>
          </article>
        ))}
      </div>
    </section>
  );
}
