import Link from "next/link";
import type { Metadata } from "next";
import { CALCULATORS, CATEGORIES, SITE, categorySlug, socialMeta } from "@/lib/data";
import { calcUrl } from "@/lib/data";
import { SearchBox } from "@/components/Header";
import SessionCounterLine from "@/components/SessionCounter";
import { AllCalculatorsGrid, TrustPoints } from "@/components/CalcShell";
import { CalcIcon, CheckIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Kostenlose Online-Rechner für Deutschland",
  description:
    "Brutto-Netto-Rechner 2026, Stundenlohnrechner, Rentenrechner, Prozentrechner, Mehrwertsteuer-Rechner, Arbeitszeitrechner und Taschenrechner — kostenlos, ohne Anmeldung, direkt im Browser.",
  alternates: { canonical: SITE.url },
  ...socialMeta("", "Kostenlose Online-Rechner für Deutschland", "Brutto-Netto-Rechner 2026, Stundenlohnrechner, Rentenrechner, Prozentrechner, Mehrwertsteuer-Rechner, Arbeitszeitrechner und Taschenrechner — kostenlos, ohne Anmeldung, direkt im Browser."),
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

const POPULAR_PILLS = [
  { label: "Brutto-Netto-Rechner 2026", href: "/rechner/brutto-netto-rechner-2026", icon: "€" },
  { label: "Stundenlohnrechner", href: "/rechner/stundenlohnrechner", icon: "€" },
  { label: "Prozentrechner", href: "/rechner/prozentrechner", icon: "%" },
  { label: "Mehrwertsteuer-Rechner", href: "/rechner/mehrwertsteuer-rechner", icon: "§" },
  { label: "Arbeitszeitrechner", href: "/rechner/arbeitszeitrechner", icon: "◷" },
  { label: "Rentenrechner", href: "/rechner/rentenrechner", icon: "€" },
  { label: "Taschenrechner", href: "/rechner/taschenrechner-online", icon: "▦" },
];

export default function Home() {
  return (
    <>
      <HomeJsonLd />
      {/* HERO — Smaragd-Verlauf, zentriert, wie im freigegebenen Dummy */}
      <section className="hero-smaragd text-white">
        <div className="hero-dots">
          <div className="mx-auto max-w-4xl px-4 py-14 text-center sm:px-6 lg:py-20">
            <span className="inline-block rounded-full border border-gold-400/60 bg-gold-500/15 px-4 py-1.5 text-sm font-bold text-gold-400">
              {CALCULATORS.length} kostenlose Rechner
            </span>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              Der richtige Rechner für jede Frage.
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
              Schnell, kostenlos und ohne Anmeldung. Finden Sie den passenden
              Rechner für Lohn, Rente, Prozent, Mehrwertsteuer und Zeit.
            </p>
            <div className="mx-auto mt-7 max-w-2xl">
              <SearchBox showButton placeholder="Rechner suchen … z. B. Brutto-Netto, Prozent, MwSt." />
            </div>
            <div className="mt-5 flex flex-wrap justify-center gap-2" aria-label="Rechner-Schnellwahl">
              {POPULAR_PILLS.map((p) => (
                <Link
                  key={p.label}
                  href={p.href}
                  className="flex min-h-11 items-center gap-1.5 rounded-full bg-white px-3.5 py-2.5 text-sm font-medium text-navy-900 shadow-sm transition hover:bg-navy-850/10"
                >
                  <span className="font-bold text-gold-600" aria-hidden="true">{p.icon}</span>
                  {p.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* LIVE-COUNTER + TRUST POINTS (helle Leiste) */}
      <section className="bg-[#d9e8d9] dark:bg-navy-950">
        <div className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
          <SessionCounterLine />
          <TrustPoints />
        </div>
      </section>

      {/* STATS */}
      <section className="border-b border-navy-900/10 bg-white dark:border-white/10 dark:bg-navy-900">
        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
          <p className="text-center font-mono text-sm font-bold tracking-wide text-gold-600 sm:text-base dark:text-gold-400">
            {CALCULATORS.length} Rechner · {CATEGORIES.length} Kategorien · Deutsch · kein Tracking
          </p>
        </div>
      </section>

      {/* BELIEBTE RECHNER */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8" aria-labelledby="beliebt-titel">
        <h2 id="beliebt-titel" className="text-2xl font-bold sm:text-3xl">
          Alle Rechner im Überblick
        </h2>
        <p className="mt-2 text-sm text-navy-900/75 dark:text-white/75">
          Alle {CALCULATORS.length} Rechner · kostenlos · ohne Anmeldung
        </p>
        <div className="mt-6">
          <AllCalculatorsGrid />
        </div>
      </section>

      {/* KATEGORIEN */}
      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8" aria-labelledby="kategorien-titel">
        <h2 id="kategorien-titel" className="text-2xl font-bold sm:text-3xl">
          Kategorien entdecken
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.name}
              href={`/kategorien#${categorySlug(cat.name)}`}
              className="group rounded-[20px] border border-navy-900/10 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-white/10 dark:bg-navy-850"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-500/15 text-gold-600 dark:text-gold-400">
                <CalcIcon slug={CALCULATORS.find((c) => c.categories.includes(cat.name))?.slug ?? "taschenrechner-online"} className="h-7 w-7" />
              </span>
              <span className="mt-3 block text-lg font-bold group-hover:text-gold-600 dark:group-hover:text-gold-300">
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

      {/* TRUST STRIP — Verlässliche Datenquellen */}
      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8" aria-labelledby="quellen-titel">
        <h2 id="quellen-titel" className="text-center text-lg font-bold">
          Verlässliche Datenquellen
        </h2>
        <div className="mt-4 flex flex-col items-center justify-center gap-3 rounded-[20px] border border-navy-900/10 bg-white px-6 py-5 text-center shadow-sm sm:flex-row sm:flex-wrap sm:gap-8 dark:border-white/10 dark:bg-navy-850">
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
        <p className="mt-3 text-center text-xs text-navy-900/75 dark:text-white/75">
          Berechnung lokal in Ihrem Browser · kein Tracking · Aktualisiert für 2026
        </p>
      </section>

      {/* WARUM */}
      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8" aria-labelledby="warum-titel">
        <h2 id="warum-titel" className="text-2xl font-bold sm:text-3xl">
          Warum RechnerOnlineKostenlos?
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { t: "Kostenlos", d: "Alle Rechner sind gratis und ohne Anmeldung nutzbar." },
            { t: "Sofort", d: "Ergebnisse erscheinen direkt im Browser — ohne App und ohne Installation." },
            { t: "Transparent", d: "Jede Berechnung wird Schritt für Schritt erklärt, mit Beispiel und FAQ." },
            { t: "Aktuell", d: "Steuersätze und Beitragssätze werden regelmäßig geprüft und aktualisiert." },
          ].map((x) => (
            <div key={x.t} className="rounded-[20px] border border-navy-900/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-navy-850">
              <h3 className="font-bold">{x.t}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-navy-900/75 dark:text-white/75">{x.d}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-center text-xs leading-relaxed text-navy-900/75 dark:text-white/75">
          Stand: {SITE.updated}. Alle Ergebnisse sind unverbindliche Richtwerte. Für
          verbindliche Auskünfte wenden Sie sich bitte an Ihren Steuerberater oder
          Ihre Krankenkasse. Mehr über uns:{" "}
          <Link href="/ueber-uns" className="underline hover:text-gold-600 dark:hover:text-gold-300">
            Über uns
          </Link>
          .
        </p>
        <p className="mt-2 text-center text-xs">
          <Link href={calcUrl("brutto-netto-rechner-2026")} className="underline hover:text-gold-600 dark:hover:text-gold-300">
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
