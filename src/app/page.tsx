import Link from "next/link";
import type { Metadata } from "next";
import { CALCULATORS, CATEGORIES, SITE, categorySlug, socialMeta } from "@/lib/data";
import { calcUrl } from "@/lib/data";
import { SearchBox } from "@/components/Header";
import { AllCalculatorsGrid } from "@/components/CalcShell";
import { CheckIcon } from "@/components/Icons";
import { NewsSection } from "@/components/NewsSection";
import LohnzettelHero from "@/components/LohnzettelHero";
import { arbeitszeit, fmtEUR, fmtNum, mwst, urlaubTeilzeit } from "@/lib/calc";

export const metadata: Metadata = {
  title: "Kostenlose Online-Rechner",
  description:
    "Brutto-Netto, Wunschnetto, Stundenlohn, Rente, Prozent, MwSt, Arbeitszeit und Taschenrechner — kostenlos, ohne Anmeldung, direkt im Browser rechnen.",
  alternates: { canonical: SITE.url },
  ...socialMeta("", "Kostenlose Online-Rechner für Deutschland", "Brutto-Netto, Wunschnetto, Stundenlohn, Rente, Prozent, MwSt, Arbeitszeit und Taschenrechner — kostenlos, ohne Anmeldung, direkt im Browser rechnen."),
};

/** Organization + WebSite JSON-LD für die Startseite. */
function HomeJsonLd() {
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: SITE.name,
        url: SITE.url,
        logo: `${SITE.url}/og-image.png`,
      },
      {
        "@type": "WebSite",
        name: SITE.name,
        url: SITE.url,
        inLanguage: "de",
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
    />
  );
}

