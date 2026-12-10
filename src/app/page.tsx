import Link from "next/link";
import type { Metadata } from "next";
import { CALCULATORS, CATEGORIES, SITE } from "@/lib/data";
import { calcUrl } from "@/lib/data";
import { SearchBox } from "@/components/Header";
import SessionCounterLine from "@/components/SessionCounter";
import { AllCalculatorsGrid, TrustPoints } from "@/components/CalcShell";
import { CalcIcon, CheckIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Kostenlose Online-Rechner für Deutschland",
  description:
    "Brutto-Netto-Rechner 2026, Prozentrechner, Mehrwertsteuer-Rechner, Arbeitszeitrechner und Taschenrechner — kostenlos, ohne Anmeldung, direkt im Browser.",
  alternates: { canonical: SITE.url },
};

/** Hero-Illustration als Inline-SVG (kein externes Bild, schnell ladend). */
function HeroArt() {
  return (
    <div className="relative mx-auto w-full max-w-md" aria-hidden="true">
      <div className="rounded-3xl border border-gold-400/40 bg-navy-800/80 p-5 shadow-2xl">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-400">
            Brutto-Netto-Rechner 2026
          </span>
          <span className="rounded-full bg-gold-500 px-2.5 py-0.5 text-[11px] font-bold text-navy-900">
            Live
          </span>
        </div>
        <p className="mt-4 text-xs text-white/60">Bruttogehalt (monatlich)</p>
        <p className="text-2xl font-bold text-white">3.500,00 €</p>
        <div className="mt-4 rounded-2xl bg-navy-900 p-4">
          <p className="text-xs text-white/60">Ihr Nettogehalt</p>
          <p className="text-3xl font-bold text-gold-400">2.364,42 €</p>
          <p className="mt-1 text-xs text-white/60">pro Monat · Steuerklasse I</p>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
          <div className="rounded-xl bg-white/5 py-2">
            <p className="font-bold text-white">−740,25 €</p>
            <p className="text-white/50">Sozialabgaben</p>
          </div>
          <div className="rounded-xl bg-white/5 py-2">
            <p className="font-bold text-white">−395,33 €</p>
            <p className="text-white/50">Lohnsteuer</p>
          </div>
          <div className="rounded-xl bg-white/5 py-2">
            <p className="font-bold text-white">32,4 %</p>
            <p className="text-white/50">Abgaben</p>
          </div>
        </div>
      </div>
      <div className="absolute -left-4 -top-4 rounded-2xl bg-gold-500 px-4 py-2 text-sm font-bold text-navy-900 shadow-lg">
        20 % von 250 = 50
      </div>
      <div className="absolute -bottom-4 -right-3 rounded-2xl bg-white px-4 py-2 text-sm font-bold text-navy-900 shadow-lg">
        100 € + 19 % MwSt. = 119 €
      </div>
    </div>
  );
}

const POPULAR_PILLS = [
  { label: "Brutto-Netto", href: "/rechner/brutto-netto-rechner-2026", icon: "€" },
  { label: "Prozent", href: "/rechner/prozentrechner", icon: "%" },
  { label: "MwSt", href: "/rechner/mehrwertsteuer-rechner", icon: "§" },
  { label: "Arbeitszeit", href: "/rechner/arbeitszeitrechner", icon: "◷" },
  { label: "Taschenrechner", href: "/rechner/taschenrechner-online", icon: "▦" },
];

export default function Home() {
  return (
    <>
      {/* HERO — dunkelblau + Gold, wie im finalen Mockup */}
      <section className="hero-grid bg-navy-900 text-white dark:bg-navy-950">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8 lg:py-20">
          <div>
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              Der richtige Rechner für <span className="text-gold-400">jede Frage</span>
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
              Schnell, zuverlässig und 100 % kostenlos — finde jetzt den passenden
              Online-Rechner für deine Berechnung.
            </p>
            <div className="mt-7">
              <SearchBox showButton placeholder="Rechner suchen – z.B. Gehalt, Prozent, MwSt…" />
            </div>
            <div className="mt-4 flex flex-wrap gap-2" aria-label="Beliebte Suchen">
              {POPULAR_PILLS.map((p) => (
                <Link
                  key={p.label}
                  href={p.href}
                  className="flex items-center gap-1.5 rounded-full border border-gold-400/50 px-3.5 py-1.5 text-sm font-medium text-white/90 transition hover:border-gold-400 hover:bg-gold-400/10"
                >
                  <span className="text-gold-400" aria-hidden="true">{p.icon}</span>
                  {p.label}
                </Link>
              ))}
            </div>
          </div>
          <HeroArt />
        </div>
      </section>

      {/* LIVE-COUNTER + TRUST POINTS (dunkle Leiste) */}
      <section className="bg-navy-950 text-white">
        <div className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
          <SessionCounterLine />
          <TrustPoints />
        </div>
      </section>

      {/* STATS */}
      <section className="border-b border-navy-900/10 bg-white dark:border-white/10 dark:bg-navy-900">
        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
          <p className="text-center font-mono text-sm font-bold tracking-wide text-gold-600 sm:text-base dark:text-gold-400">
            {CALCULATORS.length} Rechner · {CATEGORIES.length} Kategorien · Deutsch · 0 Tracking
          </p>
        </div>
      </section>

      {/* BELIEBTE RECHNER */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8" aria-labelledby="beliebt-titel">
        <h2 id="beliebt-titel" className="text-2xl font-bold sm:text-3xl">
          Beliebte Rechner
        </h2>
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
              href="/kategorien"
              className="group rounded-2xl border border-navy-900/10 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-white/10 dark:bg-navy-850"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-500/15 text-gold-600 dark:text-gold-400">
                <CalcIcon slug={CALCULATORS.find((c) => c.categories.includes(cat.name))?.slug ?? "taschenrechner-online"} className="h-7 w-7" />
              </span>
              <span className="mt-3 block text-lg font-bold group-hover:text-gold-600 dark:group-hover:text-gold-300">
                {cat.name}
              </span>
              <span className="mt-1 block text-sm text-navy-900/65 dark:text-white/65">
                {cat.description}
              </span>
              <span className="mt-2 block text-sm font-bold text-gold-600 dark:text-gold-400">
                {cat.count} Rechner
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-gold-500/40 bg-gold-500/10 px-6 py-4 text-center text-sm font-semibold sm:flex-row sm:gap-3 dark:bg-gold-500/5">
          <span className="flex items-center gap-2">
            <CheckIcon className="h-5 w-5 text-gold-600 dark:text-gold-400" />
            100% Datenschutz — Berechnung lokal
          </span>
          <span className="hidden sm:inline" aria-hidden="true">·</span>
          <span>Offizielle Quellen BMF</span>
          <span className="hidden sm:inline" aria-hidden="true">·</span>
          <span>Aktualisiert für 2026</span>
        </div>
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
            <div key={x.t} className="rounded-2xl border border-navy-900/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-navy-850">
              <h3 className="font-bold">{x.t}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-navy-900/65 dark:text-white/65">{x.d}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-center text-xs leading-relaxed text-navy-900/55 dark:text-white/55">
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