/** Drei Belege mit Live-Werten aus den echten Rechenfunktionen. */
function BelegBand() {
  const az = arbeitszeit("08:30", "17:00", 30, 8);
  const mw = mwst(100, 19, "netto");
  const ur = urlaubTeilzeit({ vollTage: 5, teilTage: 3, vollAnspruch: 30, monate: 12 });
  return (
    <section className="bg-marker text-navy-900" aria-labelledby="beleg-titel">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <h2 id="beleg-titel" className="max-w-[20ch] text-3xl sm:text-4xl">Jedes Ergebnis sieht aus wie sein Beleg</h2>
        <div className="mt-9 grid items-start gap-8 md:grid-cols-3 [&_.slip-titel]:mb-4 [&_mark]:bg-none!">
          <Link href={calcUrl("arbeitszeitrechner")} className="slip slip-stempel group block text-navy-900! [--linie:#8A7548]! [--papier:#F7E9C6]!">
            <span className="slip-titel"><span>Stempelkarte</span></span>
            <span className="stempel num grid">
              {[["Kommen", "08:30"], ["Pause", "30 min"], ["Gehen", "17:00"]].map(([k, v]) => (
                <span key={k} className="border-l border-[#8A7548] px-3 py-2 font-semibold first:border-l-0"><small>{k}</small>{v}</span>
              ))}
            </span>
            <span className="num font-display mt-4 block text-4xl font-bold">{fmtNum(az.arbeitDezimal, 1)} Stunden</span>
            <span className="mt-2 block text-sm font-semibold underline underline-offset-4">Arbeitszeitrechner</span>
          </Link>
          <Link href={calcUrl("mehrwertsteuer-rechner")} className="slip group block [--linie:#A9B9AE]! [--papier:#FFF]!">
            <span className="slip-titel justify-center!"><span>Kassenbon</span></span>
            <span className="num flex justify-between"><span>Netto</span><span>{fmtEUR(mw.netto)} €</span></span>
            <span className="num mt-1 flex justify-between"><span>MwSt. 19 %</span><span>{fmtEUR(mw.mwst)} €</span></span>
            <span className="num font-display mt-4 block text-4xl font-bold">{fmtEUR(mw.brutto)} €</span>
            <span className="mt-2 block text-sm font-semibold underline underline-offset-4">Mehrwertsteuer-Rechner</span>
          </Link>
          <Link href={calcUrl("urlaubsanspruch-teilzeit")} className="slip group block [--papier:#FFF]!">
            <span className="slip-titel"><span>Urlaubsantrag</span></span>
            <span className="tage mt-0!" aria-hidden="true">
              {Array.from({ length: 30 }, (_, i) => (
                <i key={i} className={i + 1 <= ur.anspruchJahr ? "border-navy-850! bg-navy-850!" : "border-navy-850!"} />
              ))}
            </span>
            <span className="num font-display mt-4 block text-4xl font-bold">{fmtNum(ur.anspruchJahr, 0)} von 30 Tagen</span>
            <span className="mt-2 block text-sm font-semibold underline underline-offset-4">Urlaubsanspruch Teilzeit</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <HomeJsonLd />
      {/* Kopfbereich: echter Mini-Rechner, das Ergebnis ist ein Lohnzettel */}
      <LohnzettelHero
        intro={`${CALCULATORS.length === 16 ? "Sechzehn" : CALCULATORS.length} kostenlose Rechner für Gehalt, Steuern, Rente und Alltag. Mit den amtlichen Werten für 2026 und Vorschau 2027. Ohne Anmeldung, ohne Tracking.`}
      />

      <section className="mx-auto max-w-7xl px-4 pb-6 pt-14 sm:px-6 lg:px-8" aria-labelledby="beliebt-titel">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="beliebt-titel" className="text-3xl sm:text-4xl">Alle Rechner im Überblick</h2>
            <p className="mt-2 text-sm text-navy-900/75 dark:text-white/75">
              Alle {CALCULATORS.length} Rechner, kostenlos und ohne Anmeldung. Stand: {SITE.updated}
            </p>
          </div>
          <div className="w-full sm:max-w-xs">
            <SearchBox placeholder="Rechner suchen …" />
          </div>
        </div>
        <AllCalculatorsGrid />
      </section>

      <BelegBand />

      {/* KATEGORIEN */}
      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8" aria-labelledby="kategorien-titel">
        <h2 id="kategorien-titel" className="text-2xl sm:text-3xl">
          Kategorien entdecken
        </h2>
        <div className="mt-6 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.name}
              href={`/kategorien#${categorySlug(cat.name)}`}
              className="group block border-t-2 border-navy-850 pt-3 dark:border-gold-400"
            >
              <span className="block text-lg font-bold group-hover:text-gold-600 dark:group-hover:text-gold-300">
                {cat.name}
              </span>
              <span className="mt-1 block text-sm text-navy-900/75 dark:text-white/75">
                {cat.description}
              </span>
              <span className="mt-2 block text-sm font-bold text-gold-600 dark:text-gold-400">
                {CALCULATORS.filter((c) => c.categories.includes(cat.name)).length} Rechner
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* NEWS — Änderungen & Termine (echte Werte, amtliche Quellen) */}
      <NewsSection />

      {/* TRUST STRIP — Verlässliche Datenquellen */}
      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8" aria-labelledby="quellen-titel">
        <h2 id="quellen-titel" className="text-2xl sm:text-3xl">
          Verlässliche Datenquellen
        </h2>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-10">
          <span className="flex items-center gap-2 text-sm">
            <CheckIcon className="h-5 w-5 text-gold-600 dark:text-gold-400" />
            <strong>BMF</strong>&nbsp;Bundesfinanzministerium
          </span>
          <span className="flex items-center gap-2 text-sm">
            <CheckIcon className="h-5 w-5 text-gold-600 dark:text-gold-400" />
            <strong>BMAS</strong>&nbsp;Bundesministerium für Arbeit und Soziales
          </span>
          <span className="flex items-center gap-2 text-sm">
            <CheckIcon className="h-5 w-5 text-gold-600 dark:text-gold-400" />
            <strong>DRV</strong>&nbsp;Deutsche Rentenversicherung
          </span>
          <span className="flex items-center gap-2 text-sm">
            <CheckIcon className="h-5 w-5 text-gold-600 dark:text-gold-400" />
            <strong>Destatis</strong>&nbsp;Statistisches Bundesamt
          </span>
        </div>
        <p className="mt-4 text-sm text-navy-900/75 dark:text-white/75">
          Berechnung lokal in Ihrem Browser · kein Tracking · Aktualisiert für 2026
        </p>
      </section>

      {/* WARUM */}
      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8" aria-labelledby="warum-titel">
        <h2 id="warum-titel" className="text-2xl sm:text-3xl">
          Warum RechnerOnlineKostenlos?
        </h2>
        <div className="mt-6 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { t: "Kostenlos", d: "Alle Rechner sind gratis und ohne Anmeldung nutzbar." },
            { t: "Sofort", d: "Ergebnisse erscheinen direkt im Browser — ohne App und ohne Installation." },
            { t: "Transparent", d: "Jede Berechnung wird Schritt für Schritt erklärt, mit Beispiel und FAQ." },
            { t: "Aktuell", d: "Steuersätze und Beitragssätze werden regelmäßig geprüft und aktualisiert." },
          ].map((x) => (
            <div key={x.t} className="border-t-2 border-navy-900 pt-3 dark:border-white">
              <h3 className="font-bold">{x.t}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-navy-900/75 dark:text-white/75">{x.d}</p>
            </div>
          ))}
        </div>
        <p className="mt-10 text-sm leading-relaxed text-navy-900/75 dark:text-white/75">
          Stand: {SITE.updated}. Alle Ergebnisse sind unverbindliche Richtwerte. Für
          verbindliche Auskünfte wenden Sie sich bitte an Ihren Steuerberater oder
          Ihre Krankenkasse. Mehr über uns:{" "}
          <Link href="/ueber-uns" className="underline hover:text-gold-600 dark:hover:text-gold-300">
            Über uns
          </Link>
          .
        </p>
        <p className="mt-2 text-sm">
          <Link href={calcUrl("brutto-netto-rechner")} className="underline hover:text-gold-600 dark:hover:text-gold-300">
            Brutto-Netto-Rechner 2026
          </Link>
          {" · "}
          <Link href={calcUrl("stundenlohnrechner")} className="underline hover:text-gold-600 dark:hover:text-gold-300">
            Stundenlohnrechner
          </Link>
          {" · "}
          <Link href={calcUrl("prozentrechner")} className="underline hover:text-gold-600 dark:hover:text-gold-300">
            Prozentrechner
          </Link>
          {" · "}
          <Link href={calcUrl("mehrwertsteuer-rechner")} className="underline hover:text-gold-600 dark:hover:text-gold-300">
            Mehrwertsteuer-Rechner
          </Link>
        </p>
      </section>
    </>
  );
}
